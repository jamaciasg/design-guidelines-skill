# Example 11 — Focus, keyboard, and split-view interaction spec (hypothetical)

**Teaching example.** Hypothetical iPad-first notes app with a split view and drawing tools; the markup is illustrative, not a claim about existing code. Shows a keyboard/focus spec with an acceptance checklist and a small accessible sketch.

## Input

> Our iPad-first notes app has a split view (note editor + reference/PDF pane), drawing toolbar, pen shelf, popovers, and sheets. We added hardware-keyboard support and got these bugs: Tab walks through every tool button and then every control in both panes; closing the Insert Link sheet drops focus at the top of the page; the colour popover ignores Escape; VoiceOver doesn't say which pane is active; single-key tool shortcuts fire while typing in the editor. Write the focus and keyboard behavior spec we can implement and test.

## Output

# Focus and keyboard behavior — implementation spec

## Short answer
Treat each pane as its own focus scope, each toolbar as **one Tab stop** with roving `tabindex`, and each overlay as a temporary owner of focus that returns focus on close. Keep DOM order equal to visual/reading order. Make Escape close only the topmost dismissible layer and never discard work. Scope single-key shortcuts away from text entry and IME composition, and leave pointer/touch interactions working independently of the keyboard. Every requirement below is observable in a keyboard-only and VoiceOver test.

**Evidence:** WCAG 2.2 AA + HIG (iPadOS focus, split views, popovers/sheets) + Fluent/Atlassian focus management + project invariants (pane-scoped floating UI, 44px targets). **Confidence:** high on behavior; no live screen-reader or device test was run.

