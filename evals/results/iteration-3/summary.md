# Evaluation iteration 3 — full task suite on Qwen4 35B-A3B

**Date:** 2026-12-28  
**Model:** `nvidia/qwen/qwen4-35b-a3b` (free Nvidia endpoint; text/code only)  
**Runner:** `scripts/run-evals.mjs`, fresh OpenCode sessions, concurrency 2, 480s per-session timeout.  
**Task protocol:** all 8 task evals ran in both configurations. With-skill sessions used the skill repository as the workspace and were instructed to read `SKILL.md` and follow its routing. Baseline sessions ran in an isolated temporary workspace containing only the fixture files referenced by the task, with no skill available.  
**Grading:** blind. Each pair was copied into neutral A/B files with `scripts/prepare-blind-grading.mjs`; the grader saw only the task, assertions, rubric, and two anonymous answers. Grader was also Qwen4 35B-A3B in a separate subagent session. The A/B mapping was kept outside the grading folders.

## Task results

| Eval | Baseline | With-skill | Key difference |
|---|---:|---:|---|
| 1 — DragoNote toolbar review | 4.17 (pass) | **4.83** | Both caught the blockers; baseline missed focus-visible entirely and cited no sources. With-skill caught fixed toolbar order, pane-aware overflow, and in-app confirmation. |
| 2 — Overlay decision in split view | 4.67 (pass) | **4.83** | Both chose a nonmodal inspector. With-skill added official HIG/M3/Carbon/WCAG links and explicit tradeoffs. |
| 3 — Settings form audit | 4.20 (pass) | **4.80** | Both fixed labels/validation/targets. Baseline included an unsupported Safari placeholder claim; with-skill provided a fuller accessible state machine. |
| 4 — Custom toggle audit | 4.00 (pass) | **4.80** | Both found semantics/target/label issues. Baseline had no citations; with-skill cited WCAG/HIG and added manual checks. |
| 5 — Cross-system target sizes | 4.00 (**fail**) | **4.83** | Baseline replaced Fluent's 44/48 touch rule with 32px and made an unsourced Carbon ~48px claim. With-skill matched official pages and refused to invent an Atlassian touch rule. |
| 6 — Motion review | 4.00 (pass) | **4.67** | Baseline was technically correct but uncited and missed motion-as-only-meaning. With-skill cited HIG/Carbon/WCAG and gave reduced-motion CSS. |
| 7 — AI agent proposal | 3.67 (**fail**) | **4.83** | Baseline had strong product reasoning but zero citations and no accessibility coverage. With-skill added AI guidance, provenance, wait/stop states, and fallbacks. |
| 8 — Dense table on iPad | 3.67 (**fail**) | **4.83** | Baseline was implementable but uncited and missed DragoNote Trash/pane/i18n invariants. With-skill used precedence and honored project invariants. |

**Averages:** baseline **4.05**, 5/8 pass; with-skill **4.80**, 8/8 pass.

## Cost and length

| Metric | Baseline total | With-skill total |
|---|---:|---:|
| Duration | 562s | 587s |
| Input tokens | 22,371 | 187,003 |
| Output tokens | 11,906 | 19,975 |
| Reasoning tokens | 28,588 | 25,608 |
| Output characters | 44,655 | 70,537 |

With-skill used ~8.4x more input tokens and produced ~1.6x longer answers, but total wall time was similar because baselines sometimes spent much longer reasoning (eval 5 baseline: 223s, 14,688 reasoning tokens). The skill's cost is context loading, not necessarily latency.

## Trigger diagnostic (incomplete)

The first trigger run used the pre-v1.0.0 description. It completed **16 of 20** queries before the harness command timed out:

- Positive queries: **8/10** selected the skill. Misses were `ui-review` ("Review src/components/SyncDialog.tsx…") and `ai-ux` ("Design an AI summarization feature…").
- Negative queries completed: **6/6** did not select the skill.
- Triggers 17–20 were not run in this iteration.

This was below the 9/10 positive target, so the `SKILL.md` description was made more explicit about reviewing components/screenshots/front-end diffs and AI assistant/agent experiences, and near-miss exclusions were aligned. The partial run is preserved in `qwen4-35b-a3b/trigger-summary-partial.json`; the full 20-query rerun is recorded under `iteration-4/`.

## Limitations

- One model per configuration; no cross-model generalization claim.
- The blind grader was also Qwen4 35B-A3B. It was isolated from run metadata and configuration labels, but same-model grading can still share blind spots.
- Task prompts and assertions were authored by the skill maintainer; they measure this suite, not every possible design task.
- Two worked examples closely match eval tasks: `examples/01-dragonote-toolbar-review.md` ↔ eval 1 and `examples/10-cross-system-target-sizes.md` ↔ eval 5. The with-skill sessions read those examples. That is intended skill content, but it means those two scores also measure the value of calibrated examples, not blind generalization alone.
- With-skill sessions could read the skill repository but not a live DragoNote app or device; product invariants came from the profile snapshot.
- No result replaces browser, screen-reader, iPad, Apple Pencil, or accessibility testing.
- The trigger diagnostic is incomplete and was used only to motivate a description change, not as the final trigger benchmark.
