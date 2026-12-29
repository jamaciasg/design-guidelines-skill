# Changelog

All notable changes to this skill are recorded here. Versions follow SemVer for skill behavior and reference coverage.

## [1.0.1] — 2026-12-29

### Deprecated

- Deprecated and archived the skill. Its examples, evals, and house-profile corpus were built around one product (DragoNote), making it unsuitable as a general design-guidelines skill. See `DEPRECATED.md`.
- Marked the `SKILL.md` description and metadata as deprecated; bumped the version to 1.0.1.
- Replaced the interactive showcase with a deprecation notice page and removed the preview screenshots.
- Moved raw downloaded source snapshots out of the repository (local `SKILL BUILD SOURCES` folder; never committed).

## [1.0.0] — 2026-12-28

### Added

- Portable `design-guidelines` skill (`SKILL.md`) with precedence ladder, five modes, routing table, quality gates, depth control, and evidence rules.
- Synthesis references: precedence/conflicts, cross-system principles, emerging-pattern radar, anti-patterns.
- 11 topic guides: foundations, layout/adaptive, navigation, controls/input, overlays/feedback, forms/validation, data-dense UI, accessibility, motion, content/trust, AI interaction.
- System digests: Apple HIG, Material 3, Fluent 2, Carbon, Atlassian, WCAG 2.2 AA.
- House-profile pattern: `references/templates/house-profile-template.md`, the DragoNote overlay profile, and two illustrative generic profiles (touch-first tablet; dense web admin).
- Output templates: design spec, design review, pattern comparison, implementation handoff.
- 12 worked examples and two React/Tailwind code recipes (touch toolbar; reduced-motion native dialog sheet). New examples cover responsive data tables, iPad navigation, empty states/onboarding, cross-system target sizes, focus/keyboard in split view, and AI wait/cancel/error states.
- Source manifest and page-level coverage indexes: Apple HIG 173, Material 3 386 sitemap URLs (83 grouped docs synced), Fluent 2 131, Carbon 306, Atlassian 372.
- Maintenance scripts: `sync-sources.mjs` (coverage/hash sync + change report), `validate-skill.mjs`, `install.mjs`, `run-evals.mjs` (reproducible task/trigger runner), and `prepare-blind-grading.mjs` (neutral A/B grading copies).
- Evaluation suite: 8 task evals with fixtures/assertions, 20 trigger queries, scoring rubric, claims audit, results schema, and executed iteration summaries.
- Launch/community assets: `DEMO.md`, `docs/LAUNCH.md`, GitHub issue templates, and pull-request template.
- CI workflows for validation and scheduled source-change watch.

### Changed after evaluation

- Added depth-control guidance to `SKILL.md` and the design-review template after eval 7 with-skill over-produced in iteration 1 (26k chars vs 10.7k baseline).
- Iteration 2 reran eval 7 with-skill: output fell to 13.2k chars (-49%) with all blockers/citations retained; average rose from 4.67 to 4.83.
- Iteration 3 ran all 8 task evals on Qwen4 35B-A3B with isolated baselines and blind A/B grading: baseline average 4.05 (5/8 pass), with-skill average 4.80 (8/8 pass). The baseline fabricated or omitted key source rules in target-size, AI, and table tasks; with-skill grounded claims and respected product invariants.
- Iterations 3–5 diagnosed trigger-selection misses and revised the `SKILL.md` description twice. The final trigger run selected the skill on 8/10 should-trigger queries and produced 0/10 false triggers on near-miss queries; the 9/10 positive target was not met and is reported honestly.
- Corrected the dense web admin profile's Fluent breakpoint wording to reference the full small-through-xxx-large size-class range.
- Added `evals/claims-audit.md` and linked it from attribution/contributing/evals documentation.

### Added after release

- Generalized `SKILL.md` wording so the core reads platform-first (HIG for iPadOS, Material for Android, Fluent for Windows, Carbon for enterprise web) and DragoNote is explicitly labeled one worked profile, not the base look.
- `showcase/index.html` — an interactive, self-contained specimen wall with eight synthetic interfaces. Six follow one platform authority: iPadOS Notes (Apple HIG, Spanish UI), Ridgeline for Android (Material 3), Post for Windows (Fluent 2, German UI), a Carbon cloud inventory console, a keyboard-first command palette, and a Spanish collaboration workspace applying Atlassian messaging-hierarchy principles in an original visual design. Two cross-device products mix concepts from all sources in one house profile: **Folio** (a PDF editor) and **Scrawl** (a live sketchpad), each with Desktop, Tablet, and Phone layouts sharing one state — PDF pages, highlights, and comments sync across views; sketchpad strokes use a shared normalized canvas with undo/redo, input isolation (stylus-only), and real pointer drawing. Each specimen carries a placard citing the guidance that shaped it with Platform/Consensus/House labels. Responsive from 320 px to wide desktop, light and dark color schemes, coarse-pointer targets, safe-area insets, reduced-motion support, and no build step. Preview screenshots live in `showcase/`.
- GitHub Pages deployment for the showcase via `.github/workflows/pages.yml` — live at https://jamaciasg.github.io/design-guidelines-skill/.

### Notes

- No raw third-party documentation is included in the repository or npm package.
- Atlassian content is reference-only per its license; no passages are copied.
- The public repository is published at `https://github.com/jamaciasg/design-guidelines-skill`; tagging and release artifacts still require explicit owner approval.
