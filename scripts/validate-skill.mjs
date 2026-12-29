#!/usr/bin/env node
/**
 * Deterministic checks for the design-guidelines skill repository.
 * No network access. Checks frontmatter, required files, local links, source links
 * against the committed coverage indexes, JSON validity, and basic budgets.
 *
 * Usage: node scripts/validate-skill.mjs
 */
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const warnings = [];
const stats = { markdownFiles: 0, externalLinks: 0, localLinks: 0, sourceLinks: 0 };

const SKIP_DIRS = new Set(['.git', '.cache', 'node_modules', '.github', 'dist']);
const REQUIRED_FILES = [
  'SKILL.md',
  'README.md',
  'LICENSE',
  'ATTRIBUTION.md',
  'CHANGELOG.md',
  'package.json',
  'sources/manifest.json',
  'sources/README.md',
  'references/index.md',
  'references/synthesis/precedence-and-conflicts.md',
  'references/synthesis/cross-system-principles.md',
  'references/synthesis/emerging-patterns.md',
  'references/synthesis/anti-patterns.md',
  'references/topics/foundations.md',
  'references/topics/layout-adaptive.md',
  'references/topics/navigation.md',
  'references/topics/controls-input.md',
  'references/topics/overlays-feedback.md',
  'references/topics/forms-validation.md',
  'references/topics/data-dense-ui.md',
  'references/topics/accessibility.md',
  'references/topics/motion.md',
  'references/topics/content-trust.md',
  'references/topics/ai-interaction.md',
  'references/systems/apple-hig.md',
  'references/systems/material-3.md',
  'references/systems/fluent-2.md',
  'references/systems/carbon.md',
  'references/systems/atlassian.md',
  'references/systems/wcag-2.2-aa.md',
  'references/profiles/dragonote.md',
  'references/profiles/touch-first-tablet.md',
  'references/profiles/dense-web-admin.md',
  'references/templates/design-spec.md',
  'references/templates/design-review.md',
  'references/templates/pattern-comparison.md',
  'references/templates/implementation-handoff.md',
  'references/templates/house-profile-template.md',
  'examples/README.md',
  'evals/evals.json',
  'evals/trigger-evals.json',
  'evals/rubric.md',
  'evals/claims-audit.md',
];
const SOURCE_DOMAINS = [
  'https://developer.apple.com/design/human-interface-guidelines',
  'https://m3.material.io',
  'https://fluent2.microsoft.design',
  'https://www.carbondesignsystem.com',
  'https://atlassian.design',
];

await checkRequiredFiles();
const manifest = await readJson('sources/manifest.json');
const allowedSourceUrls = await buildAllowedSourceUrls(manifest);
await validateManifest(manifest, allowedSourceUrls);
await validateSkill();
await validateJsonFiles();
await validateEvals();
await validateMarkdown();

