#!/usr/bin/env node
/**
 * Prepare neutral A/B grading copies for an executed task-eval iteration.
 *
 * Copies each with-skill/baseline output pair into anonymous answer-a/answer-b files,
 * adds the task text and assertions, and writes a separate mapping file outside the
 * grading folders so the grader is not biased by configuration names.
 *
 * Usage:
 *   node scripts/prepare-blind-grading.mjs --iteration iteration-3 --label qwen4-35b-a3b
 *   node scripts/prepare-blind-grading.mjs --iteration iteration-3 --label qwen4-35b-a3b --out /tmp/dg-blind
 */
import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = parseArgs(process.argv.slice(2));
if (args.help) {
  console.log(helpText());
  process.exit(0);
}

const iteration = args.iteration || fail('--iteration is required');
const label = args.label || fail('--label is required');
const outBase = path.resolve(
  args.out || path.join(ROOT, '.cache', 'blind-grading', `${iteration}-${label}`),
);
const sourceBase = path.join(ROOT, 'evals', 'results', iteration, label);
const evals = JSON.parse(await readFile(path.join(ROOT, 'evals', 'evals.json'), 'utf8')).evals;
const rubric = await readFile(path.join(ROOT, 'evals', 'rubric.md'), 'utf8');

await rm(outBase, { recursive: true, force: true });
await mkdir(outBase, { recursive: true });

const map = {};
for (const item of evals) {
  const withSkill = await readOutput(item.id, 'with-skill');
  const baseline = await readOutput(item.id, 'baseline');
  // Deterministic alternation avoids a trivial always-A or always-B pattern.
  const swap = item.id % 2 === 0;
  const answers = swap ? [baseline, withSkill] : [withSkill, baseline];
  map[item.id] = swap ? ['baseline', 'with-skill'] : ['with-skill', 'baseline'];

  const dir = path.join(outBase, `eval-${item.id}`);
  await mkdir(dir, { recursive: true });
  await writeFile(
    path.join(dir, 'task.md'),
    [
      `# Task ${item.id}: ${item.name}`,
      '',
      '## Prompt',
      '',
      item.prompt,
      '',
      '## Assertions',
      '',
      ...item.assertions.map((text, index) => `${index + 1}. ${text}`),
      '',
    ].join('\n'),
  );
  await writeFile(path.join(dir, 'answer-a.md'), answers[0]);
  await writeFile(path.join(dir, 'answer-b.md'), answers[1]);
  await writeFile(path.join(dir, 'rubric.md'), rubric);
}

await writeFile(path.join(outBase, 'map.json'), JSON.stringify(map, null, 2) + '\n');
console.log(`Prepared ${evals.length} blind eval pairs → ${outBase}`);
console.log(`Mapping (do not show to grader): ${JSON.stringify(map)}`);

async function readOutput(evalId, configuration) {
  const file = path.join(sourceBase, `eval-${evalId}-${configuration}`, 'output.md');
  try {
    const text = await readFile(file, 'utf8');
    if (!text.trim()) throw new Error('empty');
    return text;
  } catch {
    fail(`Missing or empty output: ${file}. Run scripts/run-evals.mjs for this iteration first.`);
  }
}

function parseArgs(argv) {
  const parsed = {};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') parsed.help = true;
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
  return `Usage: node scripts/prepare-blind-grading.mjs --iteration <name> --label <name> [--out <dir>]

Creates anonymous answer-a/answer-b grading copies for every task eval in
evals/results/<iteration>/<label>. By default writes to the gitignored
.cache/blind-grading/<iteration>-<label> folder. The A/B mapping is written to
<out>/map.json and should not be shown to the grader.`;
}

function fail(message) {
  console.error(message);
  process.exit(1);
}
