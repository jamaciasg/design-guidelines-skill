# 60-second demo

This page shows the skill doing the job it was built for: resolving conflicting design guidance, grounding claims, respecting a product's invariants, and stopping at the requested depth.

## 1. Install and ask

```bash
git clone https://github.com/jamaciasg/design-guidelines-skill.git
cd design-guidelines-skill
node scripts/install.mjs --harness opencode --scope user --symlink --force
```

Then ask a fresh session:

> “Our team is arguing about button size. One designer cites WCAG's 24px, another wants 32px for density, another says 48px. Explain what Apple HIG, Material 3, Fluent 2, Carbon, Atlassian, and WCAG 2.2 AA actually say about target sizes, then give a rule for a cross-platform touch app with an iPad-first surface and a dense web admin console.”

Expected shape: a per-system comparison that states what each number measures, a distinction between WCAG's AA floor and platform touch baselines, no invented Atlassian touch rule, and two explicit rules rather than an averaged number.

## 1b. See it rendered

Open [`showcase/index.html`](showcase/index.html) locally — or visit the live site at **[jamaciasg.github.io/design-guidelines-skill](https://jamaciasg.github.io/design-guidelines-skill/)** — no server or build step needed. It shows eight interactive synthetic interfaces: six single-platform examples (iPadOS HIG with Spanish UI, Material 3, Fluent 2 with German UI, Carbon, a keyboard-first command palette, a Spanish collaboration workspace) plus two cross-device products that mix every source in one house profile — **Folio**, a PDF editor, and **Scrawl**, a live sketchpad — each with Desktop, Tablet, and Phone layouts sharing one state. Try the iOS delete → Undo flow, Material chips and bottom sheet, the Fluent delete dialog with Undo, Carbon's overflow menu and batch bar, the palette's keyboard navigation, the Spanish resolve/delete flow, PDF page/annotation sync across devices, and drawing + undo/redo + stylus-only mode in the sketchpad.

## 2. See a real difference: target sizes

The executed eval is [iteration-1 eval 5](evals/results/iteration-1/eval-5-baseline/output.md). The no-skill baseline confidently stated:

> Fluent 2: **40×40 px** touch. Carbon: **48×48 px** touch. Atlassian: **44×44 px** touch.

Those numbers are not what the cited systems publish. The with-skill answer in the same iteration ([eval-5-with-skill](evals/results/iteration-1/eval-5-with-skill/output.md)) used the official pages instead:

| System | Actual published rule |
|---|---|
| Apple HIG | 44×44 pt hit region; 28×28 pt is only the constrained minimum |
| Material 3 | 48×48dp touch target; 44×44dp pointer recommendation; 8dp spacing |
| Fluent 2 | 44×44 iOS/web touch; 48×48 Android |
| Carbon | 44px+ touch target for interactive icons; 24–48px dense button heights |
| Atlassian | 24×24px pointer minimum for icons in interactive elements; no published touch number |
| WCAG 2.2 | 24×24 CSS px AA floor with exceptions; 44×44 AAA enhanced target |

The decision is also concrete: 44×44 minimum for iPad touch, 48×48dp for Material/Android, and a separate dense pointer rule for the web admin with WCAG's 24px floor. It does not average the numbers into a fake “cross-platform” compromise.

## 3. See a real difference: product invariants

For the synthetic DragoNote toolbar review, the no-skill baseline found several real issues but left **Laser Pointer** in overflow and cited nothing. The with-skill answer ([iteration-1 eval 1](evals/results/iteration-1/eval-1-with-skill/output.md)) also caught the documented fixed toolbar order, the 44×44px invariant, the banned `window.confirm` pattern, pane-aware overflow behavior, and the need for an in-app destructive confirmation. That is the house-profile difference: generic accessibility advice is useful, but the product's own invariants change the recommendation.

## 4. Reproduce it

```bash
npm run validate
node scripts/run-evals.mjs --iteration my-iteration --label my-model --model provider/model-id
node scripts/run-evals.mjs --iteration my-iteration --label my-model --trigger
```

Task baselines run in an isolated temporary workspace with only the referenced fixture; with-skill runs are instructed to read `SKILL.md` and follow its routing. Trigger runs use a synthetic workspace and detect actual skill selection from exported tool calls. Raw outputs, run metadata, and limitations are saved under `evals/results/`.

## Current executed benchmark

Iteration 3 ran all 8 task evals on `nvidia/qwen/qwen4-35b-a3b` with fresh sessions and blind A/B grading:

- **Baseline:** average 4.05, 5/8 pass. It missed focus-visible in the toolbar review, replaced Fluent's 44/48 touch rule with 32px, dropped all citations in the AI proposal, and missed DragoNote invariants in the table spec.
- **With-skill:** average 4.80, 8/8 pass. It used official sources, respected product invariants, and gave one implementable recommendation per task.
- **Cost:** with-skill used ~8.4x more input tokens and ~1.6x longer output, but total wall time was similar because baselines sometimes spent much longer reasoning.
- **Trigger selection:** the final 20-query run selected the skill on 8/10 should-trigger queries and produced 0/10 false triggers on near-miss queries. The 9/10 positive target was not met; the two misses are documented in the iteration-5 summary.

Full table, transcripts, run metadata, and limitations: [iteration-3 summary](evals/results/iteration-3/summary.md) and [iteration-5 summary](evals/results/iteration-5/summary.md).

## What this demo does not prove

- It is not a claim that the skill beats every possible prompt or model.
- Earlier iterations used one model and a non-blind grader; iteration 3 adds blind A/B grading and a trigger-selection diagnostic.
- No result replaces device, browser, screen-reader, or Apple Pencil testing.
- Source coverage is a dated snapshot; verify time-sensitive guidance against the official page.
