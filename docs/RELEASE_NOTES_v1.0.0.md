# design-guidelines v1.0.0

Portable Agent Skill for UI/UX design, review, and implementation, synthesizing Apple Human Interface Guidelines, Material Design 3, Microsoft Fluent 2, IBM Carbon, Atlassian Design System, and WCAG 2.2 AA.

## Highlights

- **Precedence ladder instead of averaged guidance:** safety/accessibility floor → target platform → project invariants → cross-system consensus → borrowed patterns.
- **Source-grounded references:** official links are validated against committed coverage indexes; high-risk numeric/normative claims are spot-audited.
- **House profiles:** template plus DragoNote, touch-first tablet, and dense web admin examples show how to turn product invariants into an agent overlay.
- **12 worked examples** and two React/Tailwind code recipes for reviews, design decisions, specs, comparisons, focus/keyboard, tables, navigation, empty states, and AI wait/cancel/error flows.
- **Reproducible evaluation tooling:** fresh-session task and trigger runners, isolated baselines, blind A/B grading preparation, published outputs, and honest limitations.
- **Maintenance tooling:** source sync/change detection, offline validator, harness installer, CI validation, and launch/community documentation.

## Evaluation summary

Evaluated on Qwen4 35B-A3B (Nvidia free endpoint) with fresh OpenCode sessions and blind A/B grading:

- **Task evals:** all 8 tasks ran with-skill vs baseline. Baseline average **4.05**, 5/8 pass; with-skill average **4.80**, 8/8 pass.
- **Failure mode caught:** the baseline replaced Fluent's 44/48 touch rule with 32px, made an unsourced Carbon ~48px claim, and dropped citations in the AI/table specs. With-skill matched official pages and respected product invariants.
- **Cost:** with-skill used ~8.4x more input tokens and ~1.6x longer output, but total wall time was similar because baselines sometimes spent much longer reasoning.
- **Trigger evals:** final 20-query run selected the skill on **8/10** should-trigger queries and produced **0/10** false triggers on near-miss queries. The 9/10 positive target was not met; misses are documented rather than tuned away. One negative query timed out twice but still did not select the skill.

Full transcripts, scores, run metadata, and limitations: `evals/results/iteration-3/` and `evals/results/iteration-5/`.

## Honest limits

- Independent synthesis; not affiliated with or endorsed by Apple, Google, Microsoft, IBM, Atlassian, or the W3C.
- Source coverage is a dated snapshot (2026-12-28); verify time-sensitive details against official pages.
- Atlassian content is reference-only under its license; no copied passages or assets are included.
- Evals measure defined tasks and skill selection; they do not prove universal superiority, live visual correctness, or device behavior.
- No result replaces browser, screen-reader, iPad, Apple Pencil, or accessibility testing.

## Install

```bash
git clone https://github.com/jamaciasg/design-guidelines-skill.git
cd design-guidelines-skill
node scripts/install.mjs --harness opencode --scope user
```

See `README.md`, `DEMO.md`, and `docs/LAUNCH.md` for more.
