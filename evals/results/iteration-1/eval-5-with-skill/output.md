# Button and target sizes: what the standards actually say

**Short answer.** The argument mixes four different numbers: **24** is WCAG’s pointer-accessibility floor, **32** is a dense desktop component size, **44** is the Apple/touch baseline, and **48** is Material’s touch target. For your product: **iPad/touch = 44×44 minimum; Android/Material = 48×48; dense web admin = 32×32 compact controls for fine-pointer use, with a 24×24 floor and 44×44 whenever touch is supported.**

## What each source specifies

| Source | Published guidance | What it does and does not mean |
|---|---|---|
| **Apple HIG** | A button needs a **hit region of at least 44×44 pt** (60×60 pt in visionOS). The accessibility table lists **44×44 pt as the iPadOS default** and 28×28 pt as the minimum in constrained cases. [Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons) · [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) | **44×44 pt is the iPad default and button rule.** The 28 pt floor is not a license to ship 32 pt iPad toolbar buttons. |
| **Material 3** | Default touch targets are **at least 48×48 dp/CSS px**; extra-small and small icon buttons must still have a **48×48 target**; density must not shrink interactive targets below 48. Material also says to *consider* **44×44 dp** as a pointer-target minimum. [Target sizes](https://m3.material.io/foundations/designing) · [Icon buttons](https://m3.material.io/components/icon-buttons) · [Density](https://m3.material.io/foundations/layout/grids-spacing) | **48 is Material’s target, not a universal iPad rule.** A 24 dp icon sits inside the 48 dp target; density changes spacing, not the hit area. |
| **Fluent 2** | Touch layouts call for **44×44 on iOS and web touch**, and **48×48 on Android**. Its 4 px spacing ramp contains 32 and 40 px values, but those are spacing tokens. [Layout](https://fluent2.microsoft.design/layout) | Supports **44 on web touch** and **48 on Android**. Fluent does not publish a 32 px target-size rule. |
| **Carbon** | Buttons come in **24 / 32 / 40 / 48 px heights** (extra-small, small, medium, large). Separately, **interactive icon touch targets must be 44 px or larger**, adding padding if needed. [Button size specs](https://www.carbondesignsystem.com/building-blocks/core/components/button/specifications) · [Icons](https://www.carbondesignsystem.com/building-blocks/foundations/icons/guidelines) | **32 is a real dense-desktop button size**, paired with 32 px inputs. It is a visual/productivity size, not Carbon’s touch rule. |
| **Atlassian** | Icon documentation says pointer targets should be **at least 24×24 px**, unless exempt under WCAG Target Size (Minimum) AA; using the icon-button component ensures the target is large enough. Button docs offer a **compact** spacing option for tight spaces but give no larger numeric target. [Icons](https://atlassian.design/components/icon/usage) · [Button](https://atlassian.design/components/button/usage) | Atlassian’s published target statement is the **WCAG floor of 24**, not 44 or 48. Compact buttons are a density choice, not a touch recommendation. |
| **WCAG 2.2 AA** | **2.5.8 Target Size (Minimum):** pointer targets must be at least **24×24 CSS px**, unless the spacing, equivalent, inline, user-agent-control, or essential exception applies. For undersized targets, a 24 px-diameter circle centered on each target must not intersect another target. **2.5.5 Target Size (Enhanced), AAA** is **44×44 CSS px**. [2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) · [2.5.5](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html) | **24 is a conformance floor, not a touch goal.** WCAG applies 2.5.8 to all pointer inputs, not just touch; the Working Group explicitly chose 24 because the criterion also covers mouse, trackpad, and stylus. |

## Consensus and where the argument goes wrong

- **Target size is the hit area, not the glyph or visible pill.** Material’s 24 dp icon in a 48 dp target and Carbon’s 22 px icon in a 48 px touch target are the same principle: visual size and interactive area are separate.
- **24 is not a touch recommendation.** It is the AA floor for pointer inputs. Using it as an iPad button size is a category error.
- **32 is a density convention, not a universal target.** Carbon’s 32 px small button and Atlassian’s compact spacing are desktop, pointer-first choices. They are valid for a dense admin console, not for touch chrome.
- **44 and 48 are platform conventions, not competing absolutes.** Apple and Fluent choose 44 for iPad/web touch; Material and Android choose 48. Neither is “wrong”; each is wrong when imposed on the other platform.

## Rule to adopt — House recommendation

> **Size the hit area, not the glyph.** Use **44×44 pt/CSS px minimum** on iPad/iOS and every touch-capable surface; use **48×48 dp** on Android/Material. The dense web admin console may use **32×32 CSS px** compact controls for fine-pointer and keyboard use, with a **24×24 CSS px floor** and WCAG’s spacing test if anything goes smaller; it must switch to **44×44** whenever touch is supported. **48 is allowed on iPad but optional; 32 and 24 are never iPad hit targets.**

| Context | Hit target | Spacing / floor |
|---|---|---|
| iPad/iOS touch, WKWebView touch | **44×44 pt/CSS px** | ≥8 px gap; visual chrome may be 32–36 px if the hit area is 44 |
| Android / Material | **48×48 dp** | 8 dp spacing; even XS/S icon buttons keep 48 |
| Dense web admin, fine pointer + keyboard | **32×32 CSS px** | ≥4 px gap; **24×24 CSS px** hard design floor |
| Admin on touch or “comfortable” mode | **44×44 CSS px** | ≥8 px gap |
| Anything below 24 anywhere | Only via documented WCAG 2.5.8 spacing exception | Verify the 24 px-circle test; do not make it the default |

**How to enforce it**

1. **Measure the hit box, not the icon.** A 32 px visual button on iPad is acceptable only when its actual tappable wrapper or pseudo-element is at least 44×44 and adjacent hit boxes do not overlap.
2. **Choose density by input mode, not viewport width.** Use `(pointer: coarse)` / `(any-pointer: coarse)` and a user-visible Compact/Comfortable toggle. Do not shrink targets just because the admin window is narrow.
3. **Keep two tiers in the design system:** compact admin controls at 32 px, touch controls at 44 px, with an Android override at 48 px. Do not introduce a single global “button height” token that tries to satisfy all three.
4. **If the admin console adopts Material components, keep Material’s 48 target rule.** Material density does not permit shrinking interactive targets to 32. Carbon/Atlassian/Fluent-style compact desktop systems can support the 32 px tier.
5. **Declare touch support honestly.** An admin console that accepts touch input needs the 44 px tier; otherwise state that it is desktop/pointer-only and test it that way.
