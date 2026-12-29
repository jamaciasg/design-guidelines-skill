# Illustrative profile: dense web admin

**Illustrative profile — adapt to your product.** This is generic MIT-licensed example content written in the style of the skill's house profile. It is not official guidance from IBM Carbon, Atlassian, Microsoft Fluent, Apple, or Google Material, and it is not tied to any real product. Replace every house recommendation with your product's real invariants and live repo docs.

**Snapshot:** 2026-12-28. Labels: **Platform** = target-platform convention for the web app (WCAG as floor; Fluent/Carbon/Atlassian as cited references), **Consensus** = cross-system agreement, **House** = this example's recommendation.

## Product context

- Desktop-browser B2B admin console for managing records, users, roles, and settings at scale.
- Primary input is mouse plus keyboard; power users repeat dense workflows daily. Touch laptops and narrow windows are supported but secondary.
- Large data tables, filters, saved views, bulk changes, permission-gated actions, audit history.
- Design character: efficient, predictable, scannable, calm under error, never decorative at the expense of density.

## Canonical documents to consult at review time

- `DESIGN_SYSTEM.md` and token files — density, spacing, color roles, type scale.
- Table, filter bar, permission, and audit-log component docs.
- Role and permission matrix — single source of truth for what each role may see and do.
- Web accessibility conformance statement / audit scope, if one exists.

## Hard invariants

### Density and target sizes

- **Consensus / Platform:** WCAG 2.2 AA sets a **24×24 CSS px** minimum target (2.5.8), with a spacing exception. This is a floor, not a comfort goal. ([WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html))
- **House:** default row height and compact control height is **32px** for pointer-driven tables, toolbars, and pagination. Keep toolbar, batch bar, row, and pagination heights on the same rhythm so columns and controls stay aligned.
- **House:** a **24px** icon-only hit target is permitted only in the compact density tier, only for fine pointers, and only when the spacing exception in 2.5.8 is satisfied (the target does not overlap neighbors and sits in a sufficiently spaced row/toolbar). Never use 24px as the default for primary or destructive actions.
- **House:** on coarse-pointer devices (`@media (pointer: coarse)`), in mobile drawers, and on any control likely to be tapped, expand targets to **44×44 CSS px** without changing the visual glyph size. Touch comfort outranks density.
- **Platform:** Carbon documents five data-table row sizes (extra-small through extra-large) and requires header, rows, toolbar, batch bar, and pagination to match; Apple's 44×44 pt baseline applies to touch platforms, not as a desktop web rule. ([Carbon · Data table](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines), [HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons))
- **Density reference:** align base spacing to an 8px unit and use a compact type scale; this is borrowing Carbon's 2x Grid and productive typography approach, not copying its skin. ([Carbon · 2x Grid](https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview), [Carbon · Typography](https://www.carbondesignsystem.com/building-blocks/foundations/typography/overview))

### Keyboard, pointer, and focus

