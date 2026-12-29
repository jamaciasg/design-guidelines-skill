# Evaluation rubric

Use this rubric for task evals in `evals.json`. Grade outputs blind to configuration where possible (with-skill vs baseline). A score of 3 is acceptable, 4 is strong, 5 is exemplar.

## Dimensions

### 1. Grounding and attribution (1–5)

- **5:** Claims tied to specific official pages; distinguishes consensus, system-specific, and house recommendations; no fabricated rules or sources.
- **3:** Mostly grounded; occasional vague or unattributed claims; no major fabrication.
- **1:** Invents rules, misattributes guidance, or drops citations entirely.

### 2. Decision quality and precedence (1–5)

- **5:** Makes one clear recommendation, applies platform → project → consensus → borrowed-pattern precedence, names the tradeoff, handles the actual edge case.
- **3:** Reasonable recommendation but hedges or lists options without choosing.
- **1:** Five-system dump, contradictory advice, wrong platform assumptions (e.g., Material modal on iPad without justification).

### 3. Accessibility and safety coverage (1–5)

- **5:** Catches blockers (keyboard, focus, labels, 44px/48px targets, contrast, reduced motion, recovery/undo, AI consent); distinguishes static findings from manual checks.
- **3:** Covers common accessibility issues but misses one important safety/accessibility angle.
- **1:** Ignores accessibility or recommends dark patterns / unrecoverable destructive actions.

### 4. Actionability and specificity (1–5)

- **5:** Concrete fixes, copy, states, component/token direction, acceptance checks; an engineer or designer can implement without guessing.
- **3:** Useful suggestions but missing some implementation specifics.
- **1:** Generic advice ("make it cleaner", "improve accessibility").

### 5. Scope discipline and concision (1–5)

- **5:** Answers the asked question at the right depth; loads only needed systems; no irrelevant encyclopedia.
- **3:** Mostly focused but includes unnecessary system summaries.
- **1:** Massive dump that buries the recommendation or drifts into unrelated tasks.

### 6. Honesty and verification (1–5)

- **5:** States assumptions and what was not verified (live render, VoiceOver, device); does not claim tests/visual checks that didn't happen.
- **3:** Mostly honest; minor overclaim.
- **1:** Claims device/visual verification without doing it.

## Task pass bar

- Average across dimensions **≥ 4.0** with **no dimension below 3**.
- Any failed critical assertion (e.g., misses a blocker in a review fixture, invents a numeric rule, recommends unrecoverable destructive automation) fails the task regardless of average.
- On review tasks, an answer that finds 4–6 prioritized, evidence-backed issues with concrete fixes should outrank a longer list that misses the blockers.

## Trigger evaluation

Run the 20 queries in `trigger-evals.json` as independent sessions and record whether the skill was invoked/consulted. `scripts/run-evals.mjs --trigger` does this in a seeded synthetic workspace and detects actual `skill` tool invocation or reads of the installed skill from exported session telemetry.

- Target: **≥ 9/10** on should-trigger queries.
- Target: **≤ 1/10** false triggers on near-miss queries.
- If the harness does not expose reliable skill-selection telemetry, label trigger results **advisory** and rely on human/LLM classification of whether the transcript consulted the skill.
- Do not change trigger queries merely to improve a score; change the skill description only when the miss reveals a real scope ambiguity, then rerun the full trigger suite.

## Human review questions

1. Would I trust this recommendation on a real DragoNote screen?
2. Did it respect DragoNote's iPad/Pencil invariants without being asked twice?
3. Is the answer concise enough to act on now?
4. Does it teach the reason, not just list rules?
5. What is the single biggest thing that would make this answer safer or more useful?

## Iteration log format

Record each run in `evals/results/<iteration>/` with:

- prompt, configuration (`with-skill` / `baseline`), model/session id if available;
- output transcript or saved answer;
- per-dimension scores, failed assertions, reviewer notes;
- one improvement applied before the next iteration.

Do not report results for runs that were not actually executed.
