# Evaluation guide

## What is here

- `evals.json` — 8 realistic design/review tasks with expected outputs and assertions.
- `fixtures/` — synthetic inputs for eval 1 (toolbar), eval 3 (settings form), eval 4 (custom toggle). None is real DragoNote code or user data.
- `trigger-evals.json` — 20 queries (10 should-trigger, 10 near-miss should-not-trigger).
- `rubric.md` — six scoring dimensions and the pass bar.
- `results/` — executed evaluations only; see `results/README.md` for layout.

## Local protocol

1. **Trigger check (advisory in most harnesses):**
   - In a fresh session, submit each of the 20 trigger queries without naming the skill.
   - Record whether the transcript loads `SKILL.md`/references before answering.
   - If the harness cannot expose or reliably test skill selection, label the result advisory and rely on reviewing the description's coverage instead.
2. **Task comparison:**
   - For each task, run two independent sessions: **with-skill** (instructed to use the skill at its installed path) and **baseline** (same model, same tools, no skill reference).
   - Pass fixture paths relative to the skill root; include the fixture content inline if the agent cannot read the skill directory.
   - Save outputs and grade them blind with `rubric.md` where practical.
   - Check assertions in `evals.json`; all critical assertions must pass.
3. **Iterate:**
   - Fix the weakest dimension(s) across at least two tasks; avoid overfitting to one example.
   - Preserve prior results and record the change in `CHANGELOG.md` if skill behavior changes.

## What counts as progress

- Higher grounding/citation accuracy without bloating context.
- Correct precedence decisions (iPad-first HIG over imported web/Android patterns; WCAG as floor).
- Catching blockers and safety issues in review tasks.
- Clearer, shorter answers (less five-system dumping).
- No regressions in trigger specificity (near-misses stay untriggered).

## Honesty rules

- Do not report a self-review in one context as an independent baseline.
- Do not estimate token counts/timings unless the harness exposes them.
- If a fixture or task changes, rerun it before comparing scores.
