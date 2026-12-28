## P0 — Blockers for iPad / accessibility

1. **More menu is hover-only, so Laser Pointer and Hand are effectively unreachable on iPad** (line 14: `opacity-0 group-hover:opacity-100`). Touch devices have no hover; worse, `opacity-0` remains hit-testable, creating an invisible 28px accidental-tap target, and keyboard focus stays invisible.
   - **Fix:** Remove the hover reveal and keep More always visible. Add proper menu-button semantics: `aria-haspopup="menu"`, `aria-expanded={menuOpen}`, `aria-controls`, `type="button"`.
   - Render the menu with labelled `role="menuitemradio"` rows (`aria-checked`) for **Laser Pointer** and **Hand**, not bare icons.
   - Manage focus: focus first item on open, close on `Escape`/outside tap, return focus to the trigger.
   - Anchor the popover to the toolbar and reposition on split-pane/sidebar/divider changes via the `folionote-layout-shift` event bus (DragoNote pane-awareness invariant).

2. **All touch targets are 28×28px** (`h-7 w-7`, lines 5–14), below DragoNote's 44×44px iPad minimum.
   - **Fix:** Use `h-11 w-11 min-h-11 min-w-11` (44px) hit areas with the visual icon centered at ~20–24px. Keep at least 4–8px spacing. If four 44px controls don't fit in a narrow split pane, move infrequent tools into More — never shrink tap targets.

3. **Clear is an unsafe, irreversible destructive action** (line 11).
   - `window.confirm('Clear?')` is a native blocking dialog (same WKWebView feel problem as `window.alert`/`window.open`), and “Clear?” is ambiguous.
   - It sits directly beside Pen/Eraser with identical styling, inviting accidental taps.
   - Because it *permanently removes all ink on the page*, it should not rely on a single transient confirm.
   - **Fix:** Use an in-app accessible dialog (`role="alertdialog"`, labelled title, focus trapped, Cancel as default/focused, destructive action labelled **“Clear all ink”**), with explicit copy: *“Clear all ink on this page? This permanently removes every stroke and can't be undone.”*
   - Prefer an undo snapshot + toast (“Cleared all ink — Undo”) if the ink pipeline allows; otherwise require the explicit dialog.
   - Visually separate Clear (e.g. right-aligned after a divider, destructive color), disable/`aria-disabled` it when the page has no ink, and keep a 44×44px target.

4. **Icon-only buttons have no accessible names, roles, or state** (lines 5–16).
   - Screen readers announce only “button”; nothing indicates which tool is active.
   - **Fix:** Wrap the group in `role="toolbar" aria-label="Ink tools"`; give every button `aria-label` (“Pen”, “Eraser”, “Clear all ink”, “More tools”), `type="button"`, and `aria-pressed={tool === 'pen'}` (or use radio semantics inside the menu with `aria-checked`). Mark icons `aria-hidden="true"` / `focusable="false"`.
   - Add a visible active state that is not color-only (background + border/indicator), plus `focus-visible` rings. Hover tooltips are supplementary, never the only label.

## P1 — High-value UX gaps

5. **Hand is a core iPad navigation tool and shouldn't be buried in More.** If Hand is used for panning/gesture mode, users will need it frequently; hiding it behind an overflow menu adds an extra tap every time. Keep Hand as a first-class visible toolbar control (ideally in the same tool group as Pen/Eraser), and leave Laser Pointer in the labelled More menu.
6. **Clear needs feedback and empty-state handling.** After clearing, show a confirmation toast/undo affordance; when there is no ink, disable the control so users don't open a confirmation for a no-op.

## Suggested corrected structure (sketch)

```tsx
const TOOLS = [
  { id: 'pen', label: 'Pen', Icon: PenIcon },
  { id: 'eraser', label: 'Eraser', Icon: EraserIcon },
  { id: 'hand', label: 'Hand', Icon: HandIcon },
] as const;

<div role="toolbar" aria-label="Ink tools" className="flex items-center gap-2">
  {TOOLS.map(({ id, label, Icon }) => (
    <button
      key={id}
      type="button"
      aria-label={label}
      aria-pressed={tool === id}
      onClick={() => setTool(id)}
      className="flex h-11 w-11 items-center justify-center rounded-xl focus-visible:ring-2"
    >
      <Icon aria-hidden="true" focusable="false" />
    </button>
  ))}

  <button
    type="button"
    aria-label="Clear all ink on this page"
    aria-disabled={!hasInk}
    onClick={() => setClearDialogOpen(true)} // accessible alertdialog, not window.confirm
    className="flex h-11 w-11 items-center justify-center rounded-xl text-destructive ..."
  >
    <TrashIcon aria-hidden="true" focusable="false" />
  </button>

  <button
    type="button"
    aria-label="More tools"
    aria-haspopup="menu"
    aria-expanded={menuOpen}
    onClick={() => setMenuOpen(true)}
    className="flex h-11 w-11 items-center justify-center rounded-xl"
  >
    <MoreIcon aria-hidden="true" focusable="false" />
  </button>
  {/* Menu: menuitemradio items "Laser Pointer" and "Hand" with aria-checked and 44px rows */}
</div>
```

**Priority order to fix:** hover-only More → 44×44px targets → safe Clear confirmation/undo → accessible names and active states → promote Hand out of overflow → pane-aware popover behavior and focus management.
