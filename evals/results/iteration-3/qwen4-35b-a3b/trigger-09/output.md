Three problems, three fixes — all well-settled by Apple HIG and WCAG 2.2:

**1. Bump hit areas from 32px to 44×44pt**
The HIG minimum for touch targets is [44×44pt](https://developer.apple.com/design/human-interface-guidelines/buttons) (WCAG 2.2's 24×24 floor is a legal minimum, not a touch goal). You don't have to make the buttons *look* bigger — keep the 32px visual chrome and expand the interactive area with padding or an invisible hit-area overlay. If the toolbar gets too wide at 44px per button, group secondary tools behind a visible overflow trigger rather than shrinking targets.

**2. Remove hover-only tooltips — touch has no hover**
- Give every icon-only button an accessible name (`aria-label`), and consider showing text labels for the most-used tools instead of relying on hints.
- Pencil hover on iPadOS is a *preview* mechanism only — it must never be the route to performing an action, so don't build "hover to reveal, then act" flows on it.
- For discovery on touch, use long-press to show the tooltip/hint, or put labels in an overflow menu. Don't hide essential info behind hover at all.
- Special case: a disabled button whose explanation lives only in a tooltip is unreachable on touch — explain the constraint inline or validate on submit instead.

**3. Add a visible `:focus-visible` ring**
iPads are commonly paired with keyboards and trackpads, so keyboard/pointer focus is a real path. Add a high-contrast focus indicator that appears on keyboard focus (WCAG [2.4.7 Focus Visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)), keep logical tab order (no positive `tabindex`), and make sure the ring isn't clipped or obscured by sticky/overlaying toolbar chrome ([2.4.11 Focus Not Obscured](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)).

**One more while you're in there:** custom buttons on iPad need a **pressed state** — an immediate visual response on touch-down — per the HIG's custom-button guidance. If your 32px buttons currently have no press feedback, that's the same touch-readiness gap as the others.

The tradeoff worth naming: 44pt buttons will make the toolbar take more vertical/horizontal space, which matters on iPad in Stage Manager or split view. The usual resolution is denser *visual* design with larger *invisible* hit areas, plus overflow for rarely-used tools — not smaller targets.
