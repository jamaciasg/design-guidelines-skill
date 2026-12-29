# Deprecated — design-guidelines skill

**Status:** Deprecated and archived as of **2026-12-29**. No further maintenance. Do not use for new work.

## Why

The skill's *core* was a general synthesis of Apple HIG, Material 3, Fluent 2, Carbon, Atlassian design principles, and WCAG 2.2 AA. But its **worked corpus was built around one product** — DragoNote:

- 12 of 12 examples referenced DragoNote's files, invariants, palette, or workflows.
- 6 of 8 task evals were DragoNote tasks.
- The only "official" house profile was DragoNote's, and the showcase's first render reused its visual identity (warm paper, serif display, terracotta accent, ink/pen metaphors, notes/PDF/sketchpad subject matter).

That made the skill less product-neutral than a general design-guidelines skill should be: its examples, evals, and candidate default outputs were pulled toward one product's style, and its published benchmark partly measured recall of that product rather than general guidance quality.

Rather than ship a half-clean rewrite, the repository is deprecated and left read-only for reference.

## What this means

- **Do not install or load this skill for new work.** Its `SKILL.md` description is prefixed with `DEPRECATED` so agents should not auto-select it.
- **No fixes, no new sources, no support.** Issues and pull requests are closed by the archived state.
- **The published benchmark and eval results are historical** and DragoNote-weighted; they are not a neutral benchmark.
- **License unchanged:** original content and scripts remain MIT-licensed; third-party documentation remains the property of its owners (see `ATTRIBUTION.md`). Atlassian content is reference-only.

## What is worth keeping for a successor

- The general structure: precedence ladder, six system digests, 11 topic guides, house-profile template, source-coverage validator, installer, source sync, and eval tooling.
- The raw source snapshots used to build it were moved out of the repository to a local folder named **`SKILL BUILD SOURCES`** (not published; keep third-party downloads out of git).

A clean-room successor, if built, should start from neutral, diverse products and verify generality with neutral evals before making general claims.
