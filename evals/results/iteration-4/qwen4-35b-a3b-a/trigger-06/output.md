I'll load the skill's references on destructive actions and cross-system comparison to ground this properly.

Now let me pull each system's actual guidance on destructive actions.

I have Apple's side. Let me read the other four system digests to make the comparison accurate.

# Destructive actions across five design systems — comparison

## Short answer

All five converge on "match friction to reversibility," but they differ in the default surface. For a notes app, I recommend **Apple HIG's model**: act immediately with an undo affordance for reversible deletes, and reserve a named, consequence-stating confirmation for genuinely irreversible actions. It fits a product where user content is irreplaceable and most deletes are recoverable.

## How the systems compare

| Dimension | Apple HIG | Material 3 | Fluent 2 | Carbon | Atlassian |
|---|---|---|---|---|---|
| Core rule | Avoid alerts for common undoable actions, including many destructive ones; use action sheets for intentional destructive choices | Dialogs for high-risk confirmations; snackbars for non-interruptive feedback with a single action | Dialogs for important actions; toasts for confirmation, timed dismissal only when no action exists | Dedicated **danger** modal variant for destructive/irreversible actions; specific-verb action labels | Severity-ranked messaging: section messages carry destructive consequences; modals for responses requiring action |
| Default for reversible ops | Undo, no alert | Snackbar with an Undo action | Toast with action (persistent until acted on) | Notification/inline feedback; confirm in flow | Flag/inline message |
| Default for irreversible ops | Confirmation with prominent destructive choice + Cancel | Confirmation dialog | Alert dialog | Danger modal | Modal dialog, persistent consequence messaging |
| Copy rules | Action-sheet choices tied to intent; concise, outcome-naming labels | Dialog text names the task | Audience/goal/emotion-driven content design; avoid ambiguity | Brief titles, specific verbs, user-triggered only | Plain language (~12–14 reading level), no shaming |
| Best fit | Consumer Apple apps where trust and speed matter | Android/Material apps needing a native undo pattern | Windows/desktop productivity | Enterprise, data-dense, admin-grade safety | Team/collaboration tools with heavy status messaging |

## Where they agree — Consensus

- **Proportionality:** severity of the interruption should track severity of the consequence. No system confirms everything equally. ([HIG · Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts), [M3 · Dialogs](https://m3.material.io/components/dialogs), [Fluent · Dialog](https://fluent2.microsoft.design/components/web/react/core/dialog/usage), [Carbon · Modal](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines))
- **Name the object and consequence**, not "Are you sure?" — outcome-specific labels everywhere, and WCAG 3.3.4 sets error-prevention/undo as the AA floor for data operations. ([HIG · Writing](https://developer.apple.com/design/human-interface-guidelines/writing), [WCAG 3.3.4](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention.html))
- **Never rely on color alone** for destructive styling; pair with text and icons.

## Where they disagree — and why

- **Undo vs. confirm as the default.** Apple explicitly says alerts are unnecessary for common undoable actions; Carbon and Atlassian lean toward confirmation because enterprise users verify results and errors cost more. *Resolution:* in a consumer notes app, reversibility wins — most deletes go to Trash and should not interrupt.
- **Prominence of the destructive button.** HIG action sheets make the destructive choice prominent with an always-available Cancel; Carbon's danger modal makes the destructive verb the primary action. *Resolution:* confirmations should make the destructive action explicit but never the accidental default; Cancel stays equally reachable.
- **Surface taxonomy.** Atlassian has the richest warning hierarchy (banner → section message → inline → flag) but no first-class undo component; Material has the cleanest undo mechanism (snackbar). *Resolution:* borrow Atlassian's severity thinking, Material's undo mechanics.

## Recommendation for a notes app

- **Choose:** Apple HIG's undo-first escalation model, implemented as:
  1. **Reversible** (delete/move note, archive): act immediately, show a snackbar/toast with **Undo**, plus a Trash with a retention period (e.g., 30 days). No dialog.
  2. **Bulk or disruptive** (delete 12 notes, empty Trash): one lightweight confirm naming count and object — "Move 12 notes to Trash?" — with Undo/restore available afterward.
  3. **Irreversible** (permanent delete, delete notebook with no trash): a confirmation dialog with a specific destructive verb ("Delete 3 notes permanently"), consequence text, and a neutral Cancel. This is where Carbon's danger-variant discipline applies.
- **Because:** notes content is personal and irreplaceable; users delete often and casually. Repeated dialogs train blind tapping (alert fatigue), while a trash + undo path protects the work without taxing every delete. The few truly irreversible actions get proportionate friction.
- **Tradeoff:** you sacrifice Carbon/Atlassian-style explicitness for speed; you must actually build the Trash/restore path, or undo-first becomes data loss. If your notes app is an enterprise file manager or Android-first, shift weight accordingly (Carbon's confirm discipline, or Material's native snackbar as the primary undo surface).
- **Do not:** use "Are you sure?" copy, make the destructive button the default focus, hide Cancel, or claim an action is undoable when it isn't.

One caveat: this assumes a consumer/general notes app. If you tell me the platform (iPadOS, Android, web) and whether sync/cloud is involved, I can tighten the surface choices and copy.
