This is a "compare systems" task. Let me load the relevant references: the destructive-actions topic guide plus the system digests.

Now let me read the five system digests and the comparison template.

Let me also check the overlays/feedback guide for destructive-action surfaces before writing the comparison.

# Destructive actions across five design systems — comparison and recommendation

## Short answer

Adopt **Apple HIG's risk-tiered model** (undo-first for common reversible actions, confirmation only for irreversible ones) as the backbone for a notes app, and borrow two things from the others: **Carbon's danger-modal copy discipline** for rare permanent/bulk deletes, and **Atlassian's messaging hierarchy** for sync-conflict and destructive-consequence states. The deciding factor is that ~90% of destructive actions in a notes app (delete note, delete notebook, empty selection) are recoverable via Trash, and HIG is the most explicit system about not interrupting people for undoable actions. If your notes app is desktop-web-first and users expect modal dialogs, that assumption flips toward Carbon/Atlassian patterns.

## How the systems compare

| Dimension | Apple HIG | Material 3 | Fluent 2 | Carbon | Atlassian |
|---|---|---|---|---|---|
| Core rule | Avoid alerts for common undoable actions, even destructive ones; use action sheets for choices tied to an intentional action ([Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts), [Action sheets](https://developer.apple.com/design/human-interface-guidelines/action-sheets)) | Dialogs for single tasks and **high-risk confirmations**; [snackbars](https://m3.material.io/components/snackbar) are the non-interruptive undo surface | [Dialog types](https://fluent2.microsoft.design/components/web/react/core/dialog/usage) matched to stakes; toasts for noncritical confirmation, auto-dismiss after 7s; error/warning [message bars](https://fluent2.microsoft.design/components/web/react/core/messagebar/usage) must carry a resolution action | Dedicated modal variants: passive, transactional, and **danger** for destructive/irreversible actions; brief titles, specific verb labels ([Modal](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines)) | Severity-matched [messaging hierarchy](https://atlassian.design/components/section-message/usage): banner → section message (destructive consequences) → inline → flag; blocking [modal](https://atlassian.design/components/modal-dialog/usage) with specified dismissal |
| Undo story | First-class ([Undo and redo](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo)); multi-step undo | Snackbar with one action; one at a time | Confirmation toast | Not modal-centric; notifications carry recovery statuses | Flags for event-driven confirmations |
| Best fit | Touch-first Apple platforms | Android/touch-first | Windows/desktop productivity | Dense, pointer-driven enterprise tools | Team/collaboration web suites |
| Watch out for | Action-sheet conventions don't transfer to web/Android | Snackbars vanish; don't use them for anything the user must act on | Toast auto-dismiss means no undo unless an action is attached | Modals are disruptive; reserved for genuinely critical moments | Reference-only license; density assumes pointer input |

## Where they agree — Consensus

- **Proportionality:** interruption weight must match action weight. All five reserve the heaviest surface (alert/danger modal) for critical, non-undoable outcomes.
- **Recoverability is mandatory for destructive flows:** undo, Trash, or an explicit recovery path. People must be able to back out.
- **Escape always available:** Cancel / Esc / dismissible surfaces are never hidden or made tiny.
- **Specific labels:** name the object and consequence ("Delete 3 notes"), never "Are you sure?" or Yes/No pairs.

## Where they disagree — and why

- **Default surface for a destructive-but-reversible action:** Apple says *don't interrupt* (act + undo); Carbon and Atlassian say *use a modal/section message*; Material offers the snackbar; Fluent offers a toast. This is a platform/audience split — Apple and Material are touch-first and hate chrome; Carbon and Atlassian serve pointer-driven contexts where users expect explicit dialogs. **Resolution:** risk-tier it (see below) rather than picking one surface globally.
- **Where confirmation lives *before* vs *after* the action:** Material/Fluent/Apple lean post-action (snackbar/toast/undo); Carbon/Atlassian lean pre-action (danger modal, persistent section message). Post-action undo is better for single-item, reversible deletes; pre-action confirmation is better for bulk or irreversible ones.

## Recommendation for a notes app

**Choose: Apple HIG's escalation ladder as the primary model** — with this concrete mapping:

1. **Reversible + common** (delete one note/notebook to Trash): act immediately, show a concise snackbar/toast-style confirmation with **Undo** and the retention window ("Moved to Trash · Undo · kept for 30 days"). No dialog.
2. **Reversible + bulk** (delete 12 notes): a brief confirmation naming the count and consequence — "Delete 12 notes? They'll be in Trash for 30 days."
3. **Irreversible / high-impact** (permanently delete, empty Trash, overwrite a cloud copy during sync conflict): Carbon-style danger confirmation with a specific title ("Delete 'Chapter 2' permanently?"), consequence in the body, neutral Cancel, explicit destructive label. Never the focused default button.
4. **Persistent states** (sync conflict, offline data safety): Atlassian-style — a persistent inline/section message explaining both copies and the recovery choice; never silently overwrite.

**Because:** notes-app destructiveness is dominated by case 1; HIG is the only system that explicitly tells you to *not* alert for undoable destructive actions, and its "Agency" principle (people can act, recover, explore) matches how people use notes. Carbon and Atlassian contribute exactly what HIG under-specifies (danger-modal copy, persistent conflict states).

**Tradeoff:** on desktop web, some users expect a modal before deletion; you sacrifice that familiarity for less friction, which is correct for reversible content but would be wrong if your app's deletes were permanent.

**Do not:** copy Atlassian's density or Carbon's IBM Plex/visual styling; use "Are you sure?"; make Delete the visually dominant default; rely on red color alone (pair with icon + text label per WCAG 2.2 AA).

## Implementation notes

- Confirmation copy: title = action + object; body = consequence + irreversibility/retention; buttons = neutral safe action vs explicit destructive verb.
- Undo toast needs an action attached (Fluent's 7s auto-dismiss rule means an undo toast must not time out silently without the action being reachable).
- Accessibility floor: focus trapped and visible in any confirmation; Esc/dismissible everywhere; destructive status never color-only; ≥44×44pt targets on touch (48×48dp for Material/Android).

## Sources

- [HIG · Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts) · [Action sheets](https://developer.apple.com/design/human-interface-guidelines/action-sheets) · [Undo and redo](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo)
- [M3 · Dialogs](https://m3.material.io/components/dialogs) · [Snackbar](https://m3.material.io/components/snackbar)
- [Fluent · Dialog](https://fluent2.microsoft.design/components/web/react/core/dialog/usage) · [Toast](https://fluent2.microsoft.design/components/web/react/core/toast/usage) · [Message bar](https://fluent2.microsoft.design/components/web/react/core/messagebar/usage)
- [Carbon · Modal](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines) · [Notifications](https://www.carbondesignsystem.com/building-blocks/core/patterns/notifications)
- [Atlassian · Section message](https://atlassian.design/components/section-message/usage) · [Modal dialog](https://atlassian.design/components/modal-dialog/usage)

One caveat: source coverage was reviewed 2026-12-28 and these pages evolve — worth a quick check of the linked official pages before locking the spec. If you tell me the target platform (iPad-first, Android, or cross-platform web), I can tighten the surface choices per platform.
