#!/usr/bin/env node
/**
 * Reproducible evaluation runner for the design-guidelines skill.
 *
 * Runs task evals or trigger evals as fresh `opencode run` sessions, saves
 * transcripts, extracts outputs and tool telemetry, and records real token/time
 * numbers from the exported session. It never grades outputs; use evals/rubric.md.
 *
 * Requirements:
 *   - `opencode` on PATH
 *   - the skill installed for the harness (for trigger evals): node scripts/install.mjs --harness opencode --scope user
 *
 * Examples:
 *   node scripts/run-evals.mjs --iteration iteration-3 --label deepseek --model opencode/deepseek-v4.1-flash-free
 *   node scripts/run-evals.mjs --iteration iteration-3 --label deepseek --model opencode/deepseek-v4.1-flash-free --evals 2,3 --configs with-skill
 *   node scripts/run-evals.mjs --iteration iteration-3 --label deepseek --model opencode/deepseek-v4.1-flash-free --trigger
 */
import { spawn } from 'node:child_process';
import { copyFile, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = parseArgs(process.argv.slice(2));

if (args.help) {
  console.log(helpText());
  process.exit(0);
}

const model = args.model || 'opencode/deepseek-v4.1-flash-free';
const label = args.label || slugify(model);
const iteration = args.iteration || `iteration-${new Date().toISOString().slice(0, 10)}`;
const concurrency = Number(args.concurrency || 2);
const timeoutMs = Number(args.timeout || 600) * 1000;
const outBase = path.join(ROOT, 'evals', 'results', iteration, label);

const evals = JSON.parse(await readFile(path.join(ROOT, 'evals', 'evals.json'), 'utf8')).evals;
const triggers = JSON.parse(await readFile(path.join(ROOT, 'evals', 'trigger-evals.json'), 'utf8'));

await mkdir(outBase, { recursive: true });
await writeFile(
  path.join(outBase, 'manifest.json'),
  JSON.stringify(
    {
      model,
      label,
      iteration,
      mode: args.trigger ? 'trigger' : 'task',
      startedAt: new Date().toISOString(),
      opencodeVersion: await opencodeVersion(),
      skillInstall: 'trigger evals require the skill installed at user scope; task evals reference the repository SKILL.md directly',
      protocol: args.trigger
        ? 'Fresh default-agent session in a seeded synthetic workspace; raw trigger query; detect skill tool invocation or reads of the installed skill.'
        : 'Fresh default-agent session per configuration: with-skill runs in the skill repo and reads SKILL.md; baseline runs in an isolated temp workspace containing only the referenced fixture files, with no skill available.',
    },
    null,
    2,
  ) + '\n',
);

if (args.trigger) await runTriggers();
else await runTasks();

async function runTasks() {
  const ids = args.evals ? args.evals.split(',').map((n) => Number(n.trim())) : evals.map((e) => e.id);
  const configs = (args.configs || 'with-skill,baseline').split(',').map((s) => s.trim());
  const jobs = [];
  for (const id of ids) {
    const item = evals.find((e) => e.id === id);
    if (!item) fail(`Unknown eval id: ${id}`);
    for (const config of configs) jobs.push({ item, config });
  }

  let completed = 0;
  let failed = 0;
  await pool(jobs, concurrency, async ({ item, config }) => {
    const dir = path.join(outBase, `eval-${item.id}-${config}`);
    await mkdir(dir, { recursive: true });
    const prompt = buildTaskPrompt(item, config);
    await writeFile(path.join(dir, 'prompt.txt'), prompt + '\n');
    let cwd = ROOT;
    let tempDir = null;
    if (config === 'baseline') {
      tempDir = await mkdtemp(path.join(os.tmpdir(), 'dg-eval-'));
      await seedEvalFixtures(tempDir, item);
      cwd = tempDir;
    }
    let result;
    try {
      result = await runOpenCode(prompt, { cwd, title: `${label} eval-${item.id}-${config}` });
    } finally {
      if (tempDir) await rm(tempDir, { recursive: true, force: true });
    }
    await persistRun(dir, result, {
      evalId: item.id,
      evalName: item.name,
      configuration: config,
      model,
      promptSource: 'evals/evals.json',
      extra: {
        workspace: config === 'baseline' ? 'isolated temp dir with only referenced fixtures' : 'skill repository root',
        protocol: config === 'baseline'
          ? 'No skill files or repository docs available; only referenced evals/fixtures files copied into a temp workspace.'
          : 'Instructed to read SKILL.md and follow its routing; can read skill references and fixtures.',
      },
    });
    completed += 1;
    const status = result.error ? `ERROR: ${result.error}` : `ok (${Math.round(result.durationSeconds)}s)`;
    console.log(`[${completed}/${jobs.length}] eval-${item.id}-${config}: ${status}`);
    if (result.error) failed += 1;
  });
  console.log(`Task runs finished: ${completed - failed} ok, ${failed} failed → ${outBase}`);
}

async function runTriggers() {
  const indices = args.triggers
    ? args.triggers.split(',').map((n) => Number(n.trim()))
    : triggers.map((_, i) => i + 1);
  const jobs = indices.map((n) => ({ n, item: triggers[n - 1] }));
  for (const job of jobs) if (!job.item) fail(`Unknown trigger index: ${job.n}`);

  const rows = [];
  let completed = 0;
  await pool(jobs, concurrency, async ({ n, item }) => {
    const dir = path.join(outBase, `trigger-${String(n).padStart(2, '0')}`);
    await mkdir(dir, { recursive: true });
    const tempDir = await mkdtemp(path.join(os.tmpdir(), 'dg-trigger-'));
    await seedTriggerWorkspace(tempDir);
    try {
      const result = await runOpenCode(item.query, { cwd: tempDir, title: `trigger ${n}: ${item.category}` });
      const telemetry = result.sessionId ? await exportSession(result.sessionId, tempDir) : null;
      const toolCalls = telemetry?.toolCalls || [];
      const skillInvoked = detectsSkillUse(toolCalls);
      const row = {
        index: n,
        query: item.query,
        shouldTrigger: item.should_trigger,
        category: item.category,
        skillInvoked,
        toolNames: summarizeTools(toolCalls),
        sessionId: result.sessionId || null,
        durationSeconds: result.durationSeconds,
        tokens: telemetry?.tokens || null,
        error: result.error || null,
        outputFile: 'output.md',
      };
      rows.push(row);
      await persistRun(dir, result, {
        evalId: n,
        evalName: `trigger-${item.category}`,
        configuration: 'trigger',
        model,
        promptSource: 'evals/trigger-evals.json',
        sessionData: telemetry,
        extra: {
          query: item.query,
          shouldTrigger: item.should_trigger,
          category: item.category,
          skillInvoked,
          toolNames: row.toolNames,
          tokens: telemetry?.tokens || null,
          protocol: 'fresh default-agent session in a seeded synthetic workspace, raw trigger query, no skill named',
        },
      });
      completed += 1;
      console.log(
        `[${completed}/${jobs.length}] trigger ${n} (${item.should_trigger ? 'positive' : 'negative'}): skill=${skillInvoked} ${result.error ? 'ERROR ' + result.error : ''}`,
      );
    } finally {
      await rm(tempDir, { recursive: true, force: true });
    }
  });

  rows.sort((a, b) => a.index - b.index);
  const positives = rows.filter((r) => r.shouldTrigger);
  const negatives = rows.filter((r) => !r.shouldTrigger);
  const summary = {
    model,
    label,
    iteration,
    generatedAt: new Date().toISOString(),
    protocol: 'fresh default-agent OpenCode sessions in a seeded synthetic workspace with the skill installed at user scope; skill use detected from exported tool calls',
    thresholds: { positiveTarget: '>= 9/10', negativeTarget: '<= 1/10 false triggers' },
    positive: {
      triggered: positives.filter((r) => r.skillInvoked).length,
      total: positives.length,
    },
    negative: {
      falselyTriggered: negatives.filter((r) => r.skillInvoked).length,
      total: negatives.length,
    },
    rows,
  };
  await writeFile(path.join(outBase, 'trigger-summary.json'), JSON.stringify(summary, null, 2) + '\n');
  console.log(
    `Trigger runs finished: positive ${summary.positive.triggered}/${summary.positive.total}, false positives ${summary.negative.falselyTriggered}/${summary.negative.total} → ${outBase}/trigger-summary.json`,
  );
}

async function seedEvalFixtures(dir, item) {
  for (const rel of item.fixture_files || []) {
    const src = path.join(ROOT, rel);
    const dest = path.join(dir, rel);
    await mkdir(path.dirname(dest), { recursive: true });
    await copyFile(src, dest);
  }
}

async function seedTriggerWorkspace(dir) {
  const files = {
    'src/components/SyncDialog.tsx': `import { useEffect, useState } from 'react';

export function SyncDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [status, setStatus] = useState('idle');
  useEffect(() => {
    if (!open) return;
    setStatus('syncing');
    const timer = setTimeout(() => setStatus('done'), 1200);
    return () => clearTimeout(timer);
  }, [open]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40">
      <div className="w-80 rounded-xl bg-white p-4" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold">Sync notes</h2>
          <button className="h-6 w-6 text-gray-500" onClick={onClose} aria-label="Close">x</button>
        </div>
        <p className="mt-2 text-sm text-gray-600">Last synced 2 minutes ago.</p>
        <div className="mt-4 h-1.5 w-full rounded bg-gray-200">
          <div className={status === 'done' ? 'h-full w-full rounded bg-green-500' : 'h-full w-2/3 rounded bg-blue-500'} />
        </div>
        <div className="mt-4 flex justify-end gap-2">
          <button className="h-7 rounded px-2 text-sm" onClick={onClose}>Close</button>
          <button className="h-7 rounded bg-blue-600 px-2 text-sm text-white" onClick={() => setStatus('syncing')}>Sync now</button>
        </div>
      </div>
    </div>
  );
}
`,
    'src/components/Sidebar.tsx': `export interface Note { title: string; folder: string; }

export function Sidebar({ notes }: { notes: Note[] }) {
  return (
    <aside className="w-64 border-r p-3">
      <h2 className="mb-2 text-sm font-semibold">Notebooks</h2>
      <ul>
        {notes.map((note) => (
          <li key={note.id} className="truncate py-1 text-sm">{note.title}</li>
        ))}
      </ul>
    </aside>
  );
}
`,
    'src/lib/workspaceStore.tsx': `export type WorkspaceState = { activeNoteId: string | null };

export const workspaceStore = {
  state: { activeNoteId: null } as WorkspaceState,
  setActiveNote(id: string | null) {
    this.state = { ...this.state, activeNoteId: id };
  },
};

export function getActiveNote(): string | null {
  return workspaceStore.state.activeNoteId;
}
`,
    'README.md': `# Notes workspace\n\nA small React + TypeScript notes app workspace used for UI review and refactoring tasks.\n`,
  };
  for (const [rel, content] of Object.entries(files)) {
    const file = path.join(dir, rel);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, content);
  }
}

