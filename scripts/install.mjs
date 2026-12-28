#!/usr/bin/env node
/**
 * Install the design-guidelines skill into a harness skill directory.
 *
 * Examples:
 *   node scripts/install.mjs --harness opencode --scope user
 *   node scripts/install.mjs --harness claude --scope project --force
 *   node scripts/install.mjs --harness agents --scope user
 *   node scripts/install.mjs --target /custom/skills/design-guidelines
 *   node scripts/install.mjs --harness opencode --scope user --symlink
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = parseArgs(process.argv.slice(2));
const destination = resolveDestination(args);

if (args.help) {
  console.log(
    [
      'Usage: node scripts/install.mjs [options]',
      '',
      'Options:',
      '  --harness <opencode|claude|agents>  Harness preset (default: opencode)',
      '  --scope <user|project>              Install scope for the preset (default: user)',
      '  --target <dir>                      Explicit destination directory (overrides harness/scope)',
      '  --symlink                           Link to this repository instead of copying',
      '  --force                             Replace an existing installation at the destination',
      '  --dry-run                           Print the destination without writing',
      '  --help                              Show this help',
      '',
      'Preset destinations:',
      '  opencode: ~/.config/opencode/skills/design-guidelines | <project>/.opencode/skills/design-guidelines',
      '  claude:   ~/.claude/skills/design-guidelines        | <project>/.claude/skills/design-guidelines',
      '  agents:   ~/.agents/skills/design-guidelines        | <project>/.agents/skills/design-guidelines',
    ].join('\n'),
  );
  process.exit(0);
}

const excludedRoots = new Set(['.git', '.cache', 'node_modules', 'evals', '.github', '.gitignore', '.DS_Store']);
const isInsideRepo = destination === ROOT || destination.startsWith(`${ROOT}${path.sep}`);

if (args.dryRun) {
  console.log(`[dry-run] Would install design-guidelines to ${destination}`);
  process.exit(0);
}
if (isInsideRepo) {
  console.error(
    `Refusing to install inside the skill repository (${destination}).\n` +
      'Run from the target project directory for --scope project, or choose --scope user / --target.',
  );
  process.exit(1);
}

fs.mkdirSync(path.dirname(destination), { recursive: true });
if (fs.existsSync(destination) || isSymlink(destination)) {
  const existing = fs.lstatSync(destination);
  if (!args.force) {
    console.error(`Destination already exists: ${destination}\nRe-run with --force to replace it.`);
    process.exit(1);
  }
  if (existing.isSymbolicLink()) fs.unlinkSync(destination);
  else fs.rmSync(destination, { recursive: true, force: true });
}

if (args.symlink) {
  fs.symlinkSync(ROOT, destination, 'dir');
  console.log(`Installed design-guidelines (symlink) → ${destination}`);
} else {
  fs.cpSync(ROOT, destination, {
    recursive: true,
    filter: (source) => {
      const relative = path.relative(ROOT, source);
      if (!relative) return true;
      const [first] = relative.split(path.sep);
      if (excludedRoots.has(first)) return false;
      return !excludedRoots.has(path.basename(source));
    },
  });
  const count = countFiles(destination);
  console.log(`Installed design-guidelines (${count} files) → ${destination}`);
}
console.log('Verify with: ls <dest>/SKILL.md; restart or reload your harness if it caches skill lists.');

function parseArgs(argv) {
  const parsed = { harness: 'opencode', scope: 'user', target: null, symlink: false, force: false, dryRun: false, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') parsed.help = true;
    else if (arg === '--symlink') parsed.symlink = true;
    else if (arg === '--force') parsed.force = true;
    else if (arg === '--dry-run') parsed.dryRun = true;
    else if (arg === '--harness') parsed.harness = argv[++i];
    else if (arg.startsWith('--harness=')) parsed.harness = arg.split('=')[1];
    else if (arg === '--scope') parsed.scope = argv[++i];
    else if (arg.startsWith('--scope=')) parsed.scope = arg.split('=')[1];
    else if (arg === '--target') parsed.target = argv[++i];
    else if (arg.startsWith('--target=')) parsed.target = arg.split('=')[1];
    else {
      console.error(`Unknown argument: ${arg}`);
      process.exit(1);
    }
  }
  return parsed;
}

function resolveDestination(options) {
  if (options.target) return path.resolve(options.target.replace(/^~(?=$|\/)/, os.homedir()));
  const home = os.homedir();
  const project = process.cwd();
  const presets = {
    opencode: {
      user: path.join(home, '.config/opencode/skills/design-guidelines'),
      project: path.join(project, '.opencode/skills/design-guidelines'),
    },
    claude: {
      user: path.join(home, '.claude/skills/design-guidelines'),
      project: path.join(project, '.claude/skills/design-guidelines'),
    },
    agents: {
      user: path.join(home, '.agents/skills/design-guidelines'),
      project: path.join(project, '.agents/skills/design-guidelines'),
    },
  };
  const harness = presets[options.harness];
  if (!harness) {
    console.error(`Unknown harness "${options.harness}". Use opencode, claude, or agents (or pass --target).`);
    process.exit(1);
  }
  if (!['user', 'project'].includes(options.scope)) {
    console.error(`Unknown scope "${options.scope}". Use user or project.`);
    process.exit(1);
  }
  return harness[options.scope];
}

function isSymlink(target) {
  try {
    return fs.lstatSync(target).isSymbolicLink();
  } catch {
    return false;
  }
}

function countFiles(dir) {
  let count = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) count += countFiles(full);
    else count += 1;
  }
  return count;
}
