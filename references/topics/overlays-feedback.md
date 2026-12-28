# Overlays, feedback, loading, and empty states

Pick the surface with the least interruption that still protects the task. Every overlay is a tradeoff: it buys attention and costs context.

## Choose the surface

| Surface | Use for | Avoid for | System anchors |
|---|---|---|---|
| **Alert** | Critical, actionable information or confirmation of a high-stakes action; title + brief message + up to 3 buttons | Informational announcements, startup messages, common undoable actions | HIG says use alerts sparingly and avoid them for common undoable actions; action sheet is preferred when offering choices tied to an intentional action [HIG · Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts), [HIG · Action sheets](https://developer.apple.com/design/human-interface-guidelines/action-sheets) |
| **Action sheet / confirmation dialog** | Choosing among responses to an intentional action, especially destructive choices on iOS/iPadOS | Long lists, scrolling choices, informational messages | HIG: destructive choices prominent, Cancel available when data may be destroyed, avoid scrolling [HIG · Action sheets](https://developer.apple.com/design/human-interface-guidelines/action-sheets) |
| **Modal dialog** | Short, focused task or decision that needs full attention and must be completed or cancelled | Repeating tasks, large data sets, full app flows, unrelated content | Carbon: short/non-frequent tasks, clear title and action verbs, sparse use [Carbon · Modal](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines), [Carbon · Dialogs pattern](https://www.carbondesignsystem.com/building-blocks/core/patterns/dialogs); M3: single task, high-risk confirmations [M3 · Dialogs](https://m3.material.io/components/dialogs); Fluent: modal, non-modal, alert dialog types [Fluent · Dialog](https://fluent2.microsoft.design/components/web/react/core/dialog/usage) |
| **Sheet** | Scoped task closely related to current context; on iPadOS sheets can be modal or nonmodal | Complex multi-step flows that deserve a full-screen or dedicated workspace | HIG: sheets for scoped tasks; use full-screen for prolonged/complex flows; one sheet at a time [HIG · Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets) |
| **Bottom sheet** | Secondary content/actions at compact/medium widths | Primary content or desktop-wide use | M3: compact/medium, secondary content, optional drag handle with 48dp hit target; max width 640dp [M3 · Bottom sheets](https://m3.material.io/components/bottom-sheets) |
| **Side sheet / side panel** | Optional supporting content or properties; primary content stays interactive | Tasks needing a modal block | M3: standard vs modal; optional content without interrupting the main content [M3 · Side sheets](https://m3.material.io/components/side-sheets) |
| **Popover** | Small, transient, contextual info or a few related controls anchored to a trigger | Warnings, critical errors, long forms, compact-width screens, nested popovers | HIG: one at a time, no nesting, wide views; in compact views use a sheet instead [HIG · Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers); Fluent: nonessential context without blocking [Fluent · Popover](https://fluent2.microsoft.design/components/web/react/core/popover/usage) |
| **Inline panel / disclosure** | Contextual details, repeated access, progressive disclosure without losing the parent view | Cases where focus must be forced | Cross-system consensus; complements M3 side sheets and HIG split/sidebar patterns |
| **Toast / snackbar** | Brief, non-critical confirmation or status | Errors or decisions requiring action, information that must persist | M3: non-interruptive, one at a time, optional single action [M3 · Snackbar](https://m3.material.io/components/snackbar); Fluent: confirmations/status, timed dismissal after 7s when no action [Fluent · Toast](https://fluent2.microsoft.design/components/web/react/core/toast/usage) |
| **Banner / message bar** | Persistent, surface- or product-wide state (offline, degraded service, update required) | Routine confirmations | Fluent message bar: state of product/surface; warning/error must include an action [Fluent · Message bar](https://fluent2.microsoft.design/components/web/react/core/messagebar/usage); Atlassian banner: critical site-wide messaging, one at a time [Atlassian · Banner](https://atlassian.design/components/banner/usage) |
| **Inline section/inline message** | Context-specific guidance, warnings, validation, connectivity issues attached to a section | Interruptions unrelated to the current area | Atlassian section message: persistent, may resolve with user action [Atlassian · Section message](https://atlassian.design/components/section-message/usage); Carbon inline notifications: status of an action in task flow [Carbon · Notification](https://www.carbondesignsystem.com/building-blocks/core/components/notification/guidelines) |
| **Full-screen modal / dedicated workspace** | Immersive editing, viewing, or multi-step tasks where the parent context would distract | Simple confirmations or small tasks | HIG: full-screen for complex or prolonged flows [HIG · Modality](https://developer.apple.com/design/human-interface-guidelines/modality), [HIG · Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets) |

### Quick decision path

1. Does the person need to act before continuing? If no, use inline feedback, toast, or status indicator.
2. Is the information critical or likely to be missed? If yes, use persistent inline message, banner, or dialog with an action — not a toast or popover.
3. Does the task need the parent context visible? If yes, prefer nonmodal sheet, side panel, or inline UI.
4. Is the task short, focused, and rare? If yes, use modal dialog/sheet.
5. Is the task long, immersive, or multi-step? Use a full-screen/dedicated flow, not a cramped dialog.

## Overlay behavior contract

For every dialog, sheet, or popover, specify:

- **Trigger and focus:** where focus moves on open; which element gets initial focus; how focus is trapped (modal only); where focus returns on close.
- **Dismissal:** close button, Cancel, Escape, backdrop tap/swipe (when allowed), and unsaved-changes behavior. Do not close on backdrop click if it would discard unsaved work without warning.
- **Title and description:** an accessible name, visible title that names the task, short supporting text if needed.
- **Stacking:** never stack dialogs/sheets/popovers. Apple says let people dismiss a modal before presenting another; popovers never nest. [HIG · Modality](https://developer.apple.com/design/human-interface-guidelines/modality), [HIG · Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers)
- **Background behavior:** modal surfaces make the background inert; nonmodal surfaces keep the parent interactive. Do not mix the two.
- **Scroll containment:** scrolling inside an overlay should not scroll the page behind it; ensure focused content is not hidden behind sticky headers/footers.
- **Responsive behavior:** on compact widths, switch popovers/side sheets to a full-width sheet or full-screen presentation.
- **Accessibility:** `role="dialog"` with `aria-modal="true"` for modal, labelled by title; close button has an accessible name; focus visible; motion respects reduced-motion.

## Destructive actions and confirmation

Use this escalation ladder:

1. **Reversible and common** (move note to Trash, archive, mark read): act immediately, show a concise confirmation with Undo. Apple explicitly says alerts are unnecessary for common undoable actions. [HIG · Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts)
2. **Reversible but disruptive** (bulk move, replace file): act with an inline status + Undo if technically possible; otherwise confirm with clear consequence.
3. **Irreversible or high-impact** (permanent delete, revoke access, overwrite cloud copy): confirm in a dialog/action sheet with a specific title, consequence, count/named object, and destructive label ("Delete 3 notes permanently"). Carbon uses a danger modal variant for destructive or irreversible actions. [Carbon · Modal](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines)
4. **Consequential but recoverable in-app** (sync conflict, replacing local with cloud): do not ask "Are you sure?" Provide a choice with a clear preview and keep a recoverable copy until the operation succeeds.

Confirmation copy pattern:

- Title: the action and object ("Delete "Chapter 2" permanently?").
- Body: consequence and irreversibility; mention backup/undo if any.
- Buttons: safe action neutral ("Cancel"), destructive action explicit ("Delete chapter").
- Never make the destructive action the visually dominant default unless the user's intent is unambiguous and reviewed.

## Loading and progress

From Fluent Wait UX and Apple Loading:

- **Under ~1 second:** render instantly or no indicator; do not flash a spinner. Fluent says short waits under one second should not show an animation. [Fluent · Wait UX](https://fluent2.microsoft.design/wait-ux/)
- **Short indeterminate wait (~1–3 seconds):** spinner plus a concise label using an `-ing` verb ("Saving…", "Connecting…"). [Fluent · Wait UX](https://fluent2.microsoft.design/wait-ux/)
- **Known progress:** determinate progress bar/indicator with a label and status; show estimated time when reliable. [Fluent · Wait UX](https://fluent2.microsoft.design/wait-ux/), [HIG · Loading](https://developer.apple.com/design/human-interface-guidelines/loading)
- **Content rendering:** use skeletons that mirror the final layout, then replace with real content. Avoid endless skeletons; transition to an error/retry state after a bounded wait.
- **Long background work:** use a progress toast/status that lets people keep working; report completion and failure outside the transient toast. [Fluent · Wait UX](https://fluent2.microsoft.design/wait-ux/)
- **Maintain context:** keep people on the same view during waits; avoid multiple competing spinners. [Fluent · Wait UX](https://fluent2.microsoft.design/wait-ux/)
- **Do not block interaction unnecessarily:** let people cancel long operations and keep using already loaded content. [HIG · Loading](https://developer.apple.com/design/human-interface-guidelines/loading)
- **Announce status changes** politely (`aria-live="polite"`, `role="status"`) so screen-reader users learn of completion without focus theft. [WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)

## Empty states

A good empty state explains what would be here, why it matters, and the one next step.

- **Anatomy:** optional illustration — short, positive title — one or two sentences — primary action (button or inline link) — optional secondary help link. [Carbon · Empty states](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states), [Atlassian · Empty state](https://atlassian.design/components/empty-state/usage)
- **Distinguish empty from error and no-results.** "No notebooks yet" (first use) differs from "No notes match 'budget'" (filter/search) and "Couldn't load notebooks" (network failure).
- **Prefer positive framing:** "Start by adding a notebook" over "You don't have any notebooks." [Carbon · Empty states](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states)
- **Don't automate the empty state away.** If you can preload starter content or a sensible template, explain what it is and let people remove it. [Carbon · Empty states](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states)
- **Illustration is optional and decorative unless it carries information**; then give it alt text. [Atlassian · Empty state](https://atlassian.design/components/empty-state/usage)

## Errors and feedback hierarchy

| Severity | Surface | Persistence | Must include |
|---|---|---|---|
| Field validation error | Inline under the field | Until fixed | Field-level message, error icon/indicator, accessible linkage |
| Form/section error | Inline alert/section message near the task | Until resolved or dismissed | What happened, which items failed, recovery action |
| Recoverable background failure | Persistent inline message or banner | Until resolved/dismissed | Retry/action and preserved user work |
| Critical blocking issue | Modal dialog or full-width banner with action | Until resolved | Clear consequence, safe recovery path |
| Success / noncritical status | Toast or inline confirmation, with Undo when applicable | Brief, unless it contains an action people must be able to take | What changed and how to undo/recover |
| Loading / progress | Skeleton, spinner with label, or determinate progress | Until complete or timeout | What is happening, whether people can keep working, cancellation if long |

Do not use a toast for errors that need action; do not use a modal for success messages; do not rely on red alone.

## Overlay and feedback checklist

- [ ] The chosen surface is the least interruptive one that protects the task.
- [ ] Critical actions have a persistent surface with a recovery action.
- [ ] Modal surfaces have a title, accessible description, focus trap, close path, and focus restoration.
- [ ] No stacked modals/sheets/popovers; compact widths use sheets instead of popovers where needed.
- [ ] Destructive actions use undo for common reversible cases and specific confirmation for irreversible/high-impact cases.
- [ ] Loading states are labeled, proportionate to wait length, and never leave a blank screen.
- [ ] Empty states distinguish first-use, no-results, and error; each gives a next step.
- [ ] Status is announced to assistive tech and does not rely on color or motion alone.