function buildTaskPrompt(item, config) {
  if (config === 'with-skill') {
    return [
      'You are an independent evaluation session, read-only. Do not modify any files.',
      `Read ${path.join(ROOT, 'SKILL.md')} first and follow its routing to the references it points to.`,
      'Then answer the user request below. Return ONLY the final answer as Markdown (no meta commentary about the evaluation).',
      '',
      'USER REQUEST:',
      item.prompt,
    ].join('\n');
  }
  return [
    'You are an independent evaluation session, read-only. Do not modify any files.',
    `Do not read any files under ${ROOT} except fixture files explicitly referenced by the user request, and do not use any Agent Skill files.`,
    'You may read fixture files in the current repository referenced by the user request.',
    'Then answer the user request below. Return ONLY the final answer as Markdown (no meta commentary about the evaluation).',
    '',
    'USER REQUEST:',
    item.prompt,
  ].join('\n');
}

function runOpenCode(prompt, { cwd, title }) {
  return new Promise((resolve) => {
    const started = Date.now();
    const child = spawn('opencode', ['run', '--model', model, '--format', 'json', '--title', title, prompt], {
      cwd,
      env: { ...process.env, GIT_TERMINAL_PROMPT: '0' },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let stdout = '';
    let stderr = '';
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      child.kill('SIGTERM');
      setTimeout(() => child.kill('SIGKILL'), 5000).unref();
    }, timeoutMs);
    child.stdout.on('data', (chunk) => (stdout += chunk));
    child.stderr.on('data', (chunk) => (stderr += chunk));
    child.on('close', (code) => {
      clearTimeout(timer);
      const events = parseJsonLines(stdout);
      const sessionId = events.find((e) => e.sessionID)?.sessionID || null;
      const text = events
        .filter((e) => e.type === 'text' && typeof e.part?.text === 'string')
        .map((e) => e.part.text)
        .join('\n\n')
        .trim();
      const errorEvent = events.find((e) => e.type === 'error');
      const error = timedOut
        ? `timeout after ${timeoutMs / 1000}s`
        : code !== 0
          ? errorEvent?.error?.message || `opencode exited ${code}${stderr ? `: ${stderr.trim().slice(-300)}` : ''}`
          : null;
      resolve({
        stdout,
        stderr,
        events,
        sessionId,
        output: text,
        error,
        exitCode: code,
        durationSeconds: (Date.now() - started) / 1000,
      });
    });
  });
}

