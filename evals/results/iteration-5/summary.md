# Evaluation iteration 5 — final trigger suite and v1.0.0 task baseline

**Date:** 2026-12-28  
**Model:** `nvidia/qwen/qwen4-35b-a3b` (free Nvidia endpoint; text/code only)  
**Runner:** `scripts/run-evals.mjs`, fresh OpenCode sessions, seeded synthetic workspace, concurrency 2, targeted reruns for slow queries.  
**Grading:** task outputs were graded blind in iteration 3; this iteration focused on trigger selection after two description revisions.

## Final description

The v1.0.0 `SKILL.md` description now explicitly names:

- interaction and motion specs;
- component and interaction specs;
- design systems and house profiles;
- audits of screens, components, screenshots, prototypes, or front-end diffs;
- AI assistant/agent feature design and reviews;
- exclusions for backend, data, build/tooling, behavior-preserving refactors, and non-interface visuals.

Trigger queries were not changed.

## Trigger results

`qwen4-35b-a3b/trigger-summary.json` is the assembled final run. It combines four chunks plus clean reruns for triggers 12, 17, and 18.

| Metric | Result | Target |
|---|---:|---:|
| Should-trigger queries that selected the skill | **8/10** | ≥ 9/10 |
| Near-miss queries that falsely selected the skill | **0/10** | ≤ 1/10 |
| Clean negative completions | 9/10 | — |
| Timed-out negative queries | 1 (trigger 17, after 300s and 420s attempts) | — |

### Missed positives

- **8 — AI feature design:** “Design an AI summarization feature for a notebook app that respects privacy and doesn't edit notes automatically.”
- **10 — broad design direction:** “We want onboarding to feel more expressive and current without making the app harder to use — what should we change?”

Both misses produced useful answers without the skill, but the harness did not select it. The miss pattern changed across description revisions (iteration 3: 2 and 8; iteration 4: 2, 4, and 8; iteration 5: 8 and 10), so selection is stochastic as well as description-sensitive. We stopped after the second revision rather than tuning against individual queries.

### Negative specificity

All 10 near-miss queries avoided the skill, including TypeScript errors, backend rate limiting, build warnings, architecture summaries, git messages, SQL, refactors, CI, logo conversion, and CSS tooling. Trigger 17 timed out on both attempts but still did not select the skill; its output is marked incomplete rather than counted as a clean answer.

## Task-eval relationship

The full 8-task with-skill/baseline benchmark and blind grading are recorded in [`iteration-3/summary.md`](../iteration-3/summary.md): baseline average **4.05** (5/8 pass), with-skill average **4.80** (8/8 pass). Those task runs used the skill content before the final description tightening. The with-skill task protocol reads `SKILL.md` directly rather than relying on auto-selection, and the later change was limited to the description/do-not-trigger wording, not the referenced guidance. This limitation is stated here rather than hidden.

## Limitations

- Positive trigger target was not met: 8/10, below the 9/10 advisory bar.
- One negative query timed out twice; it is preserved as an error row, not a clean completion.
- One model and one harness; skill selection can vary between identical runs.
- These results measure selection, not answer quality. The missed-positive outputs were not separately benchmarked.
- Task-eval scores come from iteration 3 and were not rerun after the final description change.
