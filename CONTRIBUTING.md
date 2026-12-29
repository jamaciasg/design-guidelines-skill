# Contributing

Thanks for improving the skill. Keep changes small, sourced, and testable.

## Ground rules

1. **No raw documentation in git.** Fetched text belongs in `.cache/` only. Never paste long passages from any source system into references, examples, or issues.
2. **Atlassian is reference-only.** Do not copy or adapt ADS text, assets, components, or visual styling; link to official pages and summarize high-level guidance in your own words with attribution.
3. **Label synthesis.** Use **Consensus**, **System-specific**, or **House recommendation** when making a design claim. Link system-specific claims to an official page that exists in `sources/coverage/`.
4. **No invented numbers.** If a source does not specify a numeric rule, do not attribute one to it. Mark house heuristics clearly.
5. **Load only what is needed.** `SKILL.md` stays under 500 lines; topic guides should stay focused (roughly 100–220 lines) and link to system digests for detail.
6. **Emerging ≠ established.** Label maturity and avoid presenting Early Access, deprecation, or new platform features as universal rules.
7. **Generic core first.** DragoNote-specific rules belong in `references/profiles/dragonote.md` or an example using semantic placeholders. Do not hard-code secrets, user data, or product-private details.

## Changing guidance

1. If the change needs new source evidence, run `node scripts/sync-sources.mjs --system <id>` and inspect `.cache/change-report.md` plus the cached page.
2. Update the relevant reference(s) and, if useful, an example or assertion.
3. Keep source links canonical (no `www` mismatches, no `fluent2.microsoft.com` typos).
4. If you add a new source link, make sure the page is present in the committed coverage index. If a page is intentionally outside the crawl (e.g., Atlassian `/license`), add it to the allowlist in `scripts/validate-skill.mjs` with a comment.
5. Update `CHANGELOG.md`; bump `metadata.version` in `SKILL.md` and `version` in `package.json` for meaningful behavior or coverage changes.

## Checks

```bash
npm run validate
```

This checks frontmatter, required files, local links, source links against coverage, JSON validity, eval counts, and budgets. It does not replace human review of guidance quality.

If you edit code examples, type-check or render them in a React 19 + Tailwind environment before merge. The repo intentionally does not ship a build toolchain for the illustrative snippets.

## Changing the sync pipeline

- Keep `sync-sources.mjs` dependency-free (Node 22+ built-ins).
- Never let it write raw text into tracked files or edit `references/`.
- Change reports should stay compact; full page text belongs in `.cache/`.
- Test changes with `node --check scripts/sync-sources.mjs` and a single-system run (`--check --index-only --system <id>`).

## House profiles

- Use `references/templates/house-profile-template.md` to capture a product's invariants, platform precedence, tokens/components, pane model, input modes, accessibility baseline, destructive-flow policy, motion policy, AI policy, canonical docs, and do-not list.
- Keep official product profiles owned by the product team. Publishable generic examples must be clearly labeled **illustrative** and contain no secrets, private roadmap details, or user data.
- Every official citation in a profile must be a page present in `sources/coverage/`; house heuristics must be labeled as such.
- See `references/profiles/dragonote.md` for a worked overlay and `references/profiles/touch-first-tablet.md` / `references/profiles/dense-web-admin.md` for illustrative examples.

## Evals

- New review/design behaviors should get a task eval or assertion in `evals/evals.json`.
- Update `evals/trigger-evals.json` when the skill description/scope changes.
- Record only evaluations that were actually executed in `evals/results/`; include prompts, configuration, outputs, rubric scores, and honest limitations.
- Use `scripts/run-evals.mjs` for reproducible fresh-session task and trigger runs. Do not grade inside the runner; copy task outputs into neutral A/B files and grade with `evals/rubric.md` so the grader is not biased by folder names.
- Spot-check high-risk numeric/normative claims in `evals/claims-audit.md` when sources or references change.

## Pull request checklist

- [ ] `npm run validate` passes.
- [ ] Links resolve and source claims match their cited pages.
- [ ] No `.cache/`, secrets, user data, or raw source text in the diff.
- [ ] `SKILL.md` still under 500 lines and routing table still accurate.
- [ ] Examples/eval assertions updated when behavior changes.
- [ ] New profiles use the house-profile template and are labeled official or illustrative.
- [ ] `CHANGELOG.md` updated.