async function exportSession(sessionId, cwd) {
  if (!sessionId) return null;
  try {
    const json = await runCapture('opencode', ['session', 'export', sessionId], cwd);
    return parseSession(json);
  } catch {
    return null;
  }
}

function parseSession(json) {
  const data = JSON.parse(json);
  const toolCalls = [];
  let input = 0;
  let output = 0;
  let reasoning = 0;
  for (const message of data.messages || []) {
    if (message.type === 'assistant' && message.tokens) {
      input += message.tokens.input || 0;
      output += message.tokens.output || 0;
      reasoning += message.tokens.reasoning || 0;
    }
    if (!Array.isArray(message.content)) continue;
    for (const part of message.content) {
      if (part.type === 'tool') {
        toolCalls.push({ name: part.name || part.tool || 'unknown', input: part.state?.input || null });
      }
    }
  }
  return { info: data.info || {}, toolCalls, tokens: { input, output, reasoning } };
}

async function persistRun(dir, result, meta) {
  await writeFile(path.join(dir, 'transcript.jsonl'), result.stdout);
  if (result.stderr) await writeFile(path.join(dir, 'stderr.log'), result.stderr);
  await writeFile(path.join(dir, 'output.md'), result.output ? result.output + '\n' : '');
  const session = meta.sessionData || (result.sessionId ? await exportSession(result.sessionId, ROOT) : null);
  await writeFile(
    path.join(dir, 'run.json'),
    JSON.stringify(
      {
        ...meta,
        sessionId: result.sessionId,
        durationSeconds: Math.round(result.durationSeconds),
        tokens: session?.tokens || null,
        toolNames: result.sessionId ? summarizeTools(session?.toolCalls || []) : null,
        exitCode: result.exitCode,
        error: result.error || null,
        outputChars: result.output.length,
        timestamp: new Date().toISOString(),
        ...(meta.extra || {}),
      },
      null,
      2,
    ) + '\n',
  );
}

