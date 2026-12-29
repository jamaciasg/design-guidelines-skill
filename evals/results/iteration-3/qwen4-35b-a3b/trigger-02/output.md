I reviewed `src/components/SyncDialog.tsx` against the rest of the workspace. Here's what I found, ordered by severity.

## Blocking issues

**1. It's not a real dialog (lines 13–14)**
The overlay is two plain `<div>`s. There's no `role="dialog"`, no `aria-modal="true"`, and no `aria-labelledby` pointing at the `<h2>`. Screen readers won't announce it as a dialog, and background content stays exposed to AT.

**2. No focus management (line 11)**
- Focus is never moved into the dialog on open — keyboard users are stranded on the trigger and must Tab blindly through the page behind it.
- There's no focus trap, so Tab escapes into background content.
- Focus is never restored to the trigger on close.

The cleanest fix is the native `<dialog>` element with `showModal()`/`onClose`, or a primitive library (Radix/Headless UI) if one's available — that handles trap, Esc, and focus restore for you.

**3. No Escape key handling**
Esc-to-close is a baseline expectation for modals. Currently the only ways out are the two buttons.

**4. Sync status is invisible to screen readers (lines 20–21)**
The only feedback is a color/width change on two divs — zero announcement. Add a visible status line ("Syncing…" / "Synced") inside `role="status"` / `aria-live="polite"`, and either give the bar `role="progressbar"` with `aria-valuenow/min/max` (+ `aria-busy`) or mark it `aria-hidden="true"`.

## Functional bug

**5. "Sync now" sticks forever (line 25)**
The timer only runs inside the effect keyed on `[open]`. Clicking **Sync now** sets `status='syncing'` but nothing schedules the transition to `'done'` — the bar sits at 2/3 blue indefinitely. Reopening the dialog re-triggers the effect, which masks the bug in casual testing. Extract the sync run (set status + start timer) into a callback and call it from both the effect and the button.

**6. No failure state** — if a real sync errors, the UI has no state for it. At minimum type the status as `'idle' | 'syncing' | 'done' | 'error'` (also fixes `useState('idle')` being inferred as plain `string`).

**7. "Last synced 2 minutes ago" is hardcoded (line 19)** — it never updates after a sync; post-success it should read "just now" or a fresh timestamp.

## Moderate / polish

- **Touch targets (lines 17, 24–25):** the `x` button is 24×24px (`h-6 w-6`) — barely meets WCAG 2.2 AA's 24px floor and well under the 44px recommendation; action buttons are `h-7` (28px). Bump to ≥32px or add padding.
- **Focus visibility:** no explicit focus styles anywhere; at minimum add `focus-visible:ring-2` on the icon-only close button.
- **Backdrop behavior is inconsistent (line 14):** the inner `stopPropagation` implies close-on-backdrop-click was intended, but the overlay has no `onClick`, so outside clicks do nothing. Either wire it up or drop the handler.
- **No scroll lock** on the body while open.
- Minor: `aria-label="Close dialog"` reads better than "Close"; consider explicit `type="button"` on the buttons.

## Sketch of the key fixes

```tsx
const dialogRef = useRef<HTMLDivElement>(null);

useEffect(() => {
  if (!open) return;
  dialogRef.current?.focus();           // move focus in
  const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
  document.addEventListener('keydown', onKey);
  return () => document.removeEventListener('keydown', onKey);
}, [open, onClose]);

// ...
<div className="fixed inset-0 ..." >
  <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="sync-title" tabIndex={-1} ...>
    <h2 id="sync-title" ...>Sync notes</h2>
    <p role="status">{status === 'syncing' ? 'Syncing…' : 'Synced'}</p>
```

(For production, prefer `<dialog showModal()>` or Radix over hand-rolling the trap.)

One unrelated note: `Sidebar.tsx:9` uses `key={note.id}` but the `Note` type has no `id` — that's a TS error that'll fail the build, worth fixing in the same PR.

Want me to apply these fixes to `SyncDialog.tsx` directly?
