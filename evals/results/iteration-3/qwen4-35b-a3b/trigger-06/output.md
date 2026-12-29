This is a "compare systems" task. Let me pull the relevant references from the skill.

I've got the core materials at hand. Next, let's grab guidance on destructive actions that are specific to each system from the system digest.

One more pass to get Material and Fluent's specific positions:

# Destructive actions across five design systems — comparison

## Short answer
All five converge on the same rule: **proportionate interruption — recoverable actions get undo, not dialogs; irreversible actions get a specific, consequence-naming confirmation.** For a notes app, I recommend the **Apple HIG model (undo-first + Trash, alerts only for irreversible)** implemented with a Material-style Undo snackbar and a Carbon-style danger dialog for permanent deletion. Condition: if you can't ship a Trash/recovery mechanism, fall back to confirming every delete instead.

## How the systems compare

| Dimension | Apple HIG | Material 3 | Fluent 2 | Carbon | Atlassian |
|---|---|---|---|---|---|
| Core rule | Avoid alerts for common undoable actions, even destructive ones; alert only for uncommon, non-undoable ones | Snackbars: non-interruptive, one action (Undo); dialogs for high-risk confirmation | Toasts for status/confirmation (auto-dismiss 7s when no action); dialogs for decisions | Danger modal variant for destructive/irreversible actions; dialogs for short, rare tasks | Modal dialog for critical info needing a response; persistent flags/section messages for destructive consequences |
| Default undo surface | Native undo/redo + "Undo" affordance after swipe-delete | Undo snackbar | Undo toast | Notification (transactional) | Flag / section message (persistent) |
| Confirmation surface | Alert or action sheet; destructive option prominent, Cancel always available | Dialog | Dialog (modal/alert types) | Modal, danger style, specific verb labels | Modal dialog; Cancel safe |
| Best fit | Frequent, recoverable deletes | Undo-heavy, gesture-driven flows | Windows/web products with toast infrastructure | Enterprise/danger-heavy tools | Contextual warnings inside dense tools |
| Watch out for | Over-using alerts trains people to dismiss them | Snackbars queue/replace — one at a time, easy to miss Undo | 7s auto-dismiss can expire an Undo you never read | Modal fatigue if every action confirms | Persistent flags can become wallpaper if overused |

Sources: [HIG · Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts), [HIG · Action sheets](https://developer.apple.com/design/human-interface-guidelines/action-sheets), [HIG · Undo and redo](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo), [M3 · Snackbar](https://m3.material.io/components/snackbar), [M3 · Dialogs](https://m3.material.io/components/dialogs), [Fluent · Toast](https://fluent2.microsoft.design/components/web/react/core/toast/usage), [Fluent · Dialog](https://fluent2.microsoft.design/components/web/react/core/dialog/usage), [Carbon · Modal](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines), [Carbon · Notifications](https://www.carbondesignsystem.com/building-blocks/core/patterns/notifications), [Atlassian · Modal dialog](https://atlassian.design/components/modal-dialog/usage), [Atlassian · Section message](https://atlassian.design/components/section-message/usage)

## Where they agree — Consensus
- **Recoverable + common → act immediately, offer Undo.** Nobody confirms a routine delete that can be undone.
- **Irreversible → confirm specifically:** name the object and count, state irreversibility, use a destructive label ("Delete 14 notes permanently"), never "Are you sure?".
- **Cancel is always present and neutral;** the destructive button is never the ambiguous or only prominent choice; no shaming copy.
- **Status must be announced to assistive tech** without stealing focus ([WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)).

## Where they disagree — and why
- **How strict to be about confirming:** Apple is permissive (undo suffices even for destructive-but-undoable), Carbon is stricter (danger modal). · *Reason:* Apple targets frequent consumer deletes with native undo; Carbon targets enterprise tools where mistakes cost more. · *Resolution:* the escalation ladder — undo for reversible/common, confirm for irreversible/high-impact. Not an average; pick per action class.
- **Which transient surface:** snackbar (M3) vs toast (Fluent) vs flag (Atlassian) vs notification (Carbon). · *Reason:* platform idiom and persistence needs. · *Resolution:* use your host platform's native surface; the behavior contract (visible long enough to act, announced, dismissible) is what matters.

## Recommendation for a notes app
- **Choose:** Apple HIG's framework — delete = move to Trash immediately + Undo status; confirmation dialogs reserved for permanent deletion (empty Trash, delete-from-Trash).
- **Because:** deleting notes is the single most frequent destructive action in a notes app, and it's fully recoverable. A confirmation on every delete would slow the common path and duplicate the safety net Trash already provides. HIG explicitly warns that constant alerts train dismissal reflexes.
- **Tradeoff:** you must actually build the recovery mechanism (Trash with a retention window + Restore). Without it, this model becomes data loss, and you should confirm every delete instead.
- **Do not:** show a confirm dialog for moving a note to Trash, or use generic "Are you sure?" / Yes-No pairs for the permanent-delete case.

### Concrete behavior spec
1. **Delete note/notebook:** remove immediately → status "Moved 'Thesis' to Trash · **Undo**" (snackbar/toast; keep it visible ~8–10s or until dismissed — do not auto-dismiss an action-bearing toast in 2–3s) → announce via live region: "Moved Thesis to Trash. 14 notes. Undo available." Trash retains items (e.g., 30 days) for later restore.
2. **Empty Trash / permanent delete:** in-app modal dialog. Title: "Permanently delete 23 items?" Body: "This can't be undone." Buttons: **Cancel** (default focus, neutral) + **Delete 23 items permanently** (danger style). After: quiet success status with count.
3. **Never:** `window.confirm`/native alerts, stacked dialogs, destructive button as the sole prominent option, or silent overwrite on sync conflicts.

### Accessibility checks
- Undo status announced politely (`role="status"` / `aria-live="polite"`), focus not stolen; focus trapped in and restored from the confirm dialog; danger conveyed by label + icon + color, not color alone; Escape/Cancel leaves data untouched.

If you tell me the target platform (iOS/iPadOS, Android, web, desktop), I can map this onto that platform's exact components and tokens.
