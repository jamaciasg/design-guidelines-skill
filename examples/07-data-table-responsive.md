# Example 07 — 12-column notes table on iPad and desktop web

**Teaching example.** Synthetic DragoNote feature request; the 12-column set is hypothetical and not a claim about the current schema.

## Input

> DragoNote needs an "All notes" table inside a notebook with 12 columns: title, preview, notebook, folder path, tags, created, updated, last opened, words, ink strokes, attachments, and sync status. It must work on iPad (full screen and split view, touch + Pencil) and desktop web. People need to sort, filter, select rows, and bulk move, tag, or delete notes. Handle loading and errors too. How should the table adapt?

## Output

# Notes table — responsive design spec

## Short answer

Use **priority columns with an expandable detail row** at medium and wide pane widths, and a **compact list** at narrow widths. Do not shrink 12 columns to fit, and do not make the full 12-column set horizontally scroll on iPad. One content model, three presentations driven by **container (pane) width**, not device type.

**Evidence:** Carbon data-table structure and density + Apple HIG layout/split views + Material 3 window classes/list-detail + WCAG 2.2 AA + DragoNote 44px invariant. **Confidence:** high on structure; open question: whether desktop power users need a column chooser in v1 (defer until real demand).

## Column model

| Column | Priority | Wide pane ≥1024px | Medium 600–1023px | Compact <600px |
|---|---|---|---|---|
| Title | P0 | Column (link to note) | Column (2-line clamp) | List primary line |
| Notebook | P0 | Column | Subtitle under title | Meta line |
| Updated | P0 | Column ("2 days ago" + full timestamp in accessible name) | Column | Meta line |
| Sync status | P0 | Column (icon + text) | Column | Trailing indicator (icon + accessible text) |
| Tags | P1 | Column (max 2 chips + "+N") | Detail row | Detail sheet |
| Words | P1 | Column, right-aligned | Detail row | Detail sheet |
| Preview | P2 | Detail row | Detail row | Detail sheet |
| Folder path | P2 | Detail row | Detail row | Detail sheet |
| Created | P2 | Detail row | Detail row | Detail sheet |
| Last opened | P2 | Detail row | Detail row | Detail sheet |
| Ink strokes | P2 | Detail row | Detail row | Detail sheet |
| Attachments | P2 | Detail row (count + names) | Detail row | Detail sheet |

Selection checkbox is a leading control, not a 13th data column.

## Responsive strategy