- **Consensus:** every action is reachable and operable by keyboard; DOM/tab order is logical; never use positive `tabindex`. Focus is visible, high-contrast, and not hidden behind sticky headers, footers, or overlays. ([Fluent · Accessibility](https://fluent2.microsoft.design/accessibility/), [WCAG 2.4.7](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html), [WCAG 2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html))
- **House:** provide a documented shortcut map for high-frequency actions (search, create, save, edit, next/previous row, select, clear selection). Single-key shortcuts are disabled while focus is in a text field or when a modifier is held. Show shortcut hints in menus and tooltips.
- **Consensus:** modals move focus inside, trap it, close on Escape when dismissible, and restore focus to the invoking control. Status updates are announced through live regions and never steal focus. ([Atlassian · Modal dialog](https://atlassian.design/components/modal-dialog/usage), [WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html))
- **House:** custom grids, menus, and listboxes use documented composite-widget keyboard behavior (arrow keys, Home/End, type-ahead where useful) and roving tabindex; no invisible focus stops.

### Data tables

- **Consensus:** use semantic table markup (native `<table>` or a documented accessible grid pattern) with header associations; sortable headers expose `aria-sort` and show a visible sort indicator that is not color-only. ([Carbon · Data table accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/accessibility))
- **Consensus:** the table toolbar holds search, filters, view settings, and the primary create action with a clear hierarchy. Only add sorting, column settings, or export when the task needs them. ([Carbon · Data table](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines))
- **House:** numbers are right-aligned with tabular numerals; text is left-aligned; units live in headers. Long values truncate only with a way to reveal the full value (tooltip, detail panel, or expandable row).
- **Consensus:** progressive disclosure beats hiding essential values. Use a row detail panel or expandable row for secondary fields rather than an ellipsis with no access. ([Carbon · Data table](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines))
- **House:** row selection uses persistent checkboxes; the header checkbox shows indeterminate and select-all-page states; if selection spans pages, say so. Row highlight is never the only selected marker.

### Filters, search, and saved views

- **Consensus:** show active filters as removable chips or tokens, always include Clear all, and display the result count. Preserve filters through pagination, sorting, and detail navigation. ([Carbon · Data table](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines))
- **House:** mirror filter, search, sort, and pagination state in the URL so views are shareable and survive refresh. Distinguish free-text search from structured filters and state the search scope ("Searching 1,240 customers").
- **House:** saved views are named, shareable, and show whether they are personal or shared; changing a view never silently overwrites the default view.
- **Consensus:** no-results states name the active filters/search and offer Clear filters; they are distinct from first-use empty states and load errors. ([Carbon · Empty states](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states))

### Bulk actions

- **House:** a batch bar appears only when selection is non-empty and always shows the selected count. Actions name the scope: "Archive 12 selected" or "Change role for all 418 matching".
- **Consensus:** destructive or high-impact bulk actions require confirmation that states the affected count and whether the scope is selected items or all matching items. Offer an explicit "Select all matching" step instead of assuming it. ([Carbon · Data table](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines))
- **House:** reversible bulk actions (archive, unassign, change status) apply immediately with an Undo action and a visible undo window. Irreversible bulk actions (delete, purge, revoke) confirm first, use danger styling, and never make the destructive button the default focus.
- **House:** if selection is lost after a refresh or filter change, say so before it happens or preserve selection intentionally; never leave a stale count in the batch bar.

### Permissions and role states

- **House:** define one gating model: hidden when a role can never use the object, disabled with a reason when the action exists but is unavailable in this state, read-only when the user can view but not edit.
- **House:** permission-denied states explain what is missing, which role grants it, and how to request access; never show a bare "403". Do not render actions that will only fail on submit.
- **House:** role and permission changes are security-sensitive. Show a diff of what the role gains or loses and the affected users or resources; confirm before applying; record the change in the audit log.
- **House:** read-only screens remove or disable edit affordances consistently and label the mode near the page title; do not rely on tooltips alone on touch-capable layouts.
- **Consensus:** error and permission messages use plain language, explain impact, and give a next step; status is never color-only. ([WCAG 3.3.1](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html))

### Destructive actions: confirmation and undo

- **Consensus:** use confirmation for irreversible or high-impact actions in a modal dialog with a clear title and specific destructive label; keep modals for short, non-frequent tasks. ([Carbon · Modal](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines), [Fluent · Dialog](https://fluent2.microsoft.design/components/web/react/core/dialog/usage), [Atlassian · Modal dialog](https://atlassian.design/components/modal-dialog/usage))
- **Consensus:** toasts are for brief status and non-critical confirmation, not for errors or decisions requiring action. ([Fluent · Toast](https://fluent2.microsoft.design/components/web/react/core/toast/usage))
- **House escalation:**
  1. Common reversible action (archive, disable, change owner, move) → act immediately, show a toast with Undo and a 10-second minimum window.
  2. Disruptive or bulk reversible action → act with inline status plus Undo if technically safe; otherwise confirm with count and scope.
  3. Irreversible or high-impact action (permanent delete, purge, export and delete, revoke admin) → confirm first; name objects/count/scope; state permanence.
  4. Highest-risk permanent deletion of an entire workspace or tenant → require typing the object name to enable the destructive button.
- **House:** confirmations never use "Are you sure?" or "Yes/No". The safe action is "Cancel"; the destructive action repeats the verb and object ("Delete 12 records permanently"). A destructive action is never focused by default.

### Virtualized lists and tables

- **House:** virtualize only when measured need justifies it (for example, hundreds of rows or janky rendering); small tables stay in the DOM for simplicity and native find-in-page.
- **House:** virtualized rows keep stable heights and accessible roles. Sorting or filtering announces the new result count; refreshing keeps existing rows visible without losing scroll or selection. ([WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html))
- **House:** keyboard navigation to an off-screen row scrolls it into view and moves focus there; do not allow focus to land on an unrendered row. Document any row-count or cell-reading limits for screen-reader users and test browse mode.
- **House:** virtualization must not break sticky headers, column alignment, row actions, or the batch bar; test with long text, localization, and 200% zoom.

### Responsive collapse

- **House:** each table chooses an explicit narrow-width strategy: contained horizontal scroll with a sticky key column, priority columns plus detail panel, card/list transformation, user-controlled column visibility, or row drill-down. Never create page-level horizontal scroll. ([Carbon · Data table](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines))
- **House:** the sidebar collapses to an icon rail or overlay drawer; primary filters collapse into a "Filters (2 active)" sheet or popover with a visible trigger; the batch bar stays reachable and does not cover the last row or pagination.
- **House:** reference web size classes rather than inventing breakpoints: Fluent's responsive size classes (small through xxx-large) or Material's compact/medium/expanded/large/extra-large window classes; pick one and document it. ([Fluent · Layout](https://fluent2.microsoft.design/layout/), [M3 · Breakpoints](https://m3.material.io/foundations/layout/breakpoints/overview), [Atlassian · Grid](https://atlassian.design/foundations/grid))
- **Platform:** content reflows without loss at 320 CSS px width and 400% zoom; text resizes to 200% without clipping; orientation is not restricted unless essential. ([WCAG · Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html), [WCAG · Orientation](https://www.w3.org/WAI/WCAG22/Understanding/orientation.html))

### Accessibility and states

- **Platform:** WCAG 2.2 AA is the non-negotiable baseline: 4.5:1 text contrast, 3:1 for large text and meaningful UI components, visible focus, keyboard operability, status announcements, accessible names for icon-only controls, and no color-only meaning. ([WCAG · Contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [WCAG · Non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html), [WCAG · Use of color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html))
- **House:** every table and panel defines loading (skeleton rows matching final height), refresh (keep rows and a subtle busy indicator), first-use empty, no-results, error with Retry, and partial-failure (mark failed rows or exports) states. Preserve toolbar layout to prevent shift. ([Carbon · Empty states](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states), [Fluent · Wait UX](https://fluent2.microsoft.design/wait-ux/))
- **House:** waits under about one second show no spinner; longer waits show a labeled progress indicator and keep the rest of the page usable. ([Fluent · Wait UX](https://fluent2.microsoft.design/wait-ux/))

### Motion

- **House:** productive, low-distance motion only; no decorative bounce, parallax, or stagger in tables. Hover/press feedback is immediate; overlays use short fades; row updates do not animate layout in a way that moves the target under the pointer.
- **Consensus:** honor `prefers-reduced-motion` with instant or opacity-only alternatives; never convey state or status through motion alone. ([Carbon · Motion](https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview), [WCAG · Pause, stop, hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html))
- **House:** loading indicators do not flash for sub-second waits and never loop distractingly. ([Fluent · Wait UX](https://fluent2.microsoft.design/wait-ux/))

### AI features in admin flows

- **House:** follow the autonomy ladder in `ai-interaction.md`. In this profile, AI defaults to **suggest** or **draft**; it never executes destructive, bulk, or permission-changing actions without explicit preview and confirmation.
- **House:** label AI involvement at the point of use; show the data used and the limits; let people edit, dismiss, regenerate, and undo; keep a non-AI path for every core task. ([HIG · Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai), [Fluent · Responsible AI](https://fluent2.microsoft.design/responsible-AI/))
- **House:** AI-generated filters, summaries, or role suggestions are drafts until applied; show which records or roles are affected before applying.

## Precedence and borrowed-pattern notes

- **Accessibility outranks density.** If a compact 24px control cannot meet WCAG spacing or focus visibility, it moves to 32px or larger.
- **Touch overrides density locally.** Coarse-pointer surfaces get 44×44 targets; do not shrink them back to fit a desktop grid.
- **Carbon and Atlassian are behavior references** for dense tables, bulk actions, and modals; do not copy their visual skin, and do not adapt Atlassian text or assets (check its license before reusing anything). ([Carbon · Data table](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines), [Atlassian · Modal dialog](https://atlassian.design/components/modal-dialog/usage))
- **Material's 48dp targets** apply to Material/Android surfaces; they are not a web-admin requirement. Apple HIG's 44pt applies to iPadOS touch, not desktop pointer controls.
- **Repo documents win over this snapshot.** If the product's design system or permission model differs, follow the live repo and update the profile.

## Review workflow

1. Identify whether the change touches density/targets, table behavior, filters, bulk actions, permissions, destructive flows, virtualization, or responsive collapse.
2. Inspect the real component and data states; review with the keyboard only, then with zoom at 200%.
3. Cite the invariant and label evidence (Platform / Consensus / House); note borrowed patterns explicitly.
4. Prefer existing table, filter, dialog, and toast components; keep diffs scoped.

## Manual checks to flag

- [ ] Complete a representative admin task using only the keyboard: skip to content, filter, sort, select rows, open a dialog, confirm, and return focus.
- [ ] Screen-reader pass on the table header, sort state, selection count, batch bar, and toast announcement (NVDA/JAWS on Windows, VoiceOver on macOS).
- [ ] 200% text zoom and 400% browser zoom at 320px-equivalent width: no clipped labels, hidden actions, or page-level horizontal scroll.
- [ ] Coarse-pointer/touch-laptop check: 44px targets on toolbar, pagination, row actions, and close buttons.
- [ ] Virtualized table with a large dataset: off-screen row focus, scroll restoration, selection persistence, and row count announcement.
- [ ] Destructive bulk action: confirmation shows count and scope; Undo window is usable; permission-denied state explains the next step.

## Source overlap

This illustrative profile is original MIT-licensed example content that follows the structure of the skill's house profile and links to official pages from Carbon, Atlassian, Fluent, Material, Apple HIG, and WCAG. It is not official guidance from any of those systems and contains no user data or secrets.