if (warnings.length > 0) {
  console.log(`\nWarnings (${warnings.length}):`);
  for (const warning of warnings) console.log(`  - ${warning}`);
}
if (errors.length > 0) {
  console.error(`\nErrors (${errors.length}):`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}
console.log(
  `\nValidation passed: ${stats.markdownFiles} Markdown files, ${stats.localLinks} local links, ` +
    `${stats.sourceLinks} source-cited links, ${stats.externalLinks} external links, ` +
    `0 errors${warnings.length ? `, ${warnings.length} warnings` : ''}.`,
);

// ---------------------------------------------------------------------------

async function checkRequiredFiles() {
  for (const file of REQUIRED_FILES) {
    try {
      await stat(path.join(ROOT, file));
    } catch {
      errors.push(`Missing required file: ${file}`);
    }
  }
}

async function readJson(relativePath) {
  try {
    return JSON.parse(await readFile(path.join(ROOT, relativePath), 'utf8'));
  } catch (error) {
    errors.push(`Invalid JSON in ${relativePath}: ${error.message}`);
    return null;
  }
}

async function buildAllowedSourceUrls(manifest) {
  const allowed = new Map(); // base -> Set of normalized allowed URLs
  for (const source of manifest?.sources ?? []) {
    const base = new URL(source.entryUrl).origin;
    let set = allowed.get(base);
    if (!set) {
      set = new Set();
      allowed.set(base, set);
    }
    if (!source.coverageFile) continue;
    const coverage = await readJson(source.coverageFile);
    if (!coverage) continue;
    for (const page of coverage.pages ?? []) {
      const normalized = stripTrailingSlash(normalizeUrlKeepPath(page.url));
      let cursor = normalized;
      while (cursor.startsWith(`${base}/`) || cursor === base) {
        set.add(cursor);
        if (cursor === base) break;
        const next = cursor.slice(0, cursor.lastIndexOf('/'));
        if (next.length < base.length) break;
        cursor = next;
      }
    }
  }
  // Atlassian license page is linked from the digest but intentionally not part of the design-guidance crawl.
  allowed.get('https://atlassian.design')?.add('https://atlassian.design/license');
  return allowed;
}

async function validateManifest(manifest, allowedSourceUrls) {
  if (!manifest || !Array.isArray(manifest.sources)) {
    errors.push('sources/manifest.json must contain a sources array');
    return;
  }
  const ids = new Set();
  for (const source of manifest.sources) {
    if (!source.id || ids.has(source.id)) errors.push(`Manifest source id missing or duplicated: ${source.id}`);
    ids.add(source.id);
    if (!source.coverageFile) continue;
    const coverage = await readJson(source.coverageFile);
    if (!coverage) continue;
    if (coverage.system !== source.id) errors.push(`${source.coverageFile}: system "${coverage.system}" does not match "${source.id}"`);
    if (!Array.isArray(coverage.pages) || coverage.pages.length === 0) {
      errors.push(`${source.coverageFile}: no covered pages`);
      continue;
    }
    if (coverage.totalPages !== coverage.pages.length) {
      errors.push(`${source.coverageFile}: totalPages (${coverage.totalPages}) != pages.length (${coverage.pages.length})`);
    }
    for (const page of coverage.pages) {
      if (!page.url?.startsWith('https://')) errors.push(`${source.coverageFile}: invalid page URL ${page.url}`);
    }
    console.log(`  coverage ${source.id.padEnd(12)} ${String(coverage.pages.length).padStart(4)} pages (${coverage.fetchedAt})`);
  }
}

async function validateSkill() {
  const skillPath = path.join(ROOT, 'SKILL.md');
  let content;
  try {
    content = await readFile(skillPath, 'utf8');
  } catch {
    return;
  }
  const lines = content.split('\n');
  const match = content.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) {
    errors.push('SKILL.md is missing YAML frontmatter');
    return;
  }
  const frontmatter = match[1];
  const name = frontmatter.match(/^name:\s*(.+)$/m)?.[1]?.trim();
  const description = frontmatter.match(/^description:\s*(.+)$/m)?.[1]?.trim();
  if (name !== 'design-guidelines') errors.push(`SKILL.md name must be "design-guidelines" (found "${name ?? ''}")`);
  if (!description) errors.push('SKILL.md description is missing');
  else if (description.length > 1024) errors.push(`SKILL.md description is ${description.length} chars (max 1024)`);
  if (!/^license:/m.test(frontmatter)) errors.push('SKILL.md frontmatter should declare license');
  if (lines.length > 500) errors.push(`SKILL.md is ${lines.length} lines (budget: 500)`);
  const words = content.split(/\s+/).filter(Boolean).length;
  console.log(`  SKILL.md             ${String(lines.length).padStart(4)} lines, ~${words} words, description ${description?.length ?? 0} chars`);
}

async function validateJsonFiles() {
  for (const file of ['package.json', 'evals/evals.json', 'evals/trigger-evals.json']) {
    await readJson(file);
  }
}

async function validateEvals() {
  const evals = await readJson('evals/evals.json');
  if (evals) {
    if (!Array.isArray(evals.evals) || evals.evals.length < 6) errors.push('evals/evals.json should contain at least 6 task evals');
    const ids = new Set();
    for (const item of evals.evals ?? []) {
      if (ids.has(item.id)) errors.push(`Duplicate eval id: ${item.id}`);
      ids.add(item.id);
      if (!item.prompt || !item.expected_output) errors.push(`Eval ${item.id} is missing prompt or expected_output`);
      if (!Array.isArray(item.assertions) || item.assertions.length < 3) errors.push(`Eval ${item.id} needs at least 3 assertions`);
      for (const fixture of item.fixture_files ?? []) {
        try {
          await stat(path.join(ROOT, fixture));
        } catch {
          errors.push(`Eval ${item.id} fixture missing: ${fixture}`);
        }
      }
    }
  }
  const triggers = await readJson('evals/trigger-evals.json');
  if (triggers) {
    if (!Array.isArray(triggers) || triggers.length !== 20) errors.push('evals/trigger-evals.json should contain 20 queries');
    const positives = (triggers ?? []).filter((item) => item.should_trigger).length;
    const negatives = (triggers ?? []).filter((item) => !item.should_trigger).length;
    if (positives !== 10 || negatives !== 10) errors.push(`trigger-evals should be 10 positive / 10 negative (got ${positives}/${negatives})`);
  }
}

