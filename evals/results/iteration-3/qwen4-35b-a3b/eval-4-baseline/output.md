## Review: `evals/fixtures/toggle-snippet.tsx` — Quiet mode toggle (iPad)

As written, this snippet is not shippable. The visual control is 28×16 pt, it's a plain `<div>` with no semantics, and it never renders anything visible. Findings below, ordered by severity.

### Blocking issues

1. **Hit target is far below the iPadOS minimum.** The interactive area is 28×16 pt — under a third of the 44×44 pt minimum tap target. On a touch-first device without a pointer, this will cause mis-taps. Keep the visual switch small if you like, but expand the interactive area (padding, or an invisible hit-area wrapper) to ≥44×44 pt.

2. **It's a `<div onClick>` — no accessibility or input support.**
   - Not focusable: unreachable via Tab/external keyboard.
   - VoiceOver will announce it as an unlabeled generic element; no state is exposed.
   - Switch Control users get nothing to operate.
   
   Use `<button role="switch" aria-checked={on}>` with a keyboard-operable handler, and add a visible `:focus-visible` style. (If DragoNote on iPad is actually native rather than web-rendered, the correct control is `UISwitch`/SwiftUI `Toggle` — don't hand-roll it at all.)

3. **No label anywhere.** Nothing on screen says "Quiet mode." A settings toggle should follow the standard iOS/Settings row pattern: title (and ideally a one-line description of what Quiet mode does) on the leading side, the switch trailing, with the whole row tappable. At minimum, give the control an accessible name (`aria-label` or a real `<label>` association).

4. **The control renders nothing.** Track and knob have no fill, border, or corner radius, so the user sees two invisible boxes. Style the track (rounded pill, distinct off/on colors meeting contrast requirements) and the knob (white with a subtle shadow). Also confirm the off/on colors are distinguishable without relying on color alone — position + an active-state fill is fine, but check contrast against both light and dark backgrounds.

### Should fix before ship

5. **No motion feedback.** The knob snaps between positions. Add a ~200–300 ms ease transition. Animate `transform: translateX()` rather than `margin-left` — the current approach triggers layout on every toggle. Honor `prefers-reduced-motion`.

6. **Geometry details.** The 16×16 knob exactly fills the 16 pt track height, so there's no visual breathing room; inset the knob slightly (or round the track fully and let the knob ride flush, consistently) and add the knob shadow so it reads as raised.

7. **State is ephemeral.** `useState(false)` means the setting resets on every mount/reload. Initialize from persisted settings, write through on change, and consider optimistic-UI handling if persistence can fail. A "Quiet mode" that silently doesn't stick is worse than no toggle.

8. **Won't compile as-is.** `useState` is used but never imported.

9. **Inline styles everywhere.** Move colors, radii, and spacing to design tokens so the control adapts to dark mode and any Dynamic Type/text-scaling behavior your platform applies.

### Bottom line

The interaction model (tap to toggle) is right, but the implementation is a non-functional placeholder: fix the tap target, make it a real labeled switch control, give it visible styling and motion, and persist the state. Only then is it ready for iPad.
