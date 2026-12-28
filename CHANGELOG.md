# Changelog

All notable changes to this skill are recorded here. Versions follow SemVer for skill behavior and reference coverage.

## [1.0.0] — 2026-12-28

### Added

- Portable `design-guidelines` skill (`SKILL.md`) with precedence ladder, five modes, routing table, quality gates, and evidence rules.
- Synthesis references: precedence/conflicts, cross-system principles, emerging-pattern radar, anti-patterns.
- 11 topic guides: foundations, layout/adaptive, navigation, controls/input, overlays/feedback, forms/validation, data-dense UI, accessibility, motion, content/trust, AI interaction.
- System digests: Apple HIG, Material 3, Fluent 2, Carbon, Atlassian, WCAG 2.2 AA.
- DragoNote overlay profile (`references/profiles/dragonote.md`) for iPad/Pencil/split-pane invariants.
- Output templates: design spec, design review, pattern comparison, implementation handoff.
- Six worked examples and two React/Tailwind code recipes (touch toolbar; reduced-motion native dialog sheet).
- Source manifest and page-level coverage indexes: Apple HIG 173, Material 3 386 sitemap URLs (83 grouped docs synced), Fluent 2 131, Carbon 306, Atlassian 372.
- Maintenance scripts: `sync-sources.mjs` (coverage/hash sync + change report), `validate-skill.mjs`, `install.mjs`.
- Evaluation suite: 8 task evals with fixtures/assertions, 20 trigger queries, scoring rubric, results schema.
- CI workflows for validation and scheduled source-change watch.

### Changed after evaluation

- Added depth-control guidance to `SKILL.md` and the design-review template after eval 7 with-skill over-produced in iteration 1 (26k chars vs 10.7k baseline).
- Iteration 2 reran eval 7 with-skill: output fell to 13.2k chars (-49%) with all blockers/citations retained; average rose from 4.67 to 4.83. See `evals/results/iteration-1/summary.md` and `evals/results/iteration-2/summary.md`.
- Recorded executed evaluations (3 task evals, with/without skill) under `evals/results/`; trigger evals remain ready but unexecuted due to lack of reliable selection telemetry.

### Notes

- No raw third-party documentation is included in the repository or npm package.
- Atlassian content is reference-only per its license; no passages are copied.
- GitHub publication, tagging, and release artifacts are intentionally left to the repository owner.