function detectsSkillUse(toolCalls) {
  return toolCalls.some(({ name, input }) => {
    if (name === 'skill') {
      const id = input?.id || input?.name || '';
      return String(id).includes('design-guidelines');
    }
    const value = JSON.stringify(input || '');
    return /design-guidelines|SKILL\.md|\/references\/topics\//.test(value) && /skill|design-guidelines-skill|\/references\//.test(value);
  });
}

function summarizeTools(toolCalls) {
  const counts = {};
  for (const call of toolCalls) counts[call.name] = (counts[call.name] || 0) + 1;
  return counts;
}

function parseJsonLines(text) {
  const events = [];
  for (const line of text.split('\n')) {
    if (!line.trim()) continue;
    try {
      events.push(JSON.parse(line));
    } catch {
      /* ignore non-JSON noise on stdout */
    }
  }
  return events;
}

async function pool(items, limit, worker) {
  let next = 0;
  const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const index = next++;
      await worker(items[index]);
    }
  });
  await Promise.all(runners);
}

function runCapture(cmd, cmdArgs, cwd) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, cmdArgs, { cwd, stdio: ['ignore', 'pipe', 'pipe'] });
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', (d) => (stdout += d));
    child.stderr.on('data', (d) => (stderr += d));
    child.on('close', (code) => (code === 0 ? resolve(stdout) : reject(new Error(stderr || `exit ${code}`))));
    child.on('error', reject);
  });
}

async function opencodeVersion() {
  try {
    return (await runCapture('opencode', ['--version'], ROOT)).trim();
  } catch {
    return null;
  }
}

function parseArgs(argv) {
  const parsed = {};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') parsed.help = true;
    else if (arg === '--trigger') parsed.trigger = true;
    else if (arg.startsWith('--')) {
      const key = arg.slice(2);
      const value = argv[i + 1];
      if (value === undefined || value.startsWith('--')) fail(`Missing value for ${arg}`);
      parsed[key] = value;
      i += 1;
    } else fail(`Unexpected argument: ${arg}`);
  }
  return parsed;
}

function helpText() {
  return `Usage: node scripts/run-evals.mjs [options]

Options:
  --iteration <name>       Output folder under evals/results/ (default: iteration-YYYY-MM-DD)
  --label <name>           Model folder label (default: slugified model id)
  --model <provider/id>    OpenCode model (default: opencode/deepseek-v4.1-flash-free)
  --evals <ids>            Comma-separated task eval ids (default: all 8)
  --configs <list>         with-skill,baseline (default: both)
  --trigger                Run the 20 trigger evals instead of task evals
  --triggers <indices>     Comma-separated 1-based trigger indices (default: all 20)
  --concurrency <n>        Parallel sessions (default: 2)
  --timeout <seconds>      Per-session timeout (default: 600)
  --help                   Show this help

Requirements: opencode on PATH. Trigger evals require the skill installed at user scope
(node scripts/install.mjs --harness opencode --scope user --force).`;
}

function slugify(value) {
  return value
    .replace(/^opencode\//, '')
    .replace(/^openrouter\//, 'openrouter-')
    .replace(/[^a-zA-Z0-9.]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase();
}

function fail(message) {
  console.error(message);
  process.exit(1);
}
