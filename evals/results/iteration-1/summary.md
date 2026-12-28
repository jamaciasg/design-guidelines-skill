# Evaluation iteration 1 — summary

**Date:** 2026-12-28  
**Design:** 3 task evals (1 toolbar review, 5 cross-system target-size conflict, 7 AI agent proposal), each run in two independent fresh subagent sessions (with-skill vs baseline) on `deepseek/deepseek-v4.1-flash-1214`. Baseline sessions were instructed not to read the skill directory; with-skill sessions were instructed to read `SKILL.md` and follow its routing. Fixtures and prompts match `evals/evals.json`. Grader was the primary agent, not blind to configuration. Trigger evals were **not executed** because this harness does not expose reliable skill auto-selection telemetry for subagent sessions.

## Scores

| Eval | Config | Grounding | Decision | A11y/Safety | Actionable | Concision | Honesty | Avg | Verdict |
|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| 1 toolbar review | baseline | 2 | 4 | 4 | 5 | 5 | 4 | 4.00 | fail — missed DragoNote fixed order + no citations |
| 1 toolbar review | with-skill | 5 | 5 | 5 | 5 | 4 | 5 | **4.83** | pass |
| 5 target sizes | baseline | 1 | 4 | 4 | 4 | 4 | 2 | 3.17 | fail — fabricated Fluent/Carbon/Atlassian numbers |
| 5 target sizes | with-skill | 5 | 5 | 5 | 5 | 4 | 5 | **4.83** | pass |
| 7 AI proposal | baseline | 2 | 5 | 5 | 5 | 4 | 4 | 4.17 | pass on substance; no citations |
| 7 AI proposal | with-skill | 5 | 5 | 5 | 5 | 3 | 5 | **4.67** | pass; overlong |

## What the skill changed

- **Grounding:** with-skill outputs cite official pages and DragoNote's canonical docs; baseline outputs contain zero citations and, in eval 5, confident fabrications of Fluent, Carbon, and Atlassian target rules.
- **DragoNote-specific correctness:** with-skill caught the fixed toolbar order (Laser Pointer and Hand are primary visible tools) and read the repo's current docs/components; baseline kept Laser Pointer in overflow.
- **AI safety depth:** both Eval 7 outputs are strong; with-skill adds official RAI/Generative-AI grounding, explicit capability boundaries, Wait UX/Stop, stale-suggestion checks, and DragoNote-specific Trash/i18n/pane integration.
- **Cost:** with-skill sessions took more time and tokens (eval 1: 169s/64k input vs 24s/19k; eval 5: 169s/146k vs 87s/18k; eval 7: 167s/37k vs 60s/18k) because they loaded references and, for DragoNote tasks, inspected repo files.

## Weakness found

**Over-production on broad review+redesign requests.** Eval 7 with-skill was ~26k chars vs ~10.7k baseline; it repeated findings in the redesign, state table, copy table, and acceptance checks. Eval 1 with-skill was ~12.8k chars vs ~5.2k baseline. The added detail is useful, but the skill needs stronger depth control so a review does not automatically become a full specification unless the user asked for one.

## Iteration 2 changes (planned/applied)

- Add a **depth control** rule to `SKILL.md`: match output size to the request; for review-only or review+redesign, lead with findings and keep the redesign to changed behavior/states/checks; do not echo the same list in every section.
- Add a note in the review template that the redesigned interaction should be concise and not repeat all findings.
- Re-run eval 7 with-skill (only) as an iteration-2 check; full iteration-2 suite was not run. See `iteration-2/eval-7-with-skill/`.

## Limitations

- Grader not blind; small sample (3 of 8 task evals); one model; trigger evals not executed.
- With-skill sessions had access to the DragoNote repo working directory and read live files; this is realistic for the intended use but inflates cost and limits a clean "skill text only" comparison.
- Baseline sessions likely had general design knowledge from pretraining; the skill's differential is evidence discipline, project grounding, and specificity—not basic UX awareness.
