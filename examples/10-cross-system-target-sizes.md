# Example 10 — Target sizes across systems: iPad touch app vs dense pointer admin (hypothetical)

**Teaching example.** Hypothetical two-product scenario; not a claim about a shipping product and not measured in a live render. Shows how to compare target-size rules and resolve them without averaging.

## Input

> We maintain one component/token library for two products: (1) an iPad-first notes app used with fingers, Apple Pencil, and a hardware keyboard, and (2) a dense desktop web admin console used by support staff with a mouse and keyboard all day. Design wants **one shared "minimum target size" token** so everything is consistent. Engineering says WCAG AA only requires 24px, so can we use 24px everywhere? Our icon set is 20px — do we have to redraw every icon at 44px?

## Output

# Target sizes — cross-system comparison and decision

## Short answer
Use **two target rules, not one token**, and keep one icon set. The iPad touch app uses **44×44 CSS px (44 pt) minimum hit area** for every interactive control. The dense pointer-driven web admin uses the **WCAG 2.2 AA floor of 24×24 CSS px** (with the spacing exception if smaller), and in practice 32px/40px button heights for ordinary actions, reserving 24px for tightly packed row controls. **Never use 24px for touch.** **Icon artwork does not need redrawing:** keep 20px glyphs and expand the hit area around them to the applicable minimum.

**Evidence:** System-specific (HIG, M3, Fluent, Carbon, Atlassian) + WCAG 2.2 + Consensus + House recommendation. **Confidence:** high; no visual render or device measurement was performed.

## How the systems compare

