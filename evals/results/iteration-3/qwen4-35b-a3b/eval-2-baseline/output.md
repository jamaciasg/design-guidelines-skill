# Recommendation: a nonmodal side panel (inspector)

For a note-properties inspector that users tweak **repeatedly while the document remains the focus**, use a **nonmodal side panel docked to the trailing edge** — the iPad "inspector" pattern — not a modal sheet, popover, or dialog.

## Why this over the alternatives

| Option | Verdict | Reason |
|---|---|---|
| **Nonmodal side panel / inspector** | ✅ Recommended | Document stays visible and editable while changes apply live; supports the edit → adjust → observe loop with no open/close cost per tweak. |
| Modal sheet | ❌ | Blocks the document; forces a discrete "enter → adjust → exit" cycle. Wrong for continuous, incremental tuning. Reserve sheets for self-contained subtasks (e.g., a full "Manage Tags" editor reached from a *More* button inside the panel). |
| Popover | ❌ | Transient, anchored to a single control, and floats over (obscures) the content. Fine for a single-value quick control (e.g., a font-size popover on a toolbar button), but too small and too fragile for three property groups used repeatedly. On compact widths a popover also degrades to a sheet anyway. |
| Dialog / alert | ❌ | Modally interrupts for a decision or confirmation. Never appropriate for settings adjustment. |

## Compact vs. regular pane behavior

**Regular width (iPad landscape, Split View where your app is primary or full-screen):**
- Nonmodal panel on the **trailing edge**, adjacent to the document — never overlaying it. The window's content splits; the document keeps its full editability.
- **Resizable** via a drag divider, and **collapsible** to a thin edge/toolbar toggle. Remember the open/closed state per document or session.
- Show all three groups at once in labeled, collapsible sections: **Font** (family, size with live preview), **Margins** (steppers/sliders with live preview), **Tags** (chip input with autocomplete from existing tags).
- Changes apply **live to the current selection** — no Apply/Cancel. Provide undo (Edit > Undo / ⌘Z) instead of a Cancel button.
- When nothing is selected, show document-level defaults or an empty state; when selection changes, the panel updates in place.

**Compact width (Slide Over, or narrow Split View):**
- Side-by-side layout isn't viable. Present the same content as a **nonmodal, partially covering sheet** (or bottom sheet) that preserves as much document as possible, with a persistent **Done** toolbar button.
- Keep live application of changes so the user can dismiss and immediately see results; collapsing sections is fine since vertical space is limited.
- Don't auto-open it on every selection change — open it from the toolbar/button explicitly.

## Focus

- **Regular:** the panel must **not steal first responder**. The document keeps keyboard focus; the user clicks/tabs into panel controls when needed. Opening the panel should not trigger the keyboard. Full Keyboard Access / tab order includes panel controls in a sensible sequence.
- **Compact sheet:** focus moves into the sheet while open; on dismissal, **restore focus to the invoking control or the document** at the prior caret position.

## Dismissal

- **Regular:** no scrim, no implicit dismissal on outside taps. Close via toolbar toggle, a collapse chevron, or dragging the divider. State persists across selection changes.
- **Compact:** Done button, swipe-down (if sheet-chrome allows), and **Esc** on a hardware keyboard. Because changes apply live, dismissal never loses work — say so implicitly by making Done the only "exit" affordance.
- In both: the panel toggle in the toolbar is always available and reflects open/closed state.

## Accessibility

- **VoiceOver:** expose the panel as a labeled group/landmark ("Note properties") with section headings (Font, Margins, Tags) so the rotor can jump between them. Label every control with its current value (e.g., "Font size, 14 point"). Sliders must support VoiceOver's incremental adjust actions; steppers need labeled +/− buttons.
- **Live updates without noise:** don't announce every slider tick. Announce only meaningful commits (e.g., tag added/removed) via an `AccessibilityNotification`-style live region, and keep the document's own announcements unaffected.
- **Dynamic Type & layout:** panel sections wrap and scroll; on compact, the sheet must remain usable at the largest accessibility text sizes. Never truncate tag names or control labels.
- **Target sizes:** all interactive elements ≥ 44×44 pt; sliders and chip remove buttons included.
- **Keyboard:** Full Keyboard Access reaches every control with a visible focus ring; Esc closes the compact sheet; offer a shortcut to toggle the panel (e.g., a ⌘-key binding) on regular width.
- **Contrast & motion:** meet WCAG/AA contrast for panel text and control states (selected tag chips must not rely on color alone — include an icon or text); respect Reduce Motion for panel slide/resize animations.

## Implementation note

On iPadOS 17+, SwiftUI's `.inspector(isPresented:)` modifier implements exactly this pattern — a trailing, resizable, collapsible nonmodal panel on regular width that adapts on compact width — so you get the system behavior above largely for free; fall back to a custom split layout or sheet for earlier OS versions.