async function validateMarkdown() {
  const files = await walk(ROOT);
  // Evaluation transcripts are raw model outputs; they are not reference content and may cite pages outside coverage.
  const mdFiles = files.filter((file) => {
    if (!file.endsWith('.md')) return false;
    return !path.relative(ROOT, file).startsWith(`evals${path.sep}results${path.sep}`);
  });
  stats.markdownFiles = mdFiles.length;
  for (const file of mdFiles) {
    const relative = path.relative(ROOT, file);
    const raw = await readFile(file, 'utf8');
    const content = stripCode(raw);
    const linkRe = /!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
    for (const { text: line, index: lineIndex } of content.split('\n').map((text, index) => ({ text, index }))) {
      const lineNumber = lineIndex + 1;
      for (const match of line.matchAll(linkRe)) {
        const target = match[1].replace(/^<|>$/g, '');
        if (!target || target.startsWith('#')) continue;
        if (target.startsWith('http://') || target.startsWith('https://')) {
          stats.externalLinks += 1;
          validateExternalLink(relative, lineNumber, target, allowedSourceUrls);
        } else if (target.startsWith('mailto:')) {
          // fine
        } else {
          stats.localLinks += 1;
          await validateLocalLink(relative, lineNumber, target);
        }
      }
    }
  }
}

function validateExternalLink(file, line, target, allowedSourceUrls) {
  let url;
  try {
    url = new URL(target);
  } catch {
    errors.push(`${file}:${line}: malformed URL ${target}`);
    return;
  }
  url.hash = '';
  url.search = '';
  const clean = stripTrailingSlash(url.href);
  const base = url.origin;

  if (base === 'https://www.w3.org' || base === 'https://w3.org') return;

  // Project-owned pages (the showcase deployed via .github/workflows/pages.yml).
  if (base === 'https://jamaciasg.github.io') return;

  const sourceBase = SOURCE_DOMAINS.find((domain) => clean === domain || clean.startsWith(`${domain}/`) || clean.startsWith(domain.replace('www.', '')));
  if (!sourceBase) {
    errors.push(`${file}:${line}: unexpected external domain in ${target} (add official source coverage or use an allowed domain)`);
    return;
  }
  if (clean.includes('carbonsdesign') || clean.includes('fluent2.microsoft.com')) {
    errors.push(`${file}:${line}: typo-domain URL ${target}`);
    return;
  }
  const canonicalSourceBase = SOURCE_DOMAINS.find((domain) => clean === domain || clean.startsWith(`${domain}/`));
  stats.sourceLinks += 1;
  if (!canonicalSourceBase) {
    errors.push(`${file}:${line}: source URL is not in canonical domain form: ${target}`);
    return;
  }
  const allowed = allowedSourceUrls.get(new URL(canonicalSourceBase).origin);
  if (allowed && !allowed.has(clean)) {
    errors.push(`${file}:${line}: source URL not present in committed coverage index: ${target}`);
  }
}

async function validateLocalLink(file, line, target) {
  const [pathPart] = target.split('#');
  if (!pathPart) return;
  const decoded = decodeURIComponent(pathPart);
  const resolved = decoded.startsWith('/') ? path.join(ROOT, decoded.slice(1)) : path.resolve(path.dirname(path.join(ROOT, file)), decoded);
  if (!resolved.startsWith(ROOT)) {
    errors.push(`${file}:${line}: local link escapes repository: ${target}`);
    return;
  }
  try {
    await stat(resolved);
  } catch {
    errors.push(`${file}:${line}: broken local link: ${target}`);
  }
}

function stripCode(markdown) {
  return markdown
    .replace(/^```[\s\S]*?^```/gm, (block) => block.replace(/[^\n]/g, ' '))
    .replace(/`[^`\n]+`/g, (span) => ' '.repeat(span.length));
}

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else if (entry.isFile()) out.push(full);
  }
  return out;
}

function normalizeUrlKeepPath(raw) {
  const url = new URL(raw);
  url.hash = '';
  url.search = '';
  return url.href;
}

function stripTrailingSlash(raw) {
  return raw.replace(/\/+$/, '');
}