| System | Touch / primary target | Compact or pointer target | What the number applies to |
|---|---|---|---|
| **Apple HIG** | iOS/iPadOS default control size **44×44 pt**; HIG Buttons says a button hit region is at least 44×44 pt (60×60 pt visionOS) [HIG · Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility), [HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons) | HIG Accessibility lists **28×28 pt** as the minimum control size for iOS/iPadOS; macOS lists 28×28 pt default / 20×20 pt minimum | Control/hit region in points. 28pt is a constrained floor, not the recommended default. |
| **Material 3** | **48×48dp** touch target for most platforms; state layer 40dp sits inside a 48dp target; extra-small/small icon buttons must still keep a 48×48dp target [M3 · Designing](https://m3.material.io/foundations/designing/overview), [M3 · Icon buttons](https://m3.material.io/components/icon-buttons) | "Consider making pointer targets minimums **44×44dp**"; 8dp spacing between targets is suggested [M3 · Designing](https://m3.material.io/foundations/designing/overview) | Tap/click target including padding beyond the visual icon. |
| **Fluent 2** | **44×44** on iOS and web touch; **48×48** on Android [Fluent · Layout](https://fluent2.microsoft.design/layout) | No separate pointer minimum is stated in the cited layout guidance | Touch target in platform units; split by platform, not one universal number. |
| **Carbon** | Interactive icons need touch targets of **44px or larger**; developers may add CSS padding [Carbon · Icons](https://www.carbondesignsystem.com/building-blocks/foundations/icons/guidelines) | Button sizes: extra-small **24**, small **32**, medium **40**, large **48**, extra-large 64, 2XL 80px; 32/40/48 pair with 32/40/48px fields [Carbon · Button specifications](https://www.carbondesignsystem.com/building-blocks/core/components/button/specifications) | 44px is an icon touch-target rule; 24–48px are dense productivity control heights for pointer/keyboard contexts. |
| **Atlassian** | No touch-specific minimum asserted on the cited icon guidance; use the target platform's touch baseline | Icons inside interactive elements: pointer target minimum **24×24px**, unless exempt from WCAG 2.5.8; using IconButton ensures an adequate target [Atlassian · Icon](https://atlassian.design/components/icon/usage) | Pointer target only. Do not read 24px as a touch recommendation. |
| **WCAG 2.2** | 2.5.8 AA: **24×24 CSS px** or spacing/exceptions; 2.5.5 AAA: **44×44 CSS px** (not required for AA) [WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html), [WCAG 2.5.5](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html) | Same 24×24 CSS px floor applies to pointer and touch as a minimum; exceptions include inline links, user-agent controls, and essential cases | Bounding target in CSS pixels; a conformance floor, not a comfort target. |

## Where they agree — Consensus
- **Touch targets are bigger than pointer targets.** Apple 44, Material 48, Fluent 44/48, Carbon 44 for icon touch targets. No system endorses 24px as a touch goal.
- **The number describes the hit region, not the glyph.** Material explicitly separates a 24dp icon from its 48dp target; Carbon permits CSS padding to reach 44px. [M3 · Designing](https://m3.material.io/foundations/designing/overview), [Carbon · Icons](https://www.carbondesignsystem.com/building-blocks/foundations/icons/guidelines)
- **Spacing is part of the target decision.** Material suggests 8dp spacing; WCAG's spacing exception lets undersized targets pass only when 24px circles centered on each target do not intersect another target. [M3 · Designing](https://m3.material.io/foundations/designing/overview), [WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- **WCAG 24×24 is a floor, not a design goal.** A 24px control can be conformant and still be poor for touch, motor-impaired users, or frequent pointer use.

## Where they disagree — and why
- **44 vs 48:** Apple's platform baseline is 44pt; Material's is 48dp and Fluent uses 44 on iOS/web touch but 48 on Android. This is a platform difference, not a contradiction. Pick the target platform's number.
- **Atlassian 24px vs Carbon 44px icons:** different scopes. Atlassian's 24×24 is a **pointer** minimum tied to WCAG 2.5.8 for icons in interactive elements. Carbon's 44px is a **touch target** for interactive icons. Both can be true in their own context.
- **Carbon's 24px extra-small button vs Apple 28pt minimum:** both are dense/constrained endpoints, not the default for touch-first chrome. Carbon's 32/40px controlled heights belong in pointer-heavy product UI; copying 24–32px controls onto iPad chrome would violate the 44pt baseline.
- **Apple's 28pt minimum:** HIG's recommended default is 44×44 pt; 28×28 pt is the listed minimum control size for constrained cases. It is not a license to shrink primary touch controls below 44.

## Recommendation: two rules, one icon set

### Rule A — iPad-first touch app

- **44×44 CSS px (44 pt) minimum hit area for every interactive control.** This covers toolbar buttons, sidebar row actions, pen-shelf controls, segmented toggles, close buttons, floating undo/redo, and overflow triggers. It matches HIG's default, Carbon's icon touch target, Fluent's iOS/web touch baseline, and DragoNote's documented 44×44px invariant.
- **Do not substitute 28pt or WCAG's 24px for the 44px target.** Reserve a smaller value for a documented, genuinely constrained exception; there is no such exception for normal iPad chrome.
- **48×48 only where Material/Android requires it.** Keep a shared 48dp token for Android surfaces; on iPad use 44px. If one component ships to both, use the larger value on Android, not as an excuse to inflate iPad layouts.
- **Pencil precision does not justify shrinking hit areas.** Fingers still operate the UI, and people tap controls with the Pencil too.
- **Space targets apart.** Keep adjacent hit regions non-overlapping and leave a visible gap; HIG suggests roughly 12pt padding around bezeled controls and about 24pt around the visible edges of controls without a bezel. [HIG · Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)
- **Keep 44px in narrow split panes.** Pane resizing changes layout and spacing, not the minimum hit region.

### Rule B — Dense pointer-driven web admin

- **24×24 CSS px is the hard floor**, or the WCAG spacing exception applies. Never ship a target smaller than 24×24 without documenting why the exception holds. [WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- **Use 32px small and 40px medium buttons for ordinary actions**; use 24px extra-small only for dense table rows, inline icon actions, or compact toolbars where spacing keeps targets isolated. This borrows Carbon's productive control heights, not its visual skin. [Carbon · Button specifications](https://www.carbondesignsystem.com/building-blocks/core/components/button/specifications)
- **24px is the floor, not the default.** Prefer 32/40px where density allows; raise targets where actions are frequent or error-prone.
- **Pointer density never removes the keyboard path.** Every row action is reachable by keyboard with a visible focus indicator; hiding actions behind row hover only is not acceptable. Keyboard users need a stable route (for example a per-row overflow menu or actions that appear on `:focus-within`).
- **If the admin is used on a touch device, switch modes.** A coarse-pointer or tablet viewport uses the 44×44 touch rule; do not serve 24px row icons to fingers.

### Hit area vs artwork (applies to both)

- **Keep the glyph at its intended size** (for example 16–20px). The hit area is an interaction property: use button padding, `min-width`/`min-height`, or a centered flex box around the icon. Prefer padding/min-size over invisible pseudo-elements so the box is measurable and testable.
- **Visual chrome may be smaller than the hit area.** A 36–40px visible button can be acceptable on iPad when its interactive box is at least 44×44 and adjacent hit boxes do not overlap. Do not redraw a 20px icon at 44px.
- **Do not clip focus rings.** The focus indicator should remain visible around the control and not be cut off by overflow containers, sticky toolbars, or pane edges.
- **Hit areas must not bleed into neighbors.** Expanding one target must not make the adjacent target ambiguous or steal its taps.

### Token and component mapping (illustrative)

Name the tokens by **context**, not by one shared number:

```css
/* iPad-first touch app */
:root {
  --target-touch: 44px;      /* minimum hit area for all interactive controls */
  --icon-glyph: 20px;        /* artwork size, unchanged */
  --control-visual-height: 40px; /* visible chrome; hit box still ≥44px */
}

/* Dense pointer web admin */
.admin {
  --target-pointer-floor: 24px; /* WCAG 2.2 AA floor; spacing exception only if needed */
  --control-height-sm: 32px;    /* ordinary compact actions */
  --control-height-md: 40px;    /* default actions */
  --control-height-xs: 24px;    /* only in tight rows/toolbars, isolated by spacing */
}
```

- Components consume `--target-*` for their **hit box** and the icon token for artwork.
- A shared component accepts a `density="touch" | "compact"` prop (or equivalent) that switches tokens; it does not interpolate a single value.
- A test can assert `getBoundingClientRect()` of the interactive element (plus padding) against the active token; prefer layout-based hit boxes over pseudo-elements so this is measurable.

## Do not
- Do not use WCAG's 24×24 AA floor as the touch target for the iPad app.
- Do not average 44 and 24 into a 32/34px "shared minimum" for touch.
- Do not use Apple's 28pt minimum as the default for primary controls; it is a constrained fallback.
- Do not shrink hit areas in compact split panes or when a hardware keyboard is attached.
- Do not redraw 20px icons at 44px or put 44px visual boxes around every glyph.
- Do not invent an Atlassian touch rule; its cited guidance covers **pointer** targets at 24×24px.
- Do not let adjacent hit areas overlap when expanding targets with padding or overlays.
- Do not apply Carbon's 24–32px dense control heights to touch chrome.

## Precedence reasoning
1. **Accessibility floor:** WCAG 2.5.8 sets 24×24 CSS px as the AA minimum with spacing and other exceptions; 2.5.5's 44×44 is AAA, so it is not itself the AA requirement. Operability and motor accessibility still argue for generous targets on touch.
2. **Platform convention:** the iPad app follows iPadOS → HIG's 44×44 pt default (28pt minimum only when constrained). The web admin has no single platform HIG; its baseline is the project's design system plus the WCAG floor, with enterprise density guidance borrowed from Carbon and Atlassian.
3. **Project invariants:** DragoNote already documents 44×44px minimum targets; the admin can define its own compact scale (24/32/40) without touching the iPad rule.
4. **Cross-system consensus:** touch targets are 44+; numbers describe hit regions, not glyphs; spacing matters.
5. **Borrowed patterns:** Material's 48dp applies on Android, not iPad. Carbon's 32/40px button heights and Atlassian's 24px pointer minimum are used as density references for the admin, not pasted onto touch UI.

**Do not average:** there is no 34px or 36px "compromise" token. Pick the baseline that matches the input method and platform.

## Acceptance checks
- [ ] Every interactive element in the iPad app has a hit box of at least 44×44 CSS px, including icon-only buttons, close buttons, toolbar overflow, and split-view pane controls.
- [ ] No primary iPad control uses the 28pt HIG minimum or WCAG's 24px floor.
- [ ] 20px icons sit inside 44×44 hit areas without the glyph being scaled up; adjacent hit areas do not overlap.
- [ ] In the dense admin, every target is at least 24×24 CSS px or documented under the WCAG spacing exception; ordinary actions use 32px or 40px heights.
- [ ] Row actions in the admin are reachable by keyboard with visible focus, not hover-only.
- [ ] Touch/coarse-pointer devices viewing the admin receive 44×44 targets.
- [ ] Focus indicators are visible and not clipped on both surfaces.
- [ ] At 200% text zoom, targets do not shrink and labels do not overlap.

## Why this follows the skill
- **Compared before prescribing:** it lays out the actual numbers per system, including what each number measures, instead of picking one system's value.
- **Used the precedence ladder:** accessibility floor (WCAG) → platform convention (HIG on iPad) → project invariants (DragoNote 44px) → consensus → borrowed patterns (Carbon/Atlassian density for the admin).
- **Refused to average:** it gives two explicit rules and names the tradeoff (admin density vs touch comfort).
- **Specified behavior, not just appearance:** hit area vs artwork, spacing, overlap, keyboard access, focus-ring clipping, and touch fallback are all stated.
- **Labeled evidence and limits:** official sources are linked, synthesis is labeled Consensus/House recommendation, and no measurement claim is invented.

## Sources
- [HIG · Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) · [HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons) · [HIG · Layout](https://developer.apple.com/design/human-interface-guidelines/layout)
- [M3 · Designing](https://m3.material.io/foundations/designing/overview) · [M3 · Icon buttons](https://m3.material.io/components/icon-buttons)
- [Fluent · Layout](https://fluent2.microsoft.design/layout)
- [Carbon · Icons](https://www.carbondesignsystem.com/building-blocks/foundations/icons/guidelines) · [Carbon · Button specifications](https://www.carbondesignsystem.com/building-blocks/core/components/button/specifications)
- [Atlassian · Icon](https://atlassian.design/components/icon/usage)
- [WCAG 2.5.8 Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) · [WCAG 2.5.5 Target Size (Enhanced)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html)
