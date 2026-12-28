# Example 03 — Delete a notebook: confirm, undo, or Trash?

## Input

> In DragoNote, deleting a notebook moves it and its 14 notes to Trash, where it stays for 30 days. Should tapping Delete show a confirmation dialog? What about "Empty Trash"?

## Output

# Notebook deletion — confirmation and recovery

## Short answer
**Do not show a confirmation dialog for moving one notebook to Trash.** Move it immediately, announce the result, and offer an **Undo** action plus the existing Trash drawer recovery. Use a **confirmation dialog only for permanently emptying Trash** (or deleting selected items from Trash), naming the count and irreversibility.

**Evidence:** Consensus across HIG, Material, Fluent, Carbon, and Atlassian on proportionate interruption + DragoNote's non-destructive deletion invariant. **Confidence:** high.

## Why not confirm the first Delete?

The action is common, reversible, and recoverable for 30 days. Apple HIG explicitly says to avoid alerts for common, undoable actions — even destructive ones — because the interruption becomes noise people learn to dismiss. [HIG · Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts) Fluent recommends toasts for status of actions that do not need a decision, and dialogs for important actions that need a choice. [Fluent · Toast](https://fluent2.microsoft.design/components/web/react/core/toast/usage), [Fluent · Dialog](https://fluent2.microsoft.design/components/web/react/core/dialog/usage)

DragoNote already provides a stronger safety net than a confirmation: **Trash for 30 days + immediate Restore undo toast**. Adding a confirm step would make the common path slower while duplicating the recovery mechanism.

## How the systems handle it

| System | Guidance that applies | Translation for DragoNote |
|---|---|---|
| **Apple HIG** | Avoid alerts for common undoable actions, including destructive ones; use alerts for uncommon, non-undoable destructive actions. Action sheets offer choices for an intentional action. [HIG · Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts), [HIG · Action sheets](https://developer.apple.com/design/human-interface-guidelines/action-sheets) | Move-to-Trash: no alert; show undo/status. Empty Trash permanently: alert/action sheet with choices and explicit "Delete permanently" wording. |
| **Material 3** | Snackbars are non-interruptive and can carry a single action; dialogs are for focused decisions and high-risk actions. Only one snackbar at a time. [M3 · Snackbar](https://m3.material.io/components/snackbar), [M3 · Dialogs](https://m3.material.io/components/dialogs) | Undo snackbar/toast after Trash move; confirm permanent deletion in a dialog. |
| **Fluent 2** | Toasts for confirmations/status; dialogs for decisions/important actions; toasts time out after 7s when there is no action. [Fluent · Toast](https://fluent2.microsoft.design/components/web/react/core/toast/usage), [Fluent · Dialog](https://fluent2.microsoft.design/components/web/react/core/dialog/usage) | Undo toast should remain long enough to act; if an Undo action is present, don't auto-dismiss it on the plain-confirmation timeout. (House safety rule.) |
| **Carbon** | Modals are for short, non-frequent tasks; a danger variant fits destructive/irreversible actions. Notifications should be relevant and timely. [Carbon · Modal](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines), [Carbon · Notifications](https://www.carbondesignsystem.com/building-blocks/core/patterns/notifications) | Trash = transactional move + undo; permanent delete = danger modal with specific object/count. |
| **Atlassian** | Modal dialog for immediate task/critical info requiring a response; flags for confirmations/acknowledgments; empty states guide next action. [Atlassian · Modal dialog](https://atlassian.design/components/modal-dialog/usage), [Atlassian · Flag](https://atlassian.design/components/flag/usage) | Don't block routine Trash moves; make recovery obvious in the sidebar and via undo message. |

## Recommended behavior

### 1. Move one notebook to Trash
- On Delete: remove the notebook from the active list immediately.
- Keep its notes and ink intact in Trash (no data mutation beyond the trash flag).
- Show an accessible status with an Undo action: "Moved 'Thesis' to Trash · Undo".
- Keep the status available long enough for someone to act (at minimum ~8–10 seconds, or persistent until the next navigation/dismissal) — do not auto-dismiss an action-bearing undo toast in 2–3 seconds. (House recommendation.)
- Announce via live region: "Moved Thesis to Trash. 14 notes. Undo available." [WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)
- Undo returns the notebook to its previous location and order; focus remains or returns to the restored item.
- The sidebar's Trash drawer with 30-day recovery remains available for recovery after the toast disappears.

### 2. Delete multiple selected notebooks
- If the selection contains only a few items and all go to Trash, follow the same direct + Undo pattern, with the count: "Moved 3 notebooks to Trash · Undo".
- If the selection is large or includes shared/locked notebooks, show a summary before moving only if scope is likely to surprise (for example, "3 notebooks · 128 notes"). Still make the move reversible; don't double-confirm.

### 3. Empty Trash
- Trigger: a clearly labeled destructive action ("Empty Trash…") in the Trash drawer, with the current count.
- Surface: modal sheet/dialog on iPad (not a browser alert), with a danger-styled primary action.
- Title: "Permanently delete 14 items?"
- Body: "Notebooks and notes in Trash will be permanently deleted. This can't be undone." If some items are kept/restorable via backup, state that; otherwise be explicit that they are gone.
- Buttons: "Cancel" (safe default focus) and "Delete permanently" (danger style, names consequence).
- After deletion: status message with count; if a backup/snapshot exists, say so. No toast-only confirmation for the irreversible action.

### 4. Delete a single item from within Trash
- This is irreversible: use a specific confirmation naming the item ("Permanently delete 'Chapter 2'?" / "Delete permanently"), not a generic "Are you sure?". Multiple selected items use a count.

## Copy examples

| Moment | Copy |
|---|---|
| Move to Trash | "Moved 'Thesis' to Trash" + **Undo** |
| Trash notification for screen readers | "Moved Thesis to Trash. 14 notes. Undo available." |
| Empty Trash action label | "Empty Trash…" (ellipsis indicates a confirmation follows) |
| Empty Trash dialog title | "Permanently delete 23 items?" |
| Empty Trash dialog body | "This permanently deletes all notebooks and notes in Trash. You can't undo this." |
| Empty Trash confirm button | "Delete 23 items permanently" |
| Empty Trash success | "Trash emptied. 23 items permanently deleted." |

## Acceptance checks
- [ ] Moving one notebook to Trash takes one tap, shows a status with Undo, and restores the notebook and its notes when Undo is used.
- [ ] The Trash drawer shows the item and remaining recovery period; restoring from Trash works without the toast.
- [ ] The undo status is not auto-dismissed before a person can reasonably read and act; it is announced to assistive tech without stealing focus.
- [ ] Empty Trash uses an in-app modal with count, irreversibility, Cancel, and a danger-styled explicit action; focus is trapped and restored.
- [ ] No `window.confirm`/`window.alert` is used.
- [ ] Deleting from Trash is irreversible and confirmed specifically; no bulk action silently skips confirmation.

## Manual / device checks
- [ ] Tap Delete on iPad with VoiceOver: announcement, Undo activation, focus return.
- [ ] Delete while offline, then restore from Trash; confirm local storage and sync state.
- [ ] Empty Trash with a large count in split view; sheet stays in the pane and Escape/Cancel leaves data untouched.

## Sources
- [HIG · Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts) · [HIG · Action sheets](https://developer.apple.com/design/human-interface-guidelines/action-sheets) · [HIG · Undo and redo](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo)
- [M3 · Snackbar](https://m3.material.io/components/snackbar) · [M3 · Dialogs](https://m3.material.io/components/dialogs)
- [Fluent · Toast](https://fluent2.microsoft.design/components/web/react/core/toast/usage) · [Fluent · Dialog](https://fluent2.microsoft.design/components/web/react/core/dialog/usage)
- [Carbon · Modal](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines) · [Carbon · Notifications](https://www.carbondesignsystem.com/building-blocks/core/patterns/notifications)
- [Atlassian · Modal dialog](https://atlassian.design/components/modal-dialog/usage) · [Atlassian · Flag](https://atlassian.design/components/flag/usage)
- DragoNote `UX_GUIDELINES.md` — Trash (30 days) + Restore Undo Toast; `AGENTS.md` — non-destructive deletion
