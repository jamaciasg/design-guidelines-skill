# Evaluation guide

## What is here

- `evals.json` — 8 realistic design/review tasks with expected outputs and assertions.
- `fixtures/` — synthetic inputs for eval 1 (toolbar), eval 3 (settings form), eval 4 (custom toggle). None is real DragoNote code or user data.
- `trigger-evals.json` — 20 queries (10 should-trigger, 10 near-miss should-not-trigger).
- `rubric.md` — six scoring dimensions and the pass bar.
- `claims-audit.md` — spot audit of numeric and normative claims against source snapshots.
- `results/` — executed evaluations only; see `results/README.md` for layout.

## Reproducible runner

`scripts/run-evals.mjs` runs fresh OpenCode sessions, saves prompts/transcripts/outputs/telemetry, and never grades by itself. It requires the skill installed at user scope for trigger runs:

```bash
# All 8 task evals, with-skill and baseline, one model
node scripts/run-evals.mjs --iteration iteration-N --label my-model --model provider/model-id

# A subset or one configuration
node scripts/run-evals.mjs --iteration iteration-N --label my-model --evals 2,4 --configs with-skill

# 20 trigger queries in a seeded synthetic workspace
node scripts/install.mjs --harness opencode --scope user --force
node scripts/run-evals.mjs --iteration iteration-N --label my-model --trigger
```

Task baselines run in an isolated temporary workspace containing only the fixture files referenced by the task, so the model cannot accidentally read the skill. With-skill runs use the skill repository as the workspace and are instructed to read `SKILL.md` and follow its routing. Trigger runs use a synthetic notes workspace and detect actual skill selection from exported tool calls.

After a task run, prepare blind grading copies with:

```bash
node scripts/prepare-blind-grading.mjs --iteration iteration-N --label my-model
```

This creates `answer-a.md` / `answer-b.md` pairs with task text, assertions, and the rubric in the gitignored `.cache/blind-grading/` folder, plus a separate `map.json` that should not be shown to the grader.

## Local protocol

1. **Trigger check:**
   - In a fresh session, submit each of the 20 trigger queries without naming the skill.
   - Record whether the transcript invokes the `design-guidelines` skill or reads the installed skill before answering.
   - If a harness cannot expose or reliably test skill selection, label the result advisory and rely on reviewing the description's coverage instead.
2. **Task comparison:**
   - For each task, run two independent sessions: **with-skill** (instructed to use the skill at its installed path) and **baseline** (same model, same tools, no skill reference).
   - Pass fixture paths relative to the skill root; include the fixture content inline if the agent cannot read the skill directory.
   - Save outputs and grade them blind with `rubric.md` where practical. A useful blind protocol copies each pair into neutral A/B files, removes run metadata, and grades both against the same task and assertions.
   - Check assertions in `evals.json`; all critical assertions must pass.
3. **Iterate:**
   - Fix the weakest dimension(s) across at least two tasks; avoid overfitting to one example.
   - Preserve prior results and record the change in `CHANGELOG.md` if skill behavior changes.
4. **Claims audit:**
   - Spot-check high-risk numeric/normative claims against official source pages and record house heuristics that are not source claims in `claims-audit.md`.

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
- Disclose when a worked example closely matches an eval task and the with-skill session read it; that score measures calibrated-example value, not blind generalization alone.
- Do not change trigger queries merely to improve a score. If a miss reveals a real scope ambiguity, adjust the skill description and rerun the full trigger suite.
