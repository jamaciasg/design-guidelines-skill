This workspace has React/TypeScript source files but is missing a few things needed for a working vitest CI setup — there's no `package.json`, no vitest config, no tests, and no `.git` directory. Before I create files, let me confirm the scope:

Since this is a non-interactive execution, I'll proceed with reasonable assumptions: this workspace is a React + TypeScript project that doesn't yet have `package.json`, vitest configuration, or tests, so I'll set up the GitHub Action **along with the minimal vitest scaffolding** to make the workflow actually pass end-to-end.

First, let me check the available toolchain:

Node 26 and npm 11 are available. Now I'll scaffold the project — `package.json` first, then install dependencies so a lockfile gets generated (needed for `npm ci` in CI):

I'll proceed with the full setup (workflow + vitest scaffolding), since the workspace has no `package.json`, lockfile, or tests yet — a workflow alone would fail on the first PR.

First, install dependencies so a lockfile exists for `npm ci` in CI:

Dependencies installed. Now the config files and tests:

Now verify the tests pass locally:

All 4 tests pass. Now the GitHub Action workflow itself:

Verify the lockfile exists (required for `npm ci` and npm caching) and sanity-check the workflow YAML:

Everything checks out. Final structure:

Done. The GitHub Action is set up, and since the workspace had no `package.json`, tests, or lockfile, I scaffolded the minimal vitest setup so the workflow actually passes end-to-end.

**The workflow — `.github/workflows/vitest.yml`**
- Triggers on every `pull_request`
- Checks out code, sets up Node 22 with npm cache, runs `npm ci` then `npm test` (`vitest run`)
- `concurrency` cancels superseded runs on the same PR; `permissions: contents: read` keeps it least-privilege

**Supporting files created**
| File | Purpose |
|---|---|
| `package.json` | `test` / `test:watch` scripts; react 19 + vitest 5, jsdom, @testing-library/react |
| `package-lock.json` | Required for `npm ci` and the `cache: npm` option in CI |
| `vitest.config.ts` | jsdom environment, picks up `src/**/*.{test,spec}.{ts,tsx}` |
| `tsconfig.json` | `"jsx": "react-jsx"` so TSX transforms correctly |
| `src/lib/workspaceStore.test.ts` | 3 tests for the store logic |
| `src/components/Sidebar.test.tsx` | 1 render test (proves jsdom + testing-library work) |
| `.gitignore` | Excludes `node_modules/`, coverage, etc. |

**Verified locally:** `npm test` → 2 files, 4 tests, all passing; workflow YAML parses cleanly.

Two things to be aware of:
1. This directory isn't a git repo yet — the workflow activates once you `git init` and push to GitHub.
2. Pre-existing bug I noticed (left untouched): `src/components/Sidebar.tsx:9` uses `note.id`, but the `Note` interface only defines `title` and `folder`. Vitest doesn't type-check so tests pass, but `tsc` would flag it — worth fixing separately.
