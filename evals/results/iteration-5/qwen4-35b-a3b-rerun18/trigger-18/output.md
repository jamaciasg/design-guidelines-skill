This is a small React + TypeScript workspace with no existing CI configuration (no `.github/` directory, no `package.json` or lock file). So, I'll create a workflow from scratch using reasonable default settings, and I'll clearly point out the parts that may need to be adjusted.

Created `.github/workflows/test.yml` (YAML validated). It runs on every pull request, checks out the code, sets up Node 22 with npm caching, installs dependencies, and runs `npx vitest run` (single-run, no watch mode).

A few assumptions to flag, since this workspace has no `package.json` or lockfile yet:

1. **npm assumed** — the workflow uses `npm ci` and npm caching. If you use pnpm/yarn/bun, the install/cache steps need swapping (say the word and I'll adjust).
2. **`npm ci` requires a committed `package-lock.json`** — and `cache: npm` fails without one, so make sure the lockfile is checked in.
3. **`npx vitest run` is called directly** rather than `npm test`, since I don't know if you have a `test` script. If you do (e.g. with coverage flags), switching to `run: npm test` is a one-line change.
4. **Vitest isn't installed yet** — the repo has no `package.json` at all. You'll need `vitest` (plus `@vitest/ui` or a `vitest.config.ts` if you want jsdom for the React components in `src/`) as a devDependency before this workflow can pass.

Want me to scaffold the `package.json` + vitest config with a sample test so the workflow actually runs green?
