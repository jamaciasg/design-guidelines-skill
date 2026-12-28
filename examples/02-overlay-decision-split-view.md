# Example 02 — Sync conflict surface in iPad split view

## Input

> In DragoNote, a synced note has diverged between this iPad and the cloud. We need a surface to resolve it while the note is open in a split-view pane (canvas and reference visible). Should this be a centered dialog, a sheet, a popover, or inline? It needs to show local vs remote timestamps and counts, plus Smart Merge, Keep Device Copy, and Restore Cloud Copy. There may be multiple conflicted notes.

## Output

# Sync conflict surface — pattern decision

## Short answer
For a **single conflicted note**, use a **modal sheet scoped to the owning pane** on iPad, with a clear summary and three choices. For **multiple conflicts**, use a dedicated full-screen/list-detail review flow rather than stacking sheets or forcing a single modal to hold a queue. Do not use a popover or a desktop-style centered dialog as the primary pattern.

**Evidence:** System-specific (HIG, M3, Fluent, Carbon, Atlassian) + WCAG + DragoNote invariants. **Confidence:** high for the overlay type; open question on whether "Restore Cloud Copy" is reversible without an additional backup.

## How the systems compare

| Dimension | Apple HIG | Material 3 | Fluent 2 | Carbon | Atlassian | WCAG 2.2 AA |
|---|---|---|---|---|---|---|
| Recommended surface | Sheet for a scoped task; popovers only for small transient content in wide views; modality only with clear benefit [HIG · Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets), [HIG · Modality](https://developer.apple.com/design/human-interface-guidelines/modality) | Dialog for a focused single task/high-risk action; side sheet for optional supporting content; bottom sheet for compact/medium secondary content [M3 · Dialogs](https://m3.material.io/components/dialogs), [M3 · Side sheets](https://m3.material.io/components/side-sheets) | Dialog for focused decisions; drawer for secondary tasks; popover for nonessential context [Fluent · Dialog](https://fluent2.microsoft.design/components/web/react/core/dialog/usage) | Modal for short, non-frequent critical decisions; danger variant for destructive/irreversible choices [Carbon · Modal](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines) | Modal dialog for immediate task/critical info requiring response [Atlassian · Modal dialog](https://atlassian.design/components/modal-dialog/usage) | Focus order/trap, title/name, error prevention for data decisions, 44pt target baseline via platform + 24px floor [WCAG 2.2](https://www.w3.org/TR/WCAG22/) |
| Fit for conflict UI | Strong if kept short; a sheet preserves context and can own the pane | Good, but avoid desktop-centered dialog on iPad | Good; non-modal risks editing underneath | Good; danger variant fits overwrite copy | Good; copy must name consequences | Requires accessible title, focus, and clear reversible options |

## Where they agree — Consensus
- The decision is **short, focused, and consequential**: it blocks editing the conflicted note until resolved.
- The user must **not lose work**: all three outcomes (merge, keep local, restore cloud) are data-changing and must be explained specifically, with recovery where possible.
- Use an **in-app modal surface with a title, clear body, and explicit action labels** — not a browser alert or popover. [HIG · Modality](https://developer.apple.com/design/human-interface-guidelines/modality), [Carbon · Dialogs pattern](https://www.carbondesignsystem.com/building-blocks/core/patterns/dialogs)
- Background interaction must be blocked while resolving.

## Where they disagree — and why
- **Popover vs modal:** HIG treats popovers as transient, small, and wide-view-only; conflict details plus three consequential choices exceed that role and would be unsafe in a narrow pane. Popovers are out. [HIG · Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers)
- **Centered dialog vs sheet:** Material/Fluent/Atlassian/Carbon describe dialogs as focused modal surfaces. On iPadOS, HIG's native modal container for a scoped task is a **sheet**; a centered desktop-style dialog would feel ported and can ignore pane geometry. Use a sheet on iPad. [HIG · Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets)
- **Side sheet/side panel:** Material's side sheets fit optional supporting content that does not interrupt the main task. Resolving a sync conflict is not optional and must block editing of that note; a side sheet would leave ambiguity about whether underlying edits continue. [M3 · Side sheets](https://m3.material.io/components/side-sheets)
- **Inline:** An inline conflict panel inside the note is viable if conflicts are a normal, repeated part of the editing flow and the user can keep working. For DragoNote's existing flow, `ConflictResolverModal` is a blocking decision and should remain explicit; an inline indicator can show the conflict state, but resolution stays in a dedicated surface. (House recommendation.)

## Recommendation for this product

### Single conflict
- **Choose:** A **modal sheet** owned by the pane, sized to show:
  - Note title and why it conflicted ("Edited on this iPad and in the cloud").
  - Two compact summaries side by side (or stacked in compact pane): Source, last edited time, note/word/ink-stroke counts, short changed-section summary.
  - Primary recommendation where deterministic: **Smart Merge** (explain "Keeps both sets of text changes and combines added ink strokes").
  - Secondary: **Keep Device Copy** and **Restore Cloud Copy**.
  - Safe dismissal: **Cancel** (or close) which does not change either copy.
- **Because:** It is the iPad-native container for a short, focused task; block the owning pane so no edits happen during resolution; preserve the rest of the split view (reference pane) where possible.
- **Tradeoff:** A pane-scoped sheet covers part of the canvas; that is acceptable for a short blocking decision, but the user must be able to cancel without data loss.

### Multiple conflicts
- **Choose:** A **dedicated full-screen/list-detail flow** (or a larger sheet at regular width) with a queue: conflict list on the left/top, selected conflict detail on the right/bottom, and a count ("Conflict 2 of 5").
- **Why:** A modal holding a multi-step hierarchy becomes an "app within an app," which HIG warns against for modal tasks. [HIG · Modality](https://developer.apple.com/design/human-interface-guidelines/modality)
- Provide **Apply to remaining** only for identical, well-understood cases, with an explicit scope preview. Do not hide bulk resolution inside a single-item sheet.

### Safety and copy details
- "Restore Cloud Copy" overwrites local edits. Say so: "Restore Cloud Copy — replaces the edits on this iPad with the cloud version. A backup of this iPad's copy will be kept until [date]." If no backup exists, this option is irreversible and needs confirmation with a danger treatment.
- "Keep Device Copy" overwrites cloud changes. Say what happens to the cloud version and whether other devices will receive it.
- "Smart Merge" must state its limits. If the merge is heuristic, show a preview or mark the result as a draft that can be undone; do not call it "Smart" as a guarantee.
- Never preselect a destructive overwrite. Initial focus goes to the sheet title or the safe default action (not "Restore Cloud Copy"). Escape/Cancel closes without changes, with a focus return to the conflict banner/button.
- Announce the result status and keep a recoverable snapshot until sync confirms.

## Accessibility and layout
- Use `role="dialog"` with `aria-modal="true"` and labelled title/description; trap focus while open and restore it to the conflict trigger on close.
- All buttons ≥44×44px on iPad; the sheet's close control has an accessible name; focus-visible ring has strong contrast.
- In a compact pane, stack the two summary cards vertically and make the action list a single column with the primary action first only if it is non-destructive.
- If the sheet animates in, respect Reduce Motion (opacity/instant instead of large slide/scale).
- Test with VoiceOver: the two versions must be distinguishable by more than color/position ("This iPad" / "Cloud"), and counts should be read in a meaningful order.
- If the underlying conflict indicator changes while the sheet is open, do not silently replace the data; update with an explicit "Conflict details changed — review again" state. (House recommendation.)

## Do not
- Do not use a popover: it is transient, easy to dismiss accidentally, and designed for small/wide-view content. [HIG · Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers)
- Do not use a browser `confirm()`/`window.alert()`; DragoNote avoids browser dialogs in WKWebView.
- Do not stack a resolution dialog on top of another modal or combine a multi-conflict queue in one sheet.
- Do not let Smart Merge silently overwrite one side when the merge is ambiguous; mark it for review.

## Acceptance checks
- [ ] Single conflict opens a pane-scoped modal sheet; cancel/Escape leaves both copies untouched; focus returns to trigger.
- [ ] Multi-conflict case opens a queue/list-detail flow, not stacked sheets; progress count is visible.
- [ ] Each action's effect on local and cloud copies is explicitly stated; destructive overwrite requires confirmation when irreversible.
- [ ] Smart Merge shows a recoverable result or preview; ambiguous merge fields are flagged.
- [ ] Targets ≥44×44px; focus visible; VoiceOver announces title, summaries, actions, and results.
- [ ] Sheet stays within its pane after sidebar toggle/divider drag/orientation change; reduced-motion alternative works.

## Manual / device checks
- [ ] Resolve a real conflict on iPad in split view with VoiceOver; confirm focus and reading order.
- [ ] Trigger conflict while offline, resolve back online, and confirm sync status/recovery snapshot.
- [ ] Cancel partway through multi-conflict flow and confirm no partial writes or losses.

## Sources
- [HIG · Modality](https://developer.apple.com/design/human-interface-guidelines/modality) · [HIG · Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets) · [HIG · Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers) · [HIG · Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts)
- [M3 · Dialogs](https://m3.material.io/components/dialogs) · [M3 · Side sheets](https://m3.material.io/components/side-sheets) · [M3 · Bottom sheets](https://m3.material.io/components/bottom-sheets)
- [Fluent · Dialog](https://fluent2.microsoft.design/components/web/react/core/dialog/usage) · [Carbon · Modal](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines) · [Atlassian · Modal dialog](https://atlassian.design/components/modal-dialog/usage)
- DragoNote `UX_GUIDELINES.md` — sync conflict safety and pane awareness; `AGENTS.md` — no `window.alert`/`window.open`
