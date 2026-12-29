# Evaluation results

Only actually executed evaluations belong here. Each iteration is stored under `evals/results/iteration-N/` and may contain one folder per model label. Each run directory contains:

- `prompt.txt` or the prompt source metadata — the exact task or trigger input;
- `run.json` — eval id, configuration (`with-skill`, `baseline`, or `trigger`), model/session label, timestamp, workspace protocol, duration, tokens, tool names, and error state when available;
- `transcript.jsonl` — raw OpenCode event stream when the runner captured it;
- `output.md` — the answer (or transcript pointer);
- `grading.json` — dimension scores, failed assertions, and reviewer notes for task evals;
- `trigger-summary.json` — aggregate trigger selection results for a trigger run.

Iteration summaries (`summary.md`) describe the protocol, score table, improvements applied, and limitations. Do not fabricate baseline outputs, scores, or timing. If an independent session or runner is unavailable, record the limitation instead of simulating a comparison. See `evals/rubric.md` for the scoring dimensions and pass bar, and `evals/README.md` for the local protocol.
