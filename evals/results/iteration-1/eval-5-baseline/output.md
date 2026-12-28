## What the standards actually say

| Source | Touch target | Pointer / desktop | Important nuance |
|---|---:|---:|---|
| **Apple HIG** | **44 × 44 pt** minimum on iOS/iPadOS | Smaller targets are acceptable on pointer-first macOS | It is a minimum **hit area**, not necessarily the visible button size. Apple does not require 48. |
| **Material 3** | **48 × 48 dp** minimum | 48 dp remains the touch baseline | The visible button can be smaller—e.g. a 40 dp button or 32 dp chip—if the touch target extends to 48 dp. Material also recommends roughly 8 dp between touch targets. |
| **Fluent 2** | **40 × 40 px** minimum for touch | **32 × 32 px** is the standard control height | A 32 px Fluent control needs a larger touch target when used on touch. |
| **Carbon** | **48 × 48 px** for touch | **32 × 32 px** for mouse | Carbon explicitly separates touch and pointer target sizes. |
| **Atlassian** | **44 × 44 px** for touch | 32 px is the normal desktop control size; 24 px is the compact/AA floor | Compact 24 px controls are a pointer-density choice, not a touch target. |
| **WCAG 2.2 AA** | **24 × 24 CSS px** minimum, with exceptions | Same | **24 px is a compliance floor, not a recommended design target.** WCAG 2.5.5 puts 44 × 44 at AAA. |

### WCAG details

WCAG 2.2 Success Criterion **2.5.8 Target Size (Minimum)** requires **24 × 24 CSS pixels** at Level AA, except when one of these applies:

- **Spacing:** undersized targets are spaced so that 24 px diameter circles centered on them do not intersect another target.
- **Equivalent:** the same function exists on the page with a 24 × 24 target.
- **Inline:** the target is inside a sentence or block of text.
- **User agent control:** the browser/user agent determines the size.
- **Essential:** the presentation is essential.

So **WCAG 2.2 AA does not require 44, 48, or even 32**; it requires 24 with exceptions. **44 × 44 is WCAG 2.5.5 AAA.** The spacing exception means 24 px is genuinely a floor, not a target to design around.

## The rule for your product

### **Separate touch targets from pointer targets**

**1. Touch tier — iPad-first, Android, touch-enabled web**

- **Absolute minimum: 44 × 44 pt/CSS px** on iPadOS/iOS and touch web.
- **Android/Material 3: 48 × 48 dp.**
- For shared cross-platform components, **default to 48 × 48** where practical: it satisfies Material/Carbon and exceeds Apple. If an iPad-specific control needs more density, **44 × 44 pt is the floor—never lower**.
- Prefer **8 pt/px gaps** between adjacent touch targets.
- Primary actions should be **48 × 48 or larger**.

**2. Dense web admin tier — mouse/keyboard-first**

- **Default target: 32 × 32 CSS px.** This matches Fluent, Carbon, and Atlassian desktop density.
- **Absolute WCAG 2.2 AA floor: 24 × 24 CSS px**, and only with adequate spacing or another allowed exception. Do not use 24 px for primary or frequent actions.
- **48 px is not the admin default**; reserve it for prominent CTAs, touch mode, or where the layout can afford it.

**3. Decide by input capability, not screen width**

An iPad browser can be wide; a touchscreen laptop can also be wide. Do not use a width breakpoint alone to choose density. Use coarse-pointer/hover capability detection plus a manual density option:

- If the admin console runs on an iPad or touchscreen device, switch to the **44/48 touch tier**.
- If it is genuinely desktop-only, keep the **32 px pointer tier**.

**4. Size the hit area, not the artwork**

A 32 px icon can remain visually 32 px on touch only if its interactive target is expanded to 44/48 px through padding or a pseudo-element—and expanded targets must **not overlap neighboring targets**. Otherwise, enlarge or reflow the control.

### Short version for the argument

- **24 px:** correct as WCAG 2.2 AA’s legal floor; wrong as an iPad design target.
- **32 px:** correct as a dense pointer/admin default; wrong as a touch target.
- **44 px:** the Apple touch floor and the right minimum for the iPad-first app.
- **48 px:** the Material/Carbon touch target and the safest shared touch default; not necessary for every dense admin row.

**One-line rule:** *Touch is 44 minimum, 48 where Material/Android matters or shared components default; pointer-dense admin is 32 default with 24 as the spaced AA floor. Never use 24 or 32 as a touch target.*
