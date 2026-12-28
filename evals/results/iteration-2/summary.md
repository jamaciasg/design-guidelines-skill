# Evaluation iteration 2 — focused rerun

**Date:** 2026-12-28  
**Trigger:** Iteration 1 showed with-skill over-produced on a broad "review + redesign the interaction model" request (eval 7: 26,083 chars vs 10,724 baseline; slowest/highest-token with-skill run).  
**Change tested:** Added a depth-control rule to `SKILL.md` ("Match depth to the ask"; reviews stop at a compact redesign of changed behavior unless a full spec is requested) and a matching note in `references/templates/design-review.md`.  
**Run:** Eval 7 with-skill only, fresh independent subagent session `ses_d41c7b2e2ffe2fHkPCXEkYRN1W`, same prompt/model/harness. No new baseline; iteration-1 baseline remains the comparison.

## Result

| Metric | Iteration 1 with-skill | Iteration 2 with-skill | Iteration 1 baseline |
|---|---:|---:|---:|
| Output chars | 26,083 | **13,179** | 10,724 |
| Input tokens | 37,355 | **29,942** | 17,801 |
| Duration | 167s | 143s | 60s |
| Grounding | 5 | 5 | 2 |
| Decision | 5 | 5 | 5 |
| A11y / safety | 5 | 5 | 5 |
| Actionability | 5 | 5 | 5 |
| Scope / concision | 3 | **4** | 4 |
| Honesty | 5 | 5 | 4 |
| Average | 4.67 | **4.83** | 4.17 |

- **Kept:** all six Eval 7 assertions, blockers, relevant citations (HIG, Fluent, Carbon, Atlassian, WCAG), DragoNote invariants, states, accessibility, offline/manual fallback, and acceptance checks.
- **Improved:** removed duplicated state/copy/acceptance sections; merged into a compact flow + states/accessibility block. Output nearly halved and remains ~1.2x baseline length.
- **Not rerun:** other evals/baselines; trigger suite still unexecuted (no reliable selection telemetry). Results should be read as a targeted regression check, not a full second benchmark.

## Decision

Adopt the depth-control change in v1.0.0. No further tuning before local installation; next evaluation round should cover the remaining five task evals and trigger behavior in a harness with skill-selection telemetry.
