The SKILL.md routes a code/UX review of an iPad touch control to the controls-input topic, the Apple HIG digest, and the DragoNote profile. Loading those now.

The review template and the accessibility topic are the remaining references this routes to. Let me check both.

# `evals/fixtures/toggle-snippet.tsx` — design review

## Verdict
This cannot ship as-is. It's an unlabeled, unreachable `<div>` with a 28×16 px hit area and no visible control rendering — it fails the keyboard/screen-reader floor and the iPad touch baseline before any styling concerns.
**Scope:** static code review of the fixture only.
**Not verified:** real VoiceOver announcements, real-device touch comfort, rendered contrast (no visual render was inspected).

## Findings

### Blocker

- **No semantic role, accessible name, or keyboard access** — `toggle-snippet.tsx:5`
  - **Evidence:** a bare `<div onClick>`; no `role`, no label, no focusability, no Enter/Space handling. "Quiet mode" appears nowhere in the code.
  - **Why it matters:** screen readers cannot announce name/role/state, and keyboard users cannot reach or activate it. WCAG 2.1.1 (Keyboard) and 4.1.2 (Name, Role, Value) are the accessibility floor; the skill's rule is native semantics over ARIA patching ([accessibility.md](references/topics/accessibility.md), [HIG · Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)).
  - **Fix:** render a native control — `<button type="button" role="switch" aria-checked={on}>` with a "Quiet mode" label (visible or via `aria-labelledby`), activatable with Enter/Space. The `role="switch"` + `aria-checked` pair also makes on/off state announced automatically.
  - **Verify:** VoiceOver reads "Quiet mode, switch, on/off"; Tab reaches it; Space toggles it.

### High

- **Hit area is 28×16 px** — `toggle-snippet.tsx:5`
  - **Evidence:** `width: 28, height: 16` on the clickable element.
  - **Why it matters:** iPadOS touch controls require ≥44×44 pt ([HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)), and DragoNote's hard invariant is a 44×44 px minimum for every interactive control (`references/profiles/dragonote.md`). WCAG 2.2 AA's 24×24 is a floor, not a touch goal.
  - **Fix:** keep the switch chrome visually small but expand the interactive area to ≥44×44 with padding or a hit-area overlay around the button.
  - **Verify:** measure the rendered tap region on device; it should feel comfortable with a finger or pen.

- **The control is effectively invisible and state is position-only** — `toggle-snippet.tsx:5-6`
  - **Evidence:** the track `<div>` and knob `<span>` have no background, border, or fill; the only on/off cue is a 12 px `marginLeft` shift.
  - **Why it matters:** nothing renders as a tappable switch, and the state change has no color/contrast semantics. UI component and state boundaries need 3:1 contrast, and state must not rely on a single cue ([accessibility.md](references/topics/accessibility.md); controls-input.md: "Selected … has text/icon cue in addition to color").
  - **Fix:** style track and knob with DragoNote's existing Tailwind tokens (off/on track colors, knob fill), and pair the position change with a color and/or text cue so state survives color-blindness and low-vision settings.
  - **Verify:** inspect a real render; check contrast ≥3:1 for the state boundary and the knob against the track.

- **No pressed or focus-visible states** — `toggle-snippet.tsx:5`
  - **Evidence:** no active/pressed styling and no focus indicator (the element can't even receive focus).
  - **Why it matters:** HIG requires custom buttons to always have a press state, and WCAG 2.4.7 requires a visible, high-contrast focus indicator; DragoNote forbids hover-only or invisible affordances (`controls-input.md` states table).
  - **Fix:** add an immediate pressed style on pointer-down and a high-contrast `:focus-visible` ring that works on both light and dark surfaces in WKWebView.
  - **Verify:** press feedback appears on touch-down; Tab shows a visible ring.

### Medium

- **No localizable label string** — whole file
  - **Evidence:** the setting is unnamed; there is no string resource at all.
  - **Why it matters:** DragoNote requires new copy to be localizable in `en`/`es` via `src/lib/i18n.ts` (no concatenation, room for expansion), and copy should name the outcome (`references/profiles/dragonote.md`).
  - **Fix:** add a "Quiet mode" string (plus any helper text explaining what Quiet mode does) to the i18n resources and reference it from the control's label.
  - **Verify:** Spanish locale renders the label without clipping at 200% text size.

- **Raw inline px styles instead of project tokens** — `toggle-snippet.tsx:5-6`
  - **Evidence:** `style={{ width: 28, height: 16 }}` and friends.
  - **Why it matters:** DragoNote styling invariants call for Tailwind utilities and existing tokens, avoiding raw values where tokens/components cover the need.
  - **Fix:** replace inline styles with Tailwind classes and existing spacing/color tokens; reuse an existing DragoNote toggle/switch component if one exists rather than building a new primitive.
  - **Verify:** diff uses only established tokens; no new UI library introduced.

- **State is component-local and never persisted or announced beyond the toggle** — `toggle-snippet.tsx:3`
  - **Evidence:** `useState(false)` with no store connection, no persistence, no status feedback.
  - **Why it matters:** a settings toggle that vanishes on remount is a truthfulness failure; DragoNote's invariants require honest save/state reporting and prefer existing stores (`workspaceStore`) over ad-hoc state. Status changes should be announced without stealing focus (WCAG 4.1.3).
  - **Fix:** wire the value to the workspace/settings store so it persists across pane changes and reloads; the `role="switch"` announcement covers the state change — do not add a focus-stealing toast.
  - **Verify:** toggle, reload/switch panes, and confirm the setting survives.

### Low / polish

- **Missing `import { useState } from 'react'`** — the fixture won't compile as written (`toggle-snippet.tsx:3`).
- **If a knob transition is added later,** it must respect `prefers-reduced-motion` and motion must never be the only carrier of the state change (HIG · Motion).

## What works
- Clean functional state update (`setOn((v) => !v)`) — no stale-closure risk.
- Single-tap toggle is the right interaction shape for a reversible setting; no confirmation needed.
- Small visual footprint leaves room to expand the hit area without crowding the toolbar.

## Recommended next pass
1. Replace the `<div>` with a native labeled `role="switch"` button (fixes Blocker + focus/announcement in one move).
2. Expand the tap region to ≥44×44 pt while keeping the switch visually compact.
3. Style track/knob with existing DragoNote tokens, add on/off color + text cue, pressed and focus-visible states, and persist through the settings store with an i18n label.

## Manual / device checks
- [ ] VoiceOver reads "Quiet mode, switch, on/off" and toggles with the rotor/action; focus returns correctly.
- [ ] Keyboard-only: Tab reaches the control, Space/Enter toggles, focus ring visible on light and dark surfaces.
- [ ] Real iPad: 44 pt target comfortable with finger and Pencil; pencil-only mode still routes pen to ink if the toggle sits near the canvas.
- [ ] Reduced Motion and Dynamic Type/large text: no clipping, no unwanted animation.
- [ ] Setting persists across pane changes, orientation changes, and app reload.
