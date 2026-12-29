# Evaluation iteration 4 — trigger description revision (diagnostic)

**Date:** 2026-12-28  
**Model:** `nvidia/qwen/qwen4-35b-a3b` (free Nvidia endpoint; text/code only)  
**Purpose:** test whether a more explicit `SKILL.md` description improves skill selection after iteration 3's incomplete trigger diagnostic. Task-eval results are unchanged from iteration 3 because the with-skill task protocol reads `SKILL.md` directly and does not depend on auto-selection.

## Description change

The iteration-4 description added explicit mentions of:

- audits of screens, components, screenshots, prototypes, or front-end diffs;
- AI assistant/agent experience reviews;
- exclusions for build/tooling and pure refactor near misses.

The full trigger suite was split into two chunks because the harness command timeout was shorter than a 20-query run.

## Results

### Positives (chunk A, complete)

- **7/10** should-trigger queries selected the skill.
- Misses:
  - 2 — `Review src/components/SyncDialog.tsx for usability and accessibility before I open the PR.`
  - 4 — `Give me an interaction spec for minimizing and expanding the pen shelf, including timing and reduced motion.`
  - 8 — `Design an AI summarization feature for a notebook app that respects privacy and doesn't edit notes automatically.`
- See `qwen4-35b-a3b-a/trigger-summary.json`.

### Negatives (chunk B, incomplete)

- **0 false triggers** among 9 completed negative queries.
- Trigger 14 (`Optimize this SQL query…`) hit the 300s session timeout; it still did not select the skill, but the run is not a clean completion.
- Trigger 20 did not finish before the harness command timeout.
- See `qwen4-35b-a3b-b/trigger-summary-partial.json`.

## Interpretation

The first description revision did not reach the 9/10 positive target, and the miss pattern changed from iteration 3 (2 and 8) to iteration 4 (2, 4, and 8). This suggests selection is stochastic as well as description-sensitive. The misses still map to real scope phrases — component/code review, interaction/motion specs, and AI feature design — so a second, more explicit revision was made for iteration 5. Trigger queries were not changed.

## Limitations

- Incomplete negative run; one timeout and one unfinished query.
- One model and one harness; no cross-model trigger claim.
- Skill selection can vary between identical runs. A single 20-query pass is a sample, not a deterministic guarantee.
- These results measure whether the harness selects the skill, not the quality of the resulting answer.
