# Evaluation results

Only actually executed evaluations belong here. Each iteration is stored under `evals/results/iteration-N/` with:

- `run.json` — prompt, eval id, configuration (`with-skill` or `baseline`), model/session label, timestamp, and whether the harness is independent;
- `output.md` — the answer (or transcript pointer);
- `grading.json` — dimension scores, failed assertions, and reviewer notes;
- `summary.md` — aggregate scores and the improvements to apply next.

Do not fabricate baseline outputs, scores, or timing. If an independent session or runner is unavailable, record the limitation instead of simulating a comparison. See `evals/rubric.md` for the scoring dimensions and pass bar, and `evals/README.md` for the local protocol.