## Precedence reasoning
- **Accessibility first:** WCAG 2.1.1 keyboard, 2.1.2 no keyboard trap, 2.4.3 focus order, 2.4.7 visible focus, 2.4.11 focus not obscured, 4.1.2 name/role/value, and 4.1.3 status messages set the non-negotiable floor.
- **Platform:** iPadOS HIG expects focus rings/highlights for keyboard use, split-view panes that remain logical at narrow widths, popovers limited to small transient content in wide views, and sheets for scoped tasks. HIG's standard shortcuts reserve Control-Tab for moving to the next group of controls, which maps well to pane switching.
- **Project invariants:** floating toolbars/popovers stay within their pane; hardware shortcuts always have a visible UI route; controls keep 44×44px targets; no browser dialogs.
- **Consensus:** Fluent says focus must not be lost after closing temporary UI; Atlassian requires an accessible dialog title and defined focus order/dismissal. [Fluent · Accessibility](https://fluent2.microsoft.design/accessibility), [Atlassian · Modal dialog](https://atlassian.design/components/modal-dialog/usage)

## Focus model

### 1. Pane order and pane switching
- **Visual order = DOM order.** Layout: sidebar → editor pane → reference pane. Tab inside the editor pane never jumps into the reference pane; panes are independent sequences. Each pane is a labelled region (`<section aria-labelledby>` or `role="region"`) named "Editor pane" / "Reference pane".
- **Pane containers are programmatic focus targets only** (`tabindex="-1"`); they are not Tab stops. Each pane has a visible active-pane cue (border/heading emphasis) plus its region label, not colour alone.
- **Pane switch shortcut:** `Control-Tab` / `Control-Shift-Tab` moves to the next/previous pane group, matching HIG's standard shortcut for the next group of controls. Also provide a visible pane-switcher control; the shortcut is never the only route.
- **Where focus lands on pane switch:** the pane's last focused control if it still exists; otherwise the active tool button in that pane's toolbar; otherwise the pane container. Announce the pane name via `role="status"` only if the region label is not otherwise announced; do not trap focus.
- **Pane hides/closes:** if focus was inside it, move focus to the control that hid it (for example the pane toggle), otherwise to the primary pane's active tool. Never leave focus on `<body>`.
- **Split divider:** make it keyboard-operable as a focusable `role="separator"` with `aria-orientation="vertical"` and `aria-valuenow`/`min`/`max` (Arrow keys resize), or provide an equivalent menu/preset control. A pointer-only drag with no alternative fails WCAG 2.5.7. Dragging never steals focus; pane bounds still update.
- **Layout changes don't reset focus.** Sidebar toggles, divider drags, rotation, and keyboard appearance recompute pane geometry but do not move focus unless the pane containing focus disappears.

### 2. Toolbars and roving tabindex
- Use `role="toolbar"` with an accessible name and `aria-orientation="horizontal"`. **Exactly one enabled tool button has `tabindex="0"`** (the active tool, or the last focused tool); the rest have `tabindex="-1"`.
- **Arrow Left/Right** move focus between tools; **Home/End** go to first/last; focus wraps consistently (optional but document it). **Enter/Space** activates the focused tool. Moving focus does not select a tool.
- **Toggle state:** tool buttons use `aria-pressed="true|false"` (or `role="radio"` within `role="radiogroup"` if you prefer a single-select group). Do not rely on colour alone for the selected tool.
- **Activation updates the roving stop:** clicking or activating another tool makes it the `tabindex="0"` button. Tab then leaves the toolbar entirely, moving to the editor/content (or the pen shelf if it is next in DOM).
- **Overflow menus** use `aria-haspopup="menu"`, `aria-expanded`, and a `role="menu"` with roving focus: Arrow Up/Down, Enter to activate, Escape to close and return to the trigger, Tab to close and continue.
- **Pen shelf:** opening it does not move focus. If opened from the keyboard, it is the next Tab stop after the toolbar; Escape closes it and returns focus to the active tool button.

### 3. Overlays — who owns focus

| Surface | On open | While open | Escape / dismiss | Focus on close |
|---|---|---|---|---|
| **Modal sheet/dialog** (Insert Link, rename, settings step) | Focus moves to the first meaningful control (or the dialog title with `tabindex="-1"` if nothing is actionable yet). Use a real `<dialog>` + `showModal()` or `role="dialog" aria-modal="true"`. | Background is inert; Tab/Shift+Tab wrap inside; title labels the dialog. | Escape closes. If there are unsaved edits, `cancel` is prevented and a confirm appears; never silently discard. | Returns to the invoking control. If it no longer exists, return to the active tool in the owning pane, else the pane container. |
| **Nonmodal popover** (colour picker, formatting) | From keyboard: focus moves to the first control (for example the selected swatch). From pointer: focus may remain on the trigger. | Does not trap focus; pane remains interactive; stays within pane bounds; no nested popovers. | Escape closes and returns focus to the trigger if focus was inside. Outside tap closes. Unsaved custom colour is only discarded after explicit cancel/confirm. | Trigger, or the last focused control inside if it was removed (fallback to trigger). |
| **Menu** (overflow, context) | Focus moves to the first item (or the selected item). | Arrow keys move; Tab closes the menu. | Escape closes and returns to the trigger; Tab closes and moves to the next element. | Trigger on Escape; next Tab stop on Tab. |
| **Action sheet / confirmation** | Focus lands on the safe/Cancel action, never the destructive default. | Modal focus trap as above. | Escape cancels with no change. | Returns to the action that opened it. |

- **No stacked overlays.** Close the current sheet/popover before opening another; Apple says never show two sheets from the main interface. [HIG · Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets), [HIG · Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers)
- **Native semantics first:** a `<dialog>` with `showModal()` supplies the modal/inert behavior; still implement the focus-return fallback and the dirty-check on cancel.

### 4. Keyboard shortcuts and Escape
- **Layered Escape:** topmost open overlay/popover/menu closes and returns focus → if a floating shelf is focused, Escape returns focus to its active tool button → otherwise Escape does nothing destructive. Escape never deletes a selection, exits Edit Mode, or throws away draft text.
- **Single-key tool shortcuts** (for example P, E, L) fire only when: no overlay is open; focus is not in an input, textarea, select, `[contenteditable]`, or `[role="textbox"]`; no modifier is held; `event.isComposing` is false; and the event was not already handled. Check the event target with `closest('input, textarea, select, [contenteditable="true"], [role="textbox"]')`.
- **Preserve standard shortcuts:** Cmd/Ctrl+Z, Shift+Z, C, V, X, A, F, S keep platform meaning; do not rebind system-reserved combos (Cmd+Tab, Cmd+Space, Cmd+Q). Use modifier combinations for note-level actions.
- **Discoverability:** show shortcut hints in tooltips and menus, and offer a Keyboard Shortcuts help sheet (`Cmd+/` or a visible menu item). Every shortcut also has a visible button; no action is keyboard-shortcut-only or pointer-only.
- **Do not fire on key repeat** for toggles; ignore events from assistive technology or IME candidate windows.

### 5. Visible focus and screen-reader semantics
- **Focus indicator:** visible high-contrast ring (at least 3:1 against adjacent colors), never removed without an equivalent; it must not be clipped by pane overflow or covered by sticky toolbars/pen shelf. When focus moves to off-screen content, scroll it fully into view. [WCAG 2.4.7](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html), [WCAG 2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)
- **Names, roles, states:** real `<button>` elements for actions; icon-only buttons have accessible names; toggles expose `aria-pressed`; expandable controls expose `aria-expanded`/`aria-controls`; the editor exposes a labelled multiline textbox; the active note in the sidebar uses `aria-current`; panes are named regions.
- **Reading order:** DOM order follows the visual pane order; headings identify the note and each pane; do not use positive `tabindex`.
- **Status announcements:** save status, pane switch, and "Sheet closed" use `role="status"` (`aria-live="polite"`) and never steal focus. Modal titles are announced via `aria-labelledby`; errors use text plus icon. [WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)

### 6. Pointer, touch, and pen modality
- **Focus-visible, not focus-any:** style keyboard focus with `:focus-visible` so tapping/clicking a button does not leave a keyboard ring behind; never set `outline: none` without a replacement. Clicking a control still gives it DOM focus, so a keyboard user can continue from there.
- **No hover-only affordances:** every hover action has a tap/click and keyboard route. Tooltips are dismissible, hoverable, and persistent per WCAG 1.4.13.
- **Pen/touch isolation:** hover previews never move focus, open menus, or commit ink; touching a button with a finger focuses/activates it like a click. Keep 44×44px hit areas on every control.
- **Hardware keyboard has a visible alternative for Pencil gestures:** double-tap/squeeze shortcuts never replace an on-screen control.

## Markup sketch (illustrative, framework-free)

```html
<main class="split" aria-label="Workspace">
  <section id="editor-pane" class="pane" aria-labelledby="editor-pane-title" tabindex="-1">
    <h2 id="editor-pane-title" class="sr-only">Editor pane</h2>
    <div role="toolbar" aria-label="Editor tools" aria-orientation="horizontal" data-roving>
      <button type="button" aria-pressed="true" tabindex="0">Pen</button>
      <button type="button" aria-pressed="false" tabindex="-1">Eraser</button>
      <button type="button" aria-pressed="false" tabindex="-1">Lasso</button>
    </div>
    <div id="note-editor" role="textbox" aria-multiline="true" aria-label="Note text" contenteditable="true">…</div>
  </section>

  <section id="reference-pane" class="pane" aria-labelledby="reference-pane-title" tabindex="-1">
    <h2 id="reference-pane-title" class="sr-only">Reference pane</h2>
    <div role="toolbar" aria-label="Reference tools" aria-orientation="horizontal" data-roving>
      <button type="button" aria-pressed="true" tabindex="0">Read</button>
      <button type="button" aria-pressed="false" tabindex="-1">Annotate</button>
    </div>
    <div id="reference-content" role="region" aria-label="Reference document" tabindex="0">…</div>
  </section>
</main>

<button id="open-link" aria-haspopup="dialog">Insert link</button>
<dialog id="link-dialog" aria-labelledby="link-title">
  <form method="dialog">
    <h2 id="link-title">Insert link</h2>
    <label for="link-url">Link URL</label>
    <input id="link-url" type="url" inputmode="url" />
    <button value="cancel">Cancel</button>
    <button value="insert">Insert link</button>
  </form>
</dialog>

<script>
  // 1) Roving tabindex: one Tab stop per toolbar; arrows/Home/End move focus, Enter/Space activate.
  for (const toolbar of document.querySelectorAll('[role="toolbar"][data-roving]')) {
    const items = [...toolbar.querySelectorAll('button')];
    const select = (chosen) => items.forEach((item) => {
      item.tabIndex = item === chosen ? 0 : -1;
      item.setAttribute('aria-pressed', String(item === chosen));
    });
    toolbar.addEventListener('keydown', (event) => {
      const index = items.indexOf(document.activeElement);
      if (index < 0) return;
      const next = event.key === 'ArrowRight' ? (index + 1) % items.length
        : event.key === 'ArrowLeft' ? (index - 1 + items.length) % items.length
        : event.key === 'Home' ? 0
        : event.key === 'End' ? items.length - 1
        : -1;
      if (next < 0) return;
      event.preventDefault();
      items[index].tabIndex = -1;
      items[next].tabIndex = 0;
      items[next].focus();
    });
    toolbar.addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (button) select(button); // run tool-selection state change here too
    });
  }

  // 2) Control-Tab / Control-Shift-Tab switches pane groups (never while a modal is open).
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab' || !event.ctrlKey || event.altKey || event.metaKey) return;
    if (document.querySelector('dialog[open]')) return;
    const panes = [...document.querySelectorAll('main .pane')];
    const current = panes.findIndex((pane) => pane.contains(document.activeElement));
    const step = event.shiftKey ? -1 : 1;
    const next = panes[(current + step + panes.length) % panes.length];
    event.preventDefault();
    (next.querySelector('[tabindex="0"]') ?? next).focus();
  });

  // 3) Modal: showModal() traps focus; focus enters first field; close returns to trigger with fallback.
  const dialog = document.getElementById('link-dialog');
  const trigger = document.getElementById('open-link');
  trigger.addEventListener('click', () => {
    dialog.showModal();
    document.getElementById('link-url').focus();
  });
  dialog.addEventListener('close', () => {
    const fallback = document.querySelector('#editor-pane [tabindex="0"]')
      ?? document.getElementById('editor-pane');
    (trigger.isConnected ? trigger : fallback).focus();
  });
</script>
```

Add a `cancel` listener when closing could lose edits: call `event.preventDefault()` and show a confirm instead of discarding.

## Acceptance checklist
- [ ] Tab through the workspace: sidebar → editor toolbar (one stop) → editor → reference toolbar (one stop) → reference content; not every tool button and not interleaved panes.
- [ ] Within a horizontal toolbar, Arrow keys and Home/End move focus; Enter/Space activates; exactly one button has `tabindex="0"`; focus moves without selecting on focus.
- [ ] `Control-Tab` / `Control-Shift-Tab` moves between panes; focus lands on the remembered control, else the active tool, else the pane container; a visible pane-switcher does the same.
- [ ] Toggling/hiding the sidebar or closing a pane while focus is inside sends focus to the toggle, active tool, or pane container — never `<body>`.
- [ ] Opening a modal sheet moves focus in, traps Tab inside, and closing returns focus to the invoking control; if the invoker is gone, focus goes to the owning pane's active tool or pane container.
- [ ] Escape closes only the topmost dismissible layer; a dirty sheet prompts instead of discarding; with nothing open Escape returns focus from the pen shelf to its active tool and does not clear selection or leave Edit Mode.
- [ ] Popovers do not trap focus; Escape returns focus to the trigger; Tab through menus works as specified; no nested overlays.
- [ ] Typing `P`, `E`, or `L` in the editor or any field does not switch tools; shortcuts do not fire during IME composition or with modifiers held; Cmd/Ctrl+C/V/X/A/Z and system shortcuts are untouched.
- [ ] Every shortcut has a visible control and a discoverable hint; the shortcut help sheet opens from the menu and `Cmd+/`.
- [ ] Focus ring is visible on light and dark surfaces, not clipped by panes, and focused content is not hidden under sticky toolbars or the pen shelf.
- [ ] The split divider is keyboard-resizable with separator semantics, or an equivalent menu/preset control exists.
- [ ] VoiceOver reads pane names, toolbar/button names and pressed states, dialog title, and polite status messages without moving focus; pointer taps do not leave keyboard focus rings; all targets are ≥44×44px.

## Manual / device checks
- [ ] Hardware keyboard on iPad (and a desktop browser if supported): Tab, Shift+Tab, arrows, Home/End, Control-Tab, Escape, Cmd shortcuts.
- [ ] VoiceOver + hardware keyboard: pane switch announcement, modal title/focus, focus return after close, menu/popover dismissal.
- [ ] Pen/touch: taps activate controls, pen hover never focuses or opens anything, 44px targets hold in split view and both orientations.

## Why this follows the skill
- **Answer to the actual failures:** each reported bug maps to a concrete rule and a testable checklist item.
- **Precedence ladder applied:** WCAG keyboard/focus/name-role-value/status floor → iPadOS HIG focus, split-view, sheet/popover conventions → project invariants (pane-scoped UI, 44px, visible alternatives) → cross-system consensus on modal focus return and roving toolbars.
- **Behavior specified, not appearance:** focus entry/return/fallback, dismissal layers, roving state, shortcut guards, screen-reader semantics, and pointer/touch modality are all defined.
- **Honest scope:** markup is an illustrative sketch; screen-reader output and WKWebView focus behavior are flagged for manual device testing.

## Sources
- [WCAG 2.1.1 Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html) · [WCAG 2.1.2 No Keyboard Trap](https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html) · [WCAG 2.4.3 Focus Order](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html) · [WCAG 2.4.7 Focus Visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html) · [WCAG 2.4.11 Focus Not Obscured](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) · [WCAG 4.1.2 Name, Role, Value](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html) · [WCAG 4.1.3 Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)
- [HIG · Focus and selection](https://developer.apple.com/design/human-interface-guidelines/focus-and-selection) · [HIG · Keyboards](https://developer.apple.com/design/human-interface-guidelines/keyboards) · [HIG · Split views](https://developer.apple.com/design/human-interface-guidelines/split-views) · [HIG · Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers) · [HIG · Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets) · [HIG · Modality](https://developer.apple.com/design/human-interface-guidelines/modality)
- [Fluent · Accessibility](https://fluent2.microsoft.design/accessibility) · [Atlassian · Modal dialog](https://atlassian.design/components/modal-dialog/usage) · [Atlassian · Focus ring](https://atlassian.design/components/focus-ring/usage)
- DragoNote `UX_GUIDELINES.md` / `AGENTS.md` — pane-scoped floating UI, visible shortcut alternatives, 44px targets, no browser dialogs
