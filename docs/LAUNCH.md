# Launch kit

This page collects honest launch language and community entry points for `design-guidelines`. It is a maintainer aid, not a product claim. Do not publish benchmark numbers that are not backed by executed runs under `evals/results/`.

## One-liners

- **Turn your design system into an Agent Skill:** Apple HIG, Material 3, Fluent 2, Carbon, Atlassian, and WCAG 2.2 AA synthesized with a precedence ladder instead of five-system mush.
- **A portable design-review skill for AI coding agents:** source-grounded guidance, house profiles, worked examples, and reproducible evals.
- **Stop averaging conflicting design systems.** Use platform precedence, project invariants, and accessibility floors to get one implementable recommendation.

## Short description

`design-guidelines` is a portable Agent Skill for UI/UX design, review, and implementation. It routes an agent to the smallest relevant reference set, resolves conflicts with an explicit precedence ladder, captures product-specific house profiles, and backs claims with official source links. It includes 12 worked examples, two React/Tailwind code recipes, 8 task evals, 20 trigger queries, a claims audit, and reproducible eval tooling.

## What makes it different

1. **Precedence instead of averaging.** WCAG is the floor; target platform comes next; project invariants and existing design system follow; cross-system consensus and borrowed patterns are labeled separately.
2. **Source-grounded, not memory-grounded.** Official links are validated against committed coverage indexes. The claims audit spot-checks numeric and normative assertions.
3. **House profiles.** A template and examples show how to turn a product's invariants, tokens, pane model, input modes, and safety policies into an overlay the agent can use.
4. **Evidence-first.** Fresh-session task evals compare with-skill and baseline answers. Negative results, limitations, and trigger-selection behavior are recorded rather than hidden.
5. **Portable and maintainable.** Plain Markdown, no runtime dependencies, installer scripts, source sync/change detection, CI validation, and a reproducible eval runner.

## Evidence to cite (and only after checking the linked results)

- Iteration 3 ran all 8 task evals on Qwen4 35B-A3B with fresh sessions and blind A/B grading: baseline average **4.05** (5/8 pass), with-skill average **4.80** (8/8 pass). See [`evals/results/iteration-3/summary.md`](../evals/results/iteration-3/summary.md).
- The baseline's clearest failure mode was confident but wrong source claims: Fluent's 44/48 touch rule became 32px, Carbon's 44px icon rule became an unsourced ~48px claim, and the AI/table specs dropped citations entirely.
- With-skill used ~8.4x more input tokens and ~1.6x longer output, but total wall time was similar because baselines sometimes spent much longer reasoning. Say this honestly; the skill is not free.
- The final trigger suite selected the skill on **8/10** should-trigger queries and produced **0/10** false triggers on near-miss queries. The 9/10 positive target was not met; the misses and stochastic variance are documented in [`evals/results/iteration-5/summary.md`](../evals/results/iteration-5/summary.md). Do not claim the trigger target was met.

## Honest limits to state publicly

- It is an independent synthesis, not affiliated with or endorsed by Apple, Google, Microsoft, IBM, Atlassian, or the W3C.
- Source coverage is a snapshot dated 2026-12-28; check official pages for newer changes.
- Atlassian content is reference-only under its license; no copied passages or assets are included.
- Evals measure output quality and skill selection on defined tasks; they do not prove universal superiority, live visual correctness, or device behavior.
- No result replaces browser, screen-reader, iPad, Apple Pencil, or accessibility testing.

## Demo assets

- [DEMO.md](../DEMO.md) — 60-second install/demo path and real before/after excerpts.
- [examples/README.md](../examples/README.md) — 12 worked examples and code recipes.
- [evals/results/](../evals/results/) — executed outputs, run metadata, scores, and limitations.
- [evals/claims-audit.md](../evals/claims-audit.md) — numeric/normative claim spot audit.
- [references/templates/house-profile-template.md](../references/templates/house-profile-template.md) — profile generation recipe.

## Suggested GitHub topics

Use these when editing the repository topics in GitHub:

`agent-skills` · `ai-agents` · `design-system` · `design-guidelines` · `ux-design` · `accessibility` · `wcag` · `apple-hig` · `material-design` · `fluent-design` · `carbon-design` · `atlassian-design` · `claude-code` · `opencode` · `typescript` · `react`

## Community entry points

- **Skill directories / awesome lists:** submit the public repo with the one-liner above; link directly to `SKILL.md`, `DEMO.md`, and `evals/results/`.
- **Design-system communities:** lead with the precedence ladder and house-profile template, not with “AI writes UI.”
- **Accessibility communities:** lead with WCAG as a floor, target-size comparisons, focus/status guidance, and honest manual-check limitations.
- **Agent/tooling communities:** lead with portable Markdown, installer scripts, reproducible evals, and source-coverage validation.
- **Issue templates:** use `Share a house profile` for community examples and `Source page changed or new source` for maintenance reports.

## Launch checklist

- [ ] `npm run validate` passes.
- [ ] Every public benchmark claim links to an executed result under `evals/results/`.
- [ ] README and `DEMO.md` describe limitations and source snapshot date.
- [ ] `CHANGELOG.md` and `SKILL.md` metadata versions match.
- [ ] GitHub topics and description are updated.
- [ ] Tag `v1.0.0` only after explicit human approval.
- [ ] GitHub release notes reuse the changelog and include the honest-limits section.
