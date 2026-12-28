# Data-dense UI

Dense interfaces are for people who live in the tool: they reward scanability, predictable controls, and efficient repeated actions. Density is not permission to sacrifice touch comfort or accessibility.

## When to use a table, list, or cards

| Need | Best default | Why |
|---|---|---|
| Compare attributes across many items | Data table with sortable headers and aligned columns | Supports scanning, sorting, filtering, bulk actions |
| Browse a small set of visual/heterogeneous items | Cards or list with rich previews | Visual recognition and variable content fit better than columns |
| Sequenced content or reading | List/feed | Keeps reading order obvious |
| Inspect one item while keeping list context | List-detail or master-detail pane | Avoids losing place; supports selection state [M3 · Canonical layouts](https://m3.material.io/foundations/layout/canonical-examples) |
| Edit a few properties without leaving context | Inline edit or side panel | Preserves flow; avoid modal for repeatable edits [Carbon · Modal](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines) |

## Table fundamentals

- **Pick the minimum density that fits the task.** Carbon's data tables offer five row sizes (extra-small through extra-large) and require header, rows, toolbar, batch bar, and pagination heights to match. [Carbon · Data table](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines)
- **Make density a user or layout choice when possible.** Touch-first contexts need larger rows (44px+ targets); pointer-driven expert views can use compact rows. Do not bake one density into every context.
- **Support the work, not every feature.** Only enable sorting where it helps; only enable multi-select when batch actions exist. Do not add column settings, filters, and export just because a table component offers them.
- **Use the toolbar intentionally.** Put search, filters, view settings, and the primary create action in one toolbar with a clear hierarchy. [Carbon · Data table](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines)
- **Progressive disclosure beats truncation.** Use expandable rows, detail panels, or a preview to hold secondary fields; do not hide essential values behind ellipses with no way to see them. [Carbon · Data table](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines)
- **Align numbers right and text left**, use tabular numerals, and keep units in headers or consistent suffixes so columns scan cleanly. (House recommendation.)
- **Prefer semantic `<table>` markup** for tabular data. For complex grids, use a documented accessible data-grid pattern and test keyboard behavior. [Carbon · Data table accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/accessibility)

## Sorting, filtering, and selection

- **Sorting:** active sort must be visible in the header (text/icon, not just color) and exposed via `aria-sort`. Carbon notes sort indicators should appear on hover/focus and remain visible for the active sort. [Carbon · Data table accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/accessibility)
- **Filtering:** show active filters as removable tokens/chips; always show a clear "Clear all"; show the result count; preserve filters through pagination and detail navigation.
- **Search + filter:** distinguish free-text search from structured filters. Search inside table data should match the visible scope and explain when it is limited to the current page.
- **Selection:** persistent checkboxes for multi-select; header checkbox shows indeterminate/select-all-page state clearly. If select-all spans pages, say so. Do not use row color as the only selected marker.
- **Bulk actions:** appear when selection is non-empty, show the count, and name the action. Destructive bulk actions require confirmation with the affected count and explicit scope (selected items vs all matching). [Carbon · Data table](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines)
- **Keyboard:** rows, sortable headers, interactive cell controls, and selection must be operable without a pointer; maintain a visible focus indicator and logical order. [Carbon · Data table accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/accessibility)

## Responsive and narrow-width behavior

Tables do not simply shrink. Choose an explicit strategy per table:

| Strategy | Use when | Tradeoff |
|---|---|---|
| Horizontal scroll with sticky key column | Moderate column count, pointer/touch horizontal panning is acceptable | Hidden columns; needs affordance and keyboard scroll |
| Priority columns + detail row/panel | Many columns, primary comparison still possible with 3–5 columns | Some values move to detail view |
| Card/list transformation | Each item is identified by a few values and actions | Loses cross-row comparison |
| Column show/hide (user-controlled) | Expert users with predictable needs | Users must discover and manage settings |
| Drill-down by row | Mobile/narrow view, item-centric tasks | More navigation taps |

Whichever you choose, test with long labels, 200% text zoom, and 320px width. Do not create a horizontal page scroll for the entire app; contain scroll to the table region and label it for assistive tech.

## Loading, empty, and error states in dense views

- **Initial load:** skeleton rows that match final row heights; preserve toolbar layout to prevent shift.
- **Refresh:** keep existing rows visible with a subtle busy indicator instead of replacing the table with a spinner. Do not lose scroll/selection when results refresh.
- **Empty (no data yet):** explain what this table will contain and give one primary create/import action. [Carbon · Empty states](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states)
- **No results (filters/search):** show what was searched/filtered, offer Clear filters/Search again; keep the search bar available.
- **Error:** keep filters and prior data where safe, show an inline error with Retry, and announce it via status/live region.
- **Partial failure:** mark failed rows or exports clearly rather than failing the whole view silently.

## Dense-tool review checklist

- [ ] Table/list/card choice matches the comparison and browsing task.
- [ ] Density matches input method and task, not aesthetic preference.
- [ ] Toolbar, batch bar, pagination, and rows align to the same density rhythm.
- [ ] Active sort, active filters, selection, and result counts are visible without hover.
- [ ] Bulk actions show scope/count and confirm destructive/high-impact operations.
- [ ] Narrow-width behavior is explicitly chosen; no accidental page-level horizontal scroll.
- [ ] Keyboard and screen-reader use works for headers, sort, selection, cell controls, and pagination.
- [ ] Loading, refresh, empty, no-results, error, and partial-failure states are designed.
- [ ] Long text, numbers, localization, and 200% zoom do not break column alignment or hide actions.
