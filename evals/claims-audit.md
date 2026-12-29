# Claims audit — numeric and normative assertions

**Audit date:** 2026-12-28  
**Scope:** high-risk numeric and normative claims in `references/systems/`, `references/topics/`, `references/profiles/`, and the worked examples. This is a spot audit of the claims most likely to be misquoted or averaged, not a line-by-line reproduction of every source page. Raw page snapshots used for checking live only in `.cache/` (gitignored); links point to official pages that are present in `sources/coverage/`.

**Method:** each claim was compared with the cited page in the current source snapshot or, for DragoNote-only facts, the live repository docs and source. Status meanings:

- **Verified** — the number or rule appears on the cited page with the same scope.
- **Paraphrase** — the reference restates the source's meaning without copying it; scope preserved.
- **House** — a recommendation of this skill or an illustrative profile, not attributed to an official system.
- **Corrected** — the audit found a wording problem and fixed it (recorded below).

## Verified numeric claims

| # | Claim | Where used | Source checked | Status | Scope note |
|---|---|---|---|---|---|
| 1 | HIG button hit region ≥ 44×44 pt; visionOS 60×60 pt | `systems/apple-hig.md`, `topics/controls-input.md`, `profiles/touch-first-tablet.md`, example 10 | [HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons) | Verified | Button hit region; visionOS is larger |
| 2 | iOS/iPadOS default control 44×44 pt, constrained minimum 28×28 pt; macOS 28/20 pt | example 10 | [HIG · Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) | Verified | 28 pt is a minimum, not the default; never use it as the touch goal |
| 3 | About 12 pt padding around bezeled controls, about 24 pt around non-bezeled controls | example 10 | [HIG · Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) | Verified | Spacing between controls |
| 4 | Material touch target 48×48dp; state layer 40dp; pointer target recommendation 44×44dp; 8dp spacing suggestion | `systems/material-3.md`, `topics/controls-input.md`, example 10 | [M3 · Designing](https://m3.material.io/foundations/designing/overview), [M3 · States](https://m3.material.io/foundations/interaction/states) | Verified | Touch vs pointer vs state-layer dimensions are distinct |
| 5 | Material extra-small/small icon buttons keep a 48×48dp target; density must not shrink below 48dp | `systems/material-3.md`, `profiles/dense-web-admin.md` | [M3 · Icon buttons](https://m3.material.io/components/icon-buttons) | Verified | Component-level target rule |
| 6 | Material color system has 26 standard roles; intended pairs target at least 3:1 contrast | `systems/material-3.md` | [M3 · Color roles](https://m3.material.io/styles/color/roles) | Verified | Do not treat as body-text contrast |
| 7 | Material type scale has 30 styles: 15 baseline + 15 emphasized | `systems/material-3.md` | [M3 · Typography](https://m3.material.io/styles/typography) | Verified | — |
| 8 | Material breakpoints: compact <600dp, medium 600–839dp, expanded 840–1199dp, large 1200–1599dp, extra-large ≥1600dp | `systems/material-3.md` | [M3 · Breakpoints](https://m3.material.io/foundations/layout/breakpoints) | Verified | Window width classes |
| 9 | Fluent spacing uses a 4px ramp with intentional 2/6/10 values for icon alignment | `systems/fluent-2.md` | [Fluent · Layout](https://fluent2.microsoft.design/layout/) | Verified | — |
| 10 | Fluent responsive size classes run small through xxx-large; web Body 1 14/20px, Caption 10–12px, Display up to 68px | `systems/fluent-2.md`, `profiles/dense-web-admin.md` | [Fluent · Layout](https://fluent2.microsoft.design/layout/), [Fluent · Typography](https://fluent2.microsoft.design/typography/) | Corrected | Profile previously listed only small–x-large; fixed to small through xxx-large |
| 11 | Fluent minimum touch targets: 44×44 on iOS/web touch, 48×48 on Android | `systems/fluent-2.md`, `topics/controls-input.md`, `profiles/touch-first-tablet.md`, example 10 | [Fluent · Layout](https://fluent2.microsoft.design/layout/) | Verified | Split by platform; no separate pointer minimum in that guidance |
| 12 | Fluent timed toast dismisses after 7 seconds when it has no action | `systems/fluent-2.md` | [Fluent · Toast](https://fluent2.microsoft.design/components/web/react/core/toast/usage) | Verified | Timed dismissal only when no action |
| 13 | Fluent wait ladder: <1s no animation; short indeterminate waits show a labeled spinner; longer determinate waits show progress; skeletons for content | `systems/fluent-2.md`, `topics/overlays-feedback.md`, example 12 | [Fluent · Wait UX](https://fluent2.microsoft.design/wait-ux/) | Verified | AI response indicators appear immediately, but static status text satisfies the sub-second rule |
| 14 | Carbon 2x Grid uses an 8px mini unit; fluid/fixed/hybrid grids combine it | `systems/carbon.md`, `profiles/dense-web-admin.md` | [Carbon · 2x Grid](https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview) | Verified | — |
| 15 | Carbon data tables have five row sizes (extra-small through extra-large); header, toolbar, batch bar, and pagination match row density | `systems/carbon.md`, `profiles/dense-web-admin.md` | [Carbon · Data table](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines) | Verified | Guidelines page states five sizes |
| 16 | Carbon interactive icons need touch targets of 44px or larger; padding may supply the size | `systems/carbon.md`, `topics/controls-input.md`, example 10 | [Carbon · Icons](https://www.carbondesignsystem.com/building-blocks/foundations/icons/guidelines) | Verified | Target applies to interactive icons |
| 17 | Carbon button heights: 24, 32, 40, 48, 64, 80px (plus expressive 48px variant) | example 10 | [Carbon · Button specifications](https://www.carbondesignsystem.com/building-blocks/core/components/button/specifications) | Verified | Dense pointer/keyboard control sizes, not touch guidance |
| 18 | Carbon motion tokens: fast 70/110ms, moderate 150/240ms, slow 400/700ms; micro-interaction checklist 90–120ms; reduced alternatives required | `systems/carbon.md`, `topics/motion.md` | [Carbon · Motion](https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview) | Verified | Static/dynamic duration plus reduced-motion expectation |
| 19 | Carbon contrast: 4.5:1 standard text, 3:1 large text (≥24px regular/light or 19px semibold), 3:1 UI components | `systems/carbon.md` | [Carbon · Color accessibility](https://www.carbondesignsystem.com/building-blocks/foundations/accessibility/color) | Verified | Do not mix with the 24px target-size floor |
| 20 | Atlassian spacing: 8px base unit, scale 0–80px | `systems/atlassian.md` | [Atlassian · Spacing](https://atlassian.design/foundations/spacing) | Verified | Web/app spacing system |
| 21 | Atlassian grid: 320px–1768px+ breakpoints; 2 columns mobile, 6 tablet, 12 desktop; 12/16px gutters, 16/32px margins | `systems/atlassian.md` | [Atlassian · Grid](https://atlassian.design/foundations/grid) | Verified | Breakpoints use viewport width |
| 22 | Atlassian icons inside interactive elements need a pointer target of at least 24×24px unless exempt under WCAG 2.5.8; no touch minimum asserted | `systems/atlassian.md`, example 10 | [Atlassian · Icon](https://atlassian.design/components/icon/usage) | Verified | Pointer rule only; do not invent an ADS touch number |
| 23 | Atlassian inline message is restricted to five lines; avoid longer messages | `systems/atlassian.md` | [Atlassian · Inline message](https://atlassian.design/components/inline-message/usage) | Verified | — |
| 24 | Atlassian content aims for a reading level of ages 12–14 | `systems/atlassian.md` | [Atlassian · Accessibility](https://atlassian.design/foundations/accessibility) | Verified | Reference-only; link, do not copy |
| 25 | Atlassian motion tokens are Early Access and reduced-motion settings turn motion off | `systems/atlassian.md` | [Atlassian · Motion](https://atlassian.design/foundations/motion) | Verified | Verify live availability before relying on tokens |
| 26 | WCAG 2.2 AA target size 24×24 CSS px (2.5.8) with spacing/inline/user-agent/essential exceptions; AAA 44×44 (2.5.5) | `systems/wcag-2.2-aa.md`, examples 07/10 | [WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html), [WCAG 2.5.5](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html) | Verified | AA floor vs AAA enhanced |
| 27 | WCAG contrast 4.5:1 normal text, 3:1 large; reflow at 320 CSS px / 400% zoom; 200% text resize; status messages announced without focus move; text spacing adjustable | `systems/wcag-2.2-aa.md`, `topics/accessibility.md` | [WCAG 2.2](https://www.w3.org/TR/WCAG22/) and Understanding pages | Verified | Working summary, not legal conformance claim |
| 28 | DragoNote: 44×44px minimum, 30-day Trash plus Restore undo, `folionote-layout-shift` pane event, `en`/`es` locales, no `window.alert`/`window.open` | DragoNote profile, examples 07/09/11/12 | DragoNote live `UX_GUIDELINES.md`, `AGENTS.md`, `src/lib/i18n.ts`, app event usage | Verified | Product-local facts; live repo docs win over this snapshot |

## Verified normative claims

| # | Claim | Where used | Source checked | Status |
|---|---|---|---|---|
| 29 | HIG: use modality only for a clear benefit; never stack modal views; popovers are for small transient content and become sheets in compact widths | `systems/apple-hig.md`, `topics/overlays-feedback.md`, examples 02/08 | [HIG · Modality](https://developer.apple.com/design/human-interface-guidelines/modality), [HIG · Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers) | Paraphrase |
| 30 | HIG: alerts are for critical actionable interruptions and are not for common undoable actions; action sheets tie choices to an intentional action | `systems/apple-hig.md`, `topics/content-trust.md`, example 03 | [HIG · Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts), [HIG · Action sheets](https://developer.apple.com/design/human-interface-guidelines/action-sheets) | Paraphrase |
| 31 | HIG: Apple Pencil marks immediately; hover predicts but does not act; controls also work with Pencil; support left/right hand | `systems/apple-hig.md`, `profiles/touch-first-tablet.md` | [HIG · Apple Pencil and Scribble](https://developer.apple.com/design/human-interface-guidelines/apple-pencil-and-scribble) | Paraphrase |
| 32 | HIG: generative AI keeps people in control, identifies AI use, explains limits, asks before irreversible/on-behalf actions, and offers a non-AI fallback when possible | `systems/apple-hig.md`, `topics/ai-interaction.md`, `profiles/touch-first-tablet.md` | [HIG · Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai) | Paraphrase |
| 33 | Fluent Responsible AI: transparent, set expectations, prevent overreliance, keep users in control, collect output feedback | `systems/fluent-2.md`, `topics/ai-interaction.md` | [Fluent · Responsible AI](https://fluent2.microsoft.design/responsible-AI/) | Paraphrase |
| 34 | Carbon for AI marks AI-generated/recommended content and supports transparency/explainability; it is not decoration | `systems/carbon.md`, `topics/ai-interaction.md` | [Carbon for AI](https://www.carbondesignsystem.com/building-blocks/foundations/carbon-for-ai) | Paraphrase |
| 35 | Atlassian Rovo UI: show when AI is acting and for whom, let people adjust autonomy, make work inspectable, clear actor attribution | `systems/atlassian.md`, `topics/ai-interaction.md` | [Atlassian · AI interaction guidelines](https://atlassian.design/rovo-ui/ai-interaction-guidelines) | Paraphrase (reference-only) |

## House heuristics (not official rules)

The following are intentionally labeled **House** or framed as an illustrative example, not attributed to a source system:

- Pane breakpoints such as 600/1024px and the 56px compact row / 48px toolbar heights in examples 07–08 and the illustrative tablet profile.
- Interaction timings such as 150–240ms overlay enter/exit, 10-second minimum undo windows, and 45s/20s/3-minute AI timeout examples in examples 04, 12 and `profiles/dense-web-admin.md`.
- Suggested default avatar/control sizes and custom-token mappings in examples 10–12.
- Any “consider” / “prefer” recommendation that synthesizes multiple systems without a single source page.

## Corrections applied during this audit

1. `references/profiles/dense-web-admin.md` — Fluent responsive breakpoints wording changed from only “small/medium/large/x-large” to “small through xxx-large”, and Material window classes listed as compact/medium/expanded/large/extra-large.
2. No numeric target rule, AI safety claim, or platform convention was found to be fabricated or misattributed in the audited files. The earlier eval finding that baseline (no-skill) answers fabricated Atlassian/Carbon/Fluent target rules remains the main example of the failure mode this audit guards against.

## Re-audit checklist

- [ ] Re-run when any source system changes a target, breakpoint, motion, or contrast page.
- [ ] Check that every official link remains in `sources/coverage/` (`npm run validate` enforces membership).
- [ ] Confirm new numbers are either linked to a source page or labeled **House**.
- [ ] Keep Atlassian as link/cite only; do not copy passages or assets.
- [ ] Update the snapshot date in `SKILL.md`, profile files, and `sources/README.md` when sources are re-reviewed.
