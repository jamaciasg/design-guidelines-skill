The routing table directs me to `controls-input.md` (already read), the system digests, `accessibility.md`, and the comparison template. Let me grep the target size details across the digests and load the relevant files.

The topic guide and accessibility digest have the core table. Now let me pull the system digests, the WCAG digest, the two illustrative profiles that match this scenario, and the comparison template.

All six systems are covered. Now the two illustrative profiles that match this exact scenario (iPad-first touch + dense web admin) and the comparison template:

One gap to verify: the Atlassian digest doesn't mention target sizes explicitly, and the user asked specifically about it. Let me check the source coverage and examples for any Atlassian target-size claim before I answer.

This exact scenario has a dedicated worked example (`examples/10-cross-system-target-sizes.md`). Let me read it fully:

# Button / target sizes — what the six sources actually say, and the rule for your app

## Short answer

Nobody is wrong, but everyone is quoting a different context. **24px is WCAG's AA conformance floor (pointer), 32px is a density convention (Carbon/small buttons), and 48px is Material/Android's touch baseline.** For your product, use **two target rules, not one shared token**: 44×44 hit area on the iPad-first touch surface, and 24–40px pointer targets on the dense web admin. Never average them, and never use 24px for touch.

## What each system actually says

| System | Touch / primary target | Compact / pointer target | What the number measures |
|---|---|---|---|
| **Apple HIG** | **44×44 pt** button hit region (60×60 pt visionOS) ([HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)) | 28×28 pt listed minimum control size for constrained cases ([HIG · Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)) | Hit region in points; 28pt is a constrained floor, not the recommended default |
| **Material 3** | **48×48dp** touch target; 40dp state layer sits inside it; small/extra-small icon buttons still keep 48×48dp ([M3 · Icon buttons](https://m3.material.io/components/icon-buttons), [M3 · States](https://m3.material.io/foundations/interaction/states)) | Pointer targets "consider… minimum 44×44dp", ~8dp spacing suggested ([M3 · Designing](https://m3.material.io/foundations/designing/overview)) | Tap/click target including padding beyond the visual icon |
| **Fluent 2** | **44×44** on iOS/web touch; **48×48** on Android ([Fluent · Layout](https://fluent2.microsoft.design/layout/)) | No separate pointer minimum in the cited guidance | Touch target, split by platform — not one universal number |
| **Carbon** | Interactive icons need touch targets **44px or larger**; CSS padding allowed to reach it ([Carbon · Icons](https://www.carbondesignsystem.com/building-blocks/foundations/icons/guidelines)) | Button heights XS **24**, S **32**, M **40**, L **48** — pointer/keyboard productivity controls ([Carbon · Button specifications](https://www.carbondesignsystem.com/building-blocks/core/components/button/specifications)) | 44px is an icon touch rule; 24–48px are dense control heights |
| **Atlassian** | **No touch-specific numeric rule** in its guidance — touch ergonomics follow the target platform ([Atlassian · Icon](https://atlassian.design/components/icon/usage)) | Icons in interactive elements: pointer target minimum **24×24px** unless exempt under WCAG 2.5.8; `IconButton` ensures adequacy | Pointer target only; do not read 24px as a touch recommendation |
| **WCAG 2.2 AA** | **2.5.8 (AA): 24×24 CSS px** or the spacing exception; exceptions for inline links, user-agent controls, essential cases ([WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)) | **2.5.5 (AAA): 44×44 CSS px** — not required for AA ([WCAG 2.5.5](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html)) | Bounding target in CSS px; a conformance floor, not a comfort goal |

## Where they agree — Consensus

- **Touch targets are bigger than pointer targets:** Apple 44, Material 48, Fluent 44/48, Carbon 44 for icon touch targets. No system endorses 24px as a touch goal.
- **The number describes the hit region, not the glyph.** Material separates a small icon from its 48dp target; Carbon explicitly permits padding to reach 44px. Your 20px icon artwork does not get redrawn at 44px.
- **Spacing is part of the decision:** Material suggests ~8dp between targets; WCAG's spacing exception only passes undersized targets when circles centered on them don't intersect a neighbor.
- **WCAG's 24×24 is a floor, not a design goal** — a conformant 24px control can still be poor for touch and motor-impaired users.

## Where they disagree — and why

- **44 vs 48** is a *platform* difference, not a contradiction: Apple's baseline is 44pt, Material's is 48dp, Fluent uses 44 on iOS/web and 48 on Android. Pick the target platform's number; don't average.
- **Atlassian's 24px vs Carbon's 44px icons** have different scopes: Atlassian's is a *pointer* minimum tied to WCAG 2.5.8; Carbon's is a *touch* target for interactive icons. Both are true in their own context.
- **Carbon's 24px XS button vs Apple's 28pt minimum** are both constrained/dense endpoints, not defaults for touch-first chrome.

## The rule for your product

**Two rules, one icon set — name tokens by context, not one shared "minimum target" value (House recommendation, grounded in the precedence ladder: WCAG floor → platform convention → project invariants → consensus):**

### Rule A — iPad-first touch surface
- **44×44 CSS px (44 pt) minimum hit area for every interactive control**: toolbar buttons, row actions, close buttons, segmented toggles, floating undo/redo, overflow triggers. This matches HIG's documented default, Carbon's icon touch rule, and Fluent's iOS/web touch baseline.
- Do **not** substitute HIG's 28pt constrained minimum or WCAG's 24px for the 44px target. There is no normal iPad exception.
- **48×48 only on Material/Android surfaces** (shared 48dp token there; on iPad keep 44px rather than inflating layouts).
- Pencil precision does not justify shrinking hit areas — fingers still operate the UI, and people tap controls with the Pencil.
- Keep 44px in narrow split panes; pane resizing changes layout, not the minimum hit region.
- Adjacent hit regions must not overlap; leave a visible gap (HIG suggests ~12pt padding around bezeled controls, ~24pt around bezel-less ones).

### Rule B — Dense web admin (pointer-driven)
- **24×24 CSS px is the hard floor** (WCAG 2.5.8, or a documented spacing exception). This is where the designer citing WCAG is right — for *this* surface only.
- **Default to 32px small / 40px medium control heights** for ordinary actions (Carbon's productive scale, borrowed as behavior, not skin). Reserve 24px for tightly packed table rows, inline icon actions, and compact toolbars where spacing keeps targets isolated. This is where the 32px designer is right — again, for this surface only.
- 24px is the floor, not the default; raise targets where actions are frequent or error-prone.
- **Pointer density never removes the keyboard path:** every row action reachable by keyboard with visible focus; hover-only row actions are not acceptable.
- **Coarse-pointer devices switch modes:** `@media (pointer: coarse)`, touch laptops, and mobile drawers get the 44×44 touch rule. Touch comfort outranks density locally.

### Hit area vs artwork (both surfaces)
- Keep glyphs at their intended size (16–20px); expand the interactive box with padding or `min-width`/`min-height`. Prefer measurable padding over invisible pseudo-elements.
- Visual chrome may be smaller than the hit area — a 36–40px visible button on iPad is fine if its interactive box is ≥44×44.
- Don't clip focus rings; expanding one target must not steal its neighbor's taps.

```css
/* iPad-first touch */
--target-touch: 44px;            /* hit area for all interactive controls */
--icon-glyph: 20px;              /* artwork, unchanged */
--control-visual-height: 40px;   /* visible chrome; hit box still ≥44px */

/* Dense web admin */
--target-pointer-floor: 24px;    /* WCAG 2.2 AA floor */
--control-height-sm: 32px;       /* ordinary compact actions */
--control-height-md: 40px;       /* default actions */
--control-height-xs: 24px;       /* tight rows/toolbars only, spacing-isolated */
```

A shared component takes a `density="touch" | "compact"` prop that switches tokens; it does not interpolate one value.

## What this settles for the three designers

- **WCAG-24px designer:** correct floor, wrong surface. 24×24 is the AA minimum for pointer targets; it is not a touch goal anywhere.
- **32px designer:** correct for the dense admin (Carbon's small button height, Atlassian-style compact density), wrong for iPad chrome.
- **48px designer:** correct for Material/Android (and Fluent on Android); on iPad the documented baseline is 44pt — 48 isn't wrong there, but it's not required and shouldn't inflate the layout.

**Do not:** average 44 and 24 into a 32/34px "shared minimum"; use Apple's 28pt or WCAG's 24px as touch defaults; redraw 20px icons at 44px; invent an Atlassian touch rule (its cited guidance covers pointer targets only); or apply Carbon's 24–32px dense heights to touch chrome.

## Sources

- [HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons) · [HIG · Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)
- [M3 · Icon buttons](https://m3.material.io/components/icon-buttons) · [M3 · States](https://m3.material.io/foundations/interaction/states) · [M3 · Designing](https://m3.material.io/foundations/designing/overview)
- [Fluent · Layout](https://fluent2.microsoft.design/layout/)
- [Carbon · Icons](https://www.carbondesignsystem.com/building-blocks/foundations/icons/guidelines) · [Carbon · Button specifications](https://www.carbondesignsystem.com/building-blocks/core/components/button/specifications)
- [Atlassian · Icon](https://atlassian.design/components/icon/usage)
- [WCAG 2.5.8 Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) · [WCAG 2.5.5 Target Size (Enhanced)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html)

*System-specific claims are labeled by source above; "Consensus" and "House recommendation" labels mark synthesized or opinionated guidance. Source snapshot reviewed 2026-12-28; no live device measurement was performed.*
