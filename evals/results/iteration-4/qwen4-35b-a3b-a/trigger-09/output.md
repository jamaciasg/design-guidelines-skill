All three of those fail on touch-first iPad. Here's what to change, in priority order:

## 1. Touch targets: 32px → 44×44pt minimum
Apple's [HIG baseline](https://developer.apple.com/design/human-interface-guidelines/buttons) for iPadOS touch controls is 44×44pt — 32px is below even WCAG 2.2's 24×24 floor's spirit (that floor is a minimum, not a touch goal).

- **Key trick:** you don't have to make the *visual* button 44px. Keep the 32px glyph/pill look but expand the interactive hit area with padding or an invisible overlay (`min-w-11 min-h-11` style). Small adjacent icons also need ~8px separation so fingers/pens don't mis-tap.
- Verify the toolbar still fits at narrow widths (e.g., split view) — overflow goes behind a persistent, visible "more" trigger, never behind hover.

## 2. Hover-only tooltips: touch has no hover
On iPad, hover-only tooltips mean icon-only buttons have *no discoverable purpose at all*. Fix on two fronts:

- **Accessible names:** add `aria-label` to every icon-only button ("Pen", "Eraser", "Clear all ink", …) so VoiceOver users and Voice Control work. `title`/tooltips are not a reliable accessible name and don't fire on touch. [WCAG 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Touch-reachable label:** either keep short visible labels on key buttons, or reveal the tooltip on **long-press** (the iOS-native pattern) in addition to hover. Also show tooltips on **focus** so keyboard/Magic Keyboard users get them.
- Don't use tooltip-only explanations for disabled states — explain inline instead.

## 3. Add a visible focus ring
iPads are commonly paired with Magic Keyboards, and [WCAG 2.4.7](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html) requires visible focus. Add a `:focus-visible` ring with high contrast on both light and dark toolbar surfaces, in logical tab order, and make sure it's never hidden behind sticky toolbars or shelves ([2.4.11 Focus Not Obscured](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)).

## While you're in there (iPad-specific, cheap wins)
- **Pressed/active state** — touch gives no hover feedback, so buttons need an immediate visual response on touch-down.
- **Selected state** for tool toggles — persistent, distinguishable from hover/focus, using icon + background (not color alone).
- **Pen support** — controls should work with Apple Pencil too, not just fingers ([HIG · Apple Pencil and Scribble](https://developer.apple.com/design/human-interface-guidelines/apple-pencil-and-scribble)).

If you share the toolbar's code or component, I can make these changes directly.
