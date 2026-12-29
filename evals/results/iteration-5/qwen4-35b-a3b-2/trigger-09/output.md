Three things to fix, in priority order — all are blockers or near-blockers for a touch-first iPad surface:

## 1. 32px buttons → 44×44pt hit areas (High)

iPadOS's touch baseline is **44×44 pt** ([HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)). 32px fails it, and WCAG 2.2 AA's 24×24 is a floor, not a touch goal.

- **Fix:** keep the glyph/visual size you want, but make the interactive area ≥44×44 via padding or an invisible hit-area overlay (e.g., Tailwind `min-h-11 min-w-11`). Separate buttons enough to avoid adjacent mis-taps.
- **Verify:** measure each button's bounding box in the running app, including in compact split-view width.

## 2. Hover-only tooltips → touch/keyboard-safe labeling (High)

Touch and keyboard users never trigger `hover`/`title`, so a hover-only tooltip means icon-only buttons have **no accessible name** (VoiceOver says "button", voice control can't target them). [WCAG 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)

- **Fix:** add `aria-label` to every icon-only button ("Pen", "Eraser", "Clear ink", …) and `aria-pressed` for tool toggles. Keep tooltips for pointer users as a supplement — never the only channel.
- If any *tool or action* is itself hidden behind hover (like a `More` button that only appears on hover), that's worse: make such triggers persistent and visible.

## 3. No focus ring → visible `:focus-visible` state (Medium-High)

Required by [WCAG 2.4.7 Focus Visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html). iPad users often have a keyboard or trackpad attached, and HIG expects controls to work across input modes.

- **Fix:** add a high-contrast `focus-visible` ring that works on both light and dark toolbar surfaces; never remove the outline without an equivalent replacement. Also define a pressed state (touch-down feedback) and a persistent selected state for the active tool — icon/background cue, not color alone.
- **Verify:** Tab through the toolbar; focus is always visible and not obscured by shelves/overlays.

**Quick sanity check after the change:** tap every button with a fingertip *and* with the Pencil; Tab/Enter/Escape through the toolbar; VoiceOver announces name + role + selected state for each control.

One caveat: I'm reasoning from your description, not a live render — if you can share the toolbar code or a screenshot, I can point at the exact classes/states to change.