Use CSS container queries on the table region and switch presentation at **600px** and **1024px** pane width (Material's compact/medium/expanded boundaries are a reasonable reference; Apple expects layouts to adapt to split-view and window widths rather than device names). [M3 · Breakpoints](https://m3.material.io/foundations/layout/breakpoints/overview), [HIG · Split views](https://developer.apple.com/design/human-interface-guidelines/split-views), [HIG · Layout](https://developer.apple.com/design/human-interface-guidelines/layout)

- **Wide (≥1024px pane — iPad landscape full screen, wide desktop):** `<table>` with checkbox, Title, Notebook, Tags, Updated, Words, Sync status, and an expand control. Six data columns, not twelve.
- **Medium (600–1023px pane — iPad portrait full screen, half split):** table with checkbox, Title (+ notebook subtitle), Updated, Sync status, expand. Tags, Words, and P2 fields move to the detail row.
- **Compact (<600px pane — narrow Split View, Stage Manager window, narrow browser):** a 56px-min list row: title, "Notebook · Updated", sync indicator, and a 44×44 `•••` button. Tapping the row opens the note; `•••` opens a detail sheet (same definition list as the expanded row) and actions.

Why not the alternatives:

| Alternative | Why not here |
|---|---|
| Shrink all 12 columns | Text becomes unreadable, dates wrap, touch targets fall below 44px; fails reflow and 200% text. |
| Horizontal scroll with sticky Title | Acceptable when people truly need all columns side by side; here only 3 columns are needed for comparison, so scrolling hides secondary data behind repeated panning on touch. |
| User-managed column show/hide only | Still leaves 12 columns to configure and discover; good as an optional desktop extra later, not the default. |
| List/card at every width | Loses cross-row comparison on wide screens where the table is faster. |

Detail row: disclosure button with `aria-expanded` and `aria-controls`; expansion is a full-width `<tr>` containing a `<dl>` laid out in two columns at wide and stacked at medium; on compact the same `<dl>` appears in a sheet. Row/title activation opens the note; the expand button never toggles the note.

## Density and measurements

| Element | iPad (touch, any width) | Desktop web (pointer) |
|---|---|---|
| Toolbar height | 56px | 48px |
| Table header | 44px | 40px |
| Row height | 52–56px | 44px comfortable; 36px optional dense mode |
| Checkbox hit region | 44×44px | 32×32px visual/hit area, ≥24×24px WCAG floor with spacing |
| Expand / overflow / row action | 44×44px | 32×32px |
| Batch action bar | 56px (+ safe-area inset) | 48px |

- Touch defaults stay comfortable on iPad; desktop density is an opt-in preference, not a copied Carbon compact table on iPad. [Carbon · Data table](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines), [M3 · Density](https://m3.material.io/foundations/layout/grids-spacing/density)
- Text left-aligned; Words and Ink strokes right-aligned with `font-variant-numeric: tabular-nums`; dates locale-formatted (not hard-coded), relative labels paired with exact timestamp in accessible name. (House recommendation.)
- Title clamps to two lines; the full title stays available in the detail row/accessible name. Never truncate counts or sync status.

## Toolbar, sort, and filters

- One toolbar above the table: **Search in Biology 201** field (scope stated in placeholder/label), **Filter** button with active count, **Sort** button on compact/medium (headers sort on wide), and the primary **New note** outside the table toolbar. Result count shows below the toolbar: "312 notes" / "18 of 312 notes".
- **Filters** appear as removable chips ("Tag: Lecture ×", "Updated: Last 7 days ×") with **Clear all**. Filters persist through pagination, detail expansion, and opening/returning from a note. Search and filters are separate controls; clearing search does not clear filters unless the person taps Clear all.
- **Sort:** default Updated, newest first. Only Title, Notebook, Updated, and Words are sortable. Sortable headers are `<button>`s inside `<th>`; the active header shows a direction icon and label (not color alone) and carries `aria-sort="ascending|descending"`. On compact/medium, the Sort button shows the current sort ("Updated, newest") and opens a menu. [Carbon · Data table accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/accessibility)

## Selection and bulk actions

- **Wide/medium:** persistent checkbox column; header checkbox is tri-state (none/mixed/all loaded).
- **Compact:** a toolbar **Select** button enters selection mode, revealing 44×44 checkboxes on rows and a batch bar. Long-press is a shortcut, never the only route.
- **Scope is always explicit.** Selecting the header selects rows loaded in the current view: announce "Selected 50 notes on this page." If more rows match, show a button: **"Select all 312 matching filters"**. The batch bar states which scope is active: "12 selected" or "312 selected (all matching filters)".
- **Batch bar:** sticky directly below the toolbar on wide/medium; on compact it docks above the bottom safe area, with list bottom padding so it never covers the last row. Shows count, **Move**, **Add tag**, **Remove tag**, **Delete**, and **Done**. All actions ≥44×44px; the bar must stay inside its pane and reposition on `folionote-layout-shift`.
- **Destructive actions:** deleting active notes moves them to Trash, which is recoverable for 30 days in DragoNote. Act immediately, clear selection for succeeded rows, and show an Undo status: "Moved 12 notes to Trash · Undo" (keep it available long enough to read and act; 10 seconds or until navigation). Do not add a confirmation dialog to a reversible Trash move. [HIG · Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts), [Carbon · Modal](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines)
- **Irreversible bulk actions** (permanent delete from Trash, or removing a note from shared access) use a modal sheet: title **"Delete 12 notes permanently?"**, body "These notes and their ink will be permanently deleted. This can't be undone.", **Cancel** focused by default, danger button **"Delete 12 notes permanently"**. Name the count and scope; never say "Are you sure?". [Carbon · Modal](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines)
- **Partial failure:** keep failed rows selected and marked with an icon + text ("4 notes weren't moved"); inline status offers **Retry failed**. Do not clear the whole selection.

## States

| State | What stays on screen | Copy | Recovery |
|---|---|---|---|
| Initial load | Real toolbar/header; skeleton rows matching final row height; `aria-busy="true"` | "Loading notes…" (announced once) | Bounded wait (~10s), then error |
| Refreshing | Existing rows and scroll/selection preserved; slim progress bar under toolbar | "Updating notes…" | Keep prior data on failure |
| Empty notebook | Toolbar + create actions; no confusing filter chips | "No notes in Biology 201 yet" — "Type, write with Apple Pencil, or import a PDF." | **New note** (primary), **Scan a page**, **Import file** |
| No results | Search field + query + filter chips + "Clear all" | "No notes match 'mitosis' in Biology 201" | **Clear search**, **Clear filters**, or widen scope |
| Initial error | Toolbar/header; inline error panel in table region with icon | "Couldn't load notes from this device. Your other notebooks are unaffected." | **Retry**; error announced via `role="alert"` |
| Refresh error | Last loaded rows remain | "Couldn't refresh notes. Showing the list from 10:42." | **Retry**; dismiss |
| Multi-select edge | Selected note leaves the filter or is deleted elsewhere | "2 selected notes no longer match this filter." | Keep selection or clear it explicitly |

Offline is not an error in DragoNote: rows render from local data; the Sync status column distinguishes "Synced", "Waiting to sync", "Syncing…", "Sync failed" (local edits safe), and "Local only" with text and icon, never color alone.

## Accessibility and keyboard

- **Semantics:** native `<table>` with a `<caption>` ("Notes in Biology 201, 312 notes, sorted by Updated newest first"); `<th scope="col">`; `aria-sort` on the active header; detail row in the same table; valid row/column structure after expansion. Native table semantics beat ARIA grid patching. [WCAG 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html), [Carbon · Data table accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/accessibility)
- **Names:** row checkbox "Select 'Lecture 4 — Mitosis'"; header checkbox "Select all notes on this page"; overflow "More actions for 'Lecture 4 — Mitosis'"; expand "Show details for 'Lecture 4 — Mitosis'". Icons are hidden from assistive tech; text carries meaning.
- **Vocabulary:** announce result counts, selection changes, and bulk results in a polite live region, debounced so typing in search does not flood announcements. [WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)
- **Keyboard:** Tab order is toolbar → filter chips → header sort buttons → each row's checkbox, title link, expand, overflow. `/` focuses search; Escape clears search (or exits compact selection mode if focus is in the table); Enter opens the focused row's primary action. If arrow-key cell navigation is added later, implement the full ARIA grid pattern and test it; do not fake a spreadsheet with partial key handling. [WCAG 2.1.1](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)
- **Sticky header:** sticks to the top of the scroll container directly under the toolbar with a hairline/shadow when stuck; `scroll-padding-top` equals header height so focused rows are never hidden; z-index below popovers/sheets.
- **Zoom and reflow:** container queries switch to medium/compact at 200% text and narrow widths, so there is no page-level horizontal scroll at 320px/400% zoom. Test long titles, Spanish strings (+30–100%), and 200% text. [WCAG 1.4.10](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)
- **Targets, color, contrast:** all touch controls ≥44×44px (WCAG 2.5.8's 24px is a floor, not a goal); text ≥4.5:1 and icons/state boundaries ≥3:1; selection uses checkbox + checkmark + tint, not color alone. [WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html), [WCAG 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)

## Why this answer follows the skill

- **Diagnose before prescribing:** the decision names the user goal (compare, sort, bulk-organize notes), context (iPad split view + desktop web, touch/Pencil + pointer), and constraints (DragoNote 44px, pane awareness, Trash recovery).
- **One recommended path, with the tradeoff stated:** priority columns + expandable detail + compact list; the cost is one extra tap for P2 values in narrower panes, and compact view gives up cross-row comparison.
- **Precedence ladder applied:** accessibility floor (reflow, semantics, 44px, contrast) → iPad platform behavior (split-view adaptation, sheets, undo-friendly alerts) → DragoNote invariants (44px, `folionote-layout-shift`, Trash + Undo, tabular numerals, no browser dialogs) → cross-system consensus → borrowed Carbon data-table structure with density adapted, not its visual skin.
- **Behavior, not just appearance:** sort/filter persistence, selection scope, undo vs confirmation, partial failure, and loading/empty/error states are all specified with copy.

## Acceptance checks

- [ ] Wide (≥1024px), medium (600–1023px), and compact (<600px) panes each render the specified presentation via container queries; no page-level horizontal scroll at 320px or 400% zoom.
- [ ] All 12 fields are reachable at every width (visible column or detail row/sheet); nothing essential is hidden behind an unlabeled ellipsis.
- [ ] Touch targets (checkbox, expand, overflow, header sort, batch bar) measure ≥44×44px on iPad; desktop dense mode stays ≥24px with spacing and keeps keyboard focus visible.
- [ ] Sticky header stays under the toolbar, never covers focused rows, and sits below sheet/popover layers.
- [ ] Active sort is visible as text/icon and exposed via `aria-sort`; active filters are removable chips with "Clear all"; result count reflects filters.
- [ ] Header checkbox tri-state works; select-all scope (page vs all matching) is stated; selection survives refresh/resize; compact selection works without long-press.
- [ ] Delete moves notes to Trash with Undo and no confirmation; permanent bulk delete uses a named, counted, irreversible confirmation with Cancel focused.
- [ ] Loading skeleton matches row heights; refresh keeps rows/selection; empty, no-results, error, partial-failure, and offline states show the copy and recovery above.
- [ ] VoiceOver reads caption, headers, sort state, row names, detail expansion, and live result/selection announcements in order.
- [ ] Tab order reaches toolbar, filters, sort buttons, row controls; Escape and `/` shortcuts work; focus is never trapped.

## Manual / device checks

- [ ] Run on iPad in Split View at narrow width, rotate, drag the divider across 600px and 1024px; confirm rows rebuild without losing scroll, selection, or expanded rows.
- [ ] VoiceOver pass on the wide table and the compact list; confirm expand/collapse and bulk-action result announcements.
- [ ] Select 50 rows, delete, and Undo before and after the status times out; confirm Trash shows the notes.
- [ ] Raise text size/zoom to 200% and switch to Spanish; confirm chips, dates, and batch bar wrap without clipping.

## Sources

- [Carbon · Data table](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines) · [Carbon · Data table accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/accessibility) · [Carbon · Modal](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines) · [Carbon · Empty states](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states)
- [HIG · Layout](https://developer.apple.com/design/human-interface-guidelines/layout) · [HIG · Split views](https://developer.apple.com/design/human-interface-guidelines/split-views) · [HIG · Lists and tables](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables) · [HIG · Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts)
- [M3 · Breakpoints](https://m3.material.io/foundations/layout/breakpoints/overview) · [M3 · Canonical layouts](https://m3.material.io/foundations/layout/canonical-examples/overview) · [M3 · Density](https://m3.material.io/foundations/layout/grids-spacing/density)
- [WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) · [WCAG 1.4.10](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) · [WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) · [WCAG 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- DragoNote `AGENTS.md` / `UX_GUIDELINES.md` — 44×44 touch minimum, Tabular numerals, Trash (30 days) + Restore Undo, pane-aware floating surfaces, no `window.alert`.
