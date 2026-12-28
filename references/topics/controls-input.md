# Controls, input, and focus

Controls are promises: a control's look tells people what it does, its states tell them what is happening, and its hit area decides whether they can act at all.

## Buttons and action hierarchy

### What the systems agree on

- **One clear primary action per view or group.** Apple advises keeping prominent buttons to one or two per view and using style rather than size to distinguish the preferred choice; Carbon and Atlassian both recommend one primary action per page/area. [HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons), [Carbon · Button](https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines), [Atlassian · Button](https://atlassian.design/components/button/usage)
- **Labels name the outcome.** Use verb-led, specific labels ("Add page", "Delete 3 notes"), not "OK"/"Done" where the consequence matters. [HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons), [Carbon · Dialogs pattern](https://www.carbondesignsystem.com/building-blocks/core/patterns/dialogs)
- **Buttons act; links navigate.** Carbon states buttons should not be navigational elements; Fluent distinguishes buttons, tabs, and links similarly. [Carbon · Button](https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines), [Fluent · Tablist](https://fluent2.microsoft.design/components/web/react/core/tablist/usage)
- **Roles must be visible in style, not only semantics.** Destructive actions use danger styling and clear wording; disabled/selected states must be distinguishable. [HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons), [M3 · Buttons](https://m3.material.io/components/buttons)
- **Buttons in a set should share a visual weight unless one is intentionally primary.** Mixing sizes to signal importance creates noisy hierarchies. [HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)

### Button review questions

- Is there exactly one primary action in this surface (or a deliberate, documented exception)?
- Does the label say what will happen to what?
- Is a destructive action using danger color/text and, when irreversible, a confirmation?
- Is the icon-only button familiar, labeled for assistive tech, and at least touch-baseline sized?
- Does every custom button have hover, focus-visible, pressed, and disabled states?

## Hit areas and target sizes

| Context | Recommended minimum | Source |
|---|---|---|
| iPadOS/iOS touch controls | 44×44 pt (60×60 pt in visionOS) | [HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons) |
| Material small/extra-small icon buttons | 48×48dp; state layer 40dp | [M3 · Icon buttons](https://m3.material.io/components/icon-buttons), [M3 · States](https://m3.material.io/foundations/interaction/states) |
| Fluent touch layouts | 44×44 on iOS/web touch; 48×48 on Android | [Fluent · Layout](https://fluent2.microsoft.design/layout/) |
| Carbon interactive icons | 44×44px or larger | [Carbon · Icons](https://www.carbondesignsystem.com/building-blocks/foundations/icons/guidelines) |
| WCAG 2.2 AA floor | 24×24 CSS px (spacing exceptions apply) | [WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) |

**Key distinction:** visual size can be smaller than hit size. Keep the glyph/button chrome at its intended visual size and expand the interactive area with padding or a hit-area overlay. Do not use WCAG's 24×24 floor as a touch target goal. See `accessibility.md` for the full target discussion.

## States

Define states explicitly. Material's state model is a useful checklist: enabled, disabled, hover, focused, pressed, dragged, selected. [M3 · States](https://m3.material.io/foundations/interaction/states)

| State | What must be true |
|---|---|
| Default | Control looks interactive and has an accessible name |
| Hover | Visible feedback; never the only route to an action; does not cause layout shift |
| Focus-visible | High-contrast indicator, keyboard-only in pointer environments where supported, never removed without an equivalent |
| Pressed/active | Immediate visual response on pointer/touch down; cancels cleanly |
| Selected | Persistent state distinct from hover/focus; has text/icon cue in addition to color |
| Disabled | Semantically disabled, not just dimmed; explain why when the user needs to know how to enable it |
| Busy/loading | Prevents duplicate activation, retains size/layout, announces progress |
| Error | Identifies the specific problem and recovery action |

Do not replace a disabled primary action with a tooltip-only explanation on touch. Prefer explaining what is missing inline or validating on submission.

## Touch, pen, and direct manipulation

### Apple Pencil and stylus

Apple's HIG treats Apple Pencil as both a precise marking tool and a UI input method:

- **Marks begin immediately.** Do not require a mode tap before the first mark; people expect the pen to act like a marking instrument. [HIG · Apple Pencil and Scribble](https://developer.apple.com/design/human-interface-guidelines/apple-pencil-and-scribble)
- **Respond to tilt, pressure, azimuth, and barrel roll** for stroke properties, but keep the mapping simple and continuous (for example, pressure affecting size or opacity). [HIG · Apple Pencil and Scribble](https://developer.apple.com/design/human-interface-guidelines/apple-pencil-and-scribble)
- **Hover predicts, never commits.** Use hover to preview what the current tool will make; do not make hover itself trigger actions, especially destructive ones. [HIG · Apple Pencil and Scribble](https://developer.apple.com/design/human-interface-guidelines/apple-pencil-and-scribble)
- **Make controls work with the pen too.** If the pen marks but cannot operate controls, people may think the app is broken. [HIG · Apple Pencil and Scribble](https://developer.apple.com/design/human-interface-guidelines/apple-pencil-and-scribble)
- **Design for either hand.** Keep controls out of palm occlusion zones or let people reposition them. [HIG · Apple Pencil and Scribble](https://developer.apple.com/design/human-interface-guidelines/apple-pencil-and-scribble)
- **Isolate stylus input from touch.** DragoNote's `pencilOnly` mode routes pen input to ink and fingers to navigation; hover must never commit ink. See `references/profiles/dragonote.md`.

### Gestures and dragging

- Provide visible alternatives for important actions; gestures are shortcuts, not the only route. Custom gestures must be discoverable, straightforward, distinct, and never required for an important action. [HIG · Gestures](https://developer.apple.com/design/human-interface-guidelines/gestures)
- Do not conflict with system gestures (edge swipes, home indicator, system overlays). [HIG · Gestures](https://developer.apple.com/design/human-interface-guidelines/gestures)
- WCAG 2.2 AA requires a single-pointer alternative for functionality using multipoint/path gestures (2.5.1), and for dragging movements (2.5.7) unless essential. Provide a menu action, tap-to-move, or numeric/explicit controls. [WCAG 2.5.1](https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html), [WCAG 2.5.7](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html)
- Pointer actions should activate on release and permit cancellation while dragging; see WCAG 2.5.2. [WCAG 2.5.2](https://www.w3.org/WAI/WCAG22/Understanding/pointer-cancellation.html)

### Toolbars and tool shelves

- Group tools by function and frequency. Keep a stable spatial order for primary tools so muscle memory can develop.
- Separate the tool *selection* state from the tool *options* panel. Selecting a pen may open tip/color options, but options must remain reachable and dismissible.
- Use a clearly visible overflow trigger for secondary tools rather than hiding them behind hover or long-press only.
- On touch-first surfaces, size tool buttons for fingers/pens (44×44px+ in DragoNote), keep labels/tooltips available, and ensure the toolbar itself never covers the content being edited.
- Toolbars should work with keyboard focus and shortcuts too; expose shortcut hints in tooltips/menus where useful.

## Keyboard and focus

- Every pointer interaction has a keyboard equivalent unless the task is inherently pointer-dependent (drawing a stroke). Provide non-drawing ways to access the same settings and actions.
- Use logical DOM/tab order; do not use positive `tabindex`. Focus should follow a predictable reading order. [Fluent · Accessibility](https://fluent2.microsoft.design/accessibility/)
- Make focus visible and high-contrast. Ensure focused controls are not hidden behind sticky toolbars or overlays. [WCAG 2.4.7](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html), [WCAG 2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)
- When a dialog/sheet/popover opens, move focus into it; trap focus only in modal surfaces; restore focus to the invoking control on close. [Atlassian · Modal dialog](https://atlassian.design/components/modal-dialog/usage), [Fluent · Accessibility](https://fluent2.microsoft.design/accessibility/)
- Escape closes dismissible overlays; Enter/Space activate buttons; arrow keys work within composite widgets such as menus, tabs, and listboxes where expected.
- Do not steal focus for status updates; use live regions/status messages for non-critical announcements. [WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)

## Input review checklist

- [ ] One primary action per surface; labels name the action.
- [ ] Targets meet the touch baseline; icon-only controls have accessible names.
- [ ] Every control has default, focus-visible, pressed, selected/disabled, and busy states as applicable.
- [ ] Hover is never required to discover or perform an action.
- [ ] Pen/touch isolation and handedness are defined for canvas/creation surfaces.
- [ ] Gestures and dragging have visible alternatives where required.
- [ ] Focus order is logical, focus is visible, and modal focus is managed and restored.
- [ ] Keyboard shortcuts do not conflict with system or assistive technology shortcuts.
