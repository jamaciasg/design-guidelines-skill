# DragoNote Notes Table — Responsive, Selection & States Spec

**Assumption:** the table is genuinely wide (~12 columns), with sync status, word count, last edited, tags, and checkboxes being the fields you named. If the real count is lower, the same tiering applies with fewer demotions.

**Recommended path (one decision):** one content model, three width tiers — **full table on desktop, priority-columns table on iPad, list/card transformation in Split View** — with a batch bar for selection and row-level detail for demoted columns. This follows the priority-columns-plus-detail strategy from [Carbon · Data table](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines) and the pane-model guidance in [HIG · Split views](https://developer.apple.com/design/human-interface-guidelines/split-views). It beats user-controlled column show/hide for v1 (discoverability cost, house recommendation) and beats pure horizontal scroll (hidden columns, needs extra affordances).

## 1. Responsive strategy

DragoNote has no documented breakpoint table, so adopt width tiers aligned with [M3 · Breakpoints](https://m3.material.io/foundations/layout/breakpoints) and [Fluent size classes](https://fluent2.microsoft.design/layout/) (house recommendation; document the choice):

| Tier | Where it occurs | Layout |
|---|---|---|
| **Compact < 600px** | iPad Split View ⅓, Slide Over, narrow window | **List/card transformation.** Each row = title + sync icon + last edited. Checkbox is a persistent 44×44 target in the leading edge. All other fields (word count, tags, remaining columns) live in the row's detail sheet or the note itself. Loses cross-row comparison — acceptable here because notes are item-centric. |
| **Medium 600–1023px** | iPad Split View ⅔, half windows, small desktop windows | **Priority columns:** checkbox · Title (sticky) · Sync status · Last edited. Word count and tags move to a detail panel/sheet reachable by tap. Contain horizontal scroll to the table region only, with a visible scroll affordance and `aria-label`; never page-level horizontal scroll. |
| **Expanded ≥ 1024px** | Full iPad landscape, desktop web | **Full table**, all 12 columns, sortable headers with visible active-sort indicators (`aria-sort`). Rows may be denser (pointer-driven expert surface), but keep ≥44px hit regions wherever touch is possible. |

Cross-tier rules (**Consensus** across [HIG · Multitasking](https://developer.apple.com/design/human-interface-guidelines/multitasking) and [M3 · Canonical layouts](https://m3.material.io/foundations/layout/canonical-examples)):

- **Selection, scroll position, and open-note state survive** resize, split-toggle, divider drag, and orientation change. In DragoNote this means subscribing to `folionote-layout-shift` and keeping the batch bar and any popovers inside the owning pane's bounds — never the viewport.
- **Row tap opens the note** in the adjacent pane (list-detail), which doubles as the detail surface for demoted columns. No hover-only affordances anywhere; secondary row actions go through the existing `•••` / long-press context menu.
- **Column treatment:** word count uses tabular numerals, right-aligned; last edited shows relative time with the full timestamp available in the detail sheet (tooltips are hover-only, so don't use them); tags show at most 2 plus a tappable "+N" that opens the detail sheet — truncation must always have a visible path to the full value.

## 2. Selection and bulk actions

- **Checkboxes are persistent** in the first column at every tier (not long-press-only, not hover-revealed). Header checkbox shows select-all with a clear **indeterminate** state; when the view is filtered or paginated, label it explicitly ("Select all 1,204 matching" vs. page) — per [Carbon · Data table](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines).
- **Selection is marked by the checkbox itself**, not row color alone.
- **Batch bar:** a toolbar strip that replaces the filter row whenever selection ≥ 1, showing **"N selected"** plus named actions: *Move to notebook*, *Add tag*, *Delete*, and *Clear selection*. It stays inside the pane bounds and its buttons meet 44×44. On iPad it docks above the keyboard-safe area; on desktop it can sit in the table toolbar.
- **Destructive bulk delete follows DragoNote's Trash invariant:** move to Trash (30-day recoverable) with an immediate **Restore** undo toast — no blocking confirmation. Confirmation dialogs are reserved for permanent actions (e.g., empty Trash).
- **Bulk tagging** opens a small sheet with the existing tag picker; apply is immediate with undo via the toast, matching the non-destructive character.
- **Keyboard (desktop):** checkbox focusable in tab order, `Shift`+click / `Shift`+arrow for range selection, `Esc` clears selection, batch-bar actions reachable and announced. Screen readers get `aria-selected` on rows and a live-region announcement of the count ("42 notes selected").

## 3. Loading, empty, and error states

Per [Carbon · Empty states](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states) and the dense-view rules:

| State | Behavior |
|---|---|
| **Initial load** | Skeleton rows matching final row heights; toolbar and batch-bar slot rendered so nothing shifts. |
| **Refresh / sync poll** | Keep existing rows visible with a subtle busy indicator in the toolbar; never replace the table with a spinner. Preserve scroll and selection across refreshes. |
| **Empty (no notes yet)** | Explain what this view will contain ("Your notes appear here with sync status and word counts") + one primary action: *New note* or *Import*. |
| **No results (search/filter)** | Restate the query, offer *Clear filters*, keep the search bar available. Distinct from the true-empty state. |
| **Error (list fails to load)** | Inline error banner with *Retry*; keep filters and any cached data; announce via live region. Error copy names the outcome, avoids "we," and is localizable (en/es). |
| **Partial failure** | Never fail the whole view silently — mark affected rows (e.g., sync-failed rows get a row-level *Retry* in the context menu) while the rest stays usable. |

**Sync status column must be truthful** (DragoNote invariant): distinguish *Saved on device*, *Pending sync*, *Syncing…*, *Synced*, *Sync failed* with icon + text, never color alone, and never show "Saved" before persistence is confirmed. Status indicators follow anti-pill discipline — plain hairline or tabular treatment, not pill clusters.

## 4. Accessibility floor (WCAG 2.2 AA)

- Semantic `<table>` markup (or a documented accessible data-grid pattern for the complex grid); test keyboard order across headers, checkboxes, cell controls, and pagination.
- Touch targets ≥ 44×44 wherever touch exists; 24×24 (WCAG 2.2 AA) is a floor, not the goal.
- Status and selection never rely on color alone; check contrast of sync/selection indicators.
- Contain table-region scroll; verify 200% text zoom and 320px width without page-level horizontal scroll or hidden actions.
- Reduced-motion path for batch-bar enter/exit; motion never carries meaning.
- Both orientations supported; RTL mirrors layout direction, not universal icons.

## 5. Tradeoff and next checks

**Tradeoff recorded:** card/list transformation in compact width loses cross-row comparison (e.g., sorting by word count); accepted because Split View notes browsing is item-centric, and the medium tier restores comparison columns.

Before building: verify against the live `UX_GUIDELINES.md`/`AGENTS.md` in the DragoNote repo (they win over this snapshot), then manually test — Split View resize with selection intact, batch bar staying in-pane after divider drag, VoiceOver operating checkboxes and the batch bar, sync-state honesty offline, and en/es string expansion in the batch bar and empty states.
