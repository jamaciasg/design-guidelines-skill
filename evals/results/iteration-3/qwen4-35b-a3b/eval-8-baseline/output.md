# DragoNote Notes Table — Responsive Design Spec

## 1. Column inventory & priority

Proposed 12 columns, ranked so narrower tiers can drop from the bottom:

| # | Column | Width behavior | Tier A | Tier B | Tier C |
|---|--------|----------------|--------|--------|--------|
| 1 | Select (checkbox) | fixed 44–48px, sticky-left | ✅ | ✅ | ✅ (card checkbox) |
| 2 | Title | flexible, truncate w/ tooltip | ✅ | ✅ | ✅ (card title) |
| 3 | Preview/excerpt | flexible, 1-line clamp | ✅ | — (inline under title) | — |
| 4 | Tags | flexible, max 3 chips + "+n" | ✅ | ✅ | ✅ (max 2) |
| 5 | Sync status | fixed ~110px, icon + label | ✅ | ✅ | ✅ (icon only + a11y label) |
| 6 | Last edited | fixed ~120px, relative ("2h ago") + tooltip for absolute | ✅ | ✅ | ✅ |
| 7 | Word count | fixed ~80px, right-aligned, tabular numerals | ✅ | — | — (in row detail) |
| 8 | Notebook/folder | fixed ~140px | ✅ | — | — |
| 9 | Created | fixed ~110px | ✅ | — | — |
| 10 | Pinned/star | fixed 40px | ✅ | ✅ | ✅ (inline in card) |
| 11 | Owner/collaborators | fixed ~120px, avatar stack | ✅ | — | — |
| 12 | Row actions (⋯ menu) | fixed 44px, sticky-right | ✅ | ✅ | ✅ (long-press / ⋯) |

Rules:
- **Never hide columns 1, 2, 5, 6.** They're the scan-critical set (selection, identity, health, recency).
- Dropped columns degrade gracefully: in Tier B they appear as a secondary muted line under the title; in Tier C inside the card or an expanded row.
- A **column visibility menu** (desktop) lets users toggle 3, 7–11 on/off; preference persists per user. Horizontal scroll is a fallback, not the strategy — if it's needed at Tier A, the tier thresholds are wrong.
- Sticky header always; sticky checkbox + title columns when horizontal scroll is possible.

## 2. Responsive tiers — drive off the container, not the viewport

iPad Split View / Stage Manager resize the app window **without changing the viewport**, and iPadOS 26 freeform windows make viewport media queries unreliable. Use **container queries** (or a ResizeObserver-driven width class) on the table's wrapper.

| Tier | Container width | Layout | Notes |
|------|----------------|--------|-------|
| **A — Full table** | ≥ 1024px | All 12 columns (or user's visible set) | Desktop web; iPad Pro 12.9"/13" landscape full screen (~1024–1366pt) |
| **B — Condensed table** | 640–1023px | ~7 columns; preview/secondary data inline under title | iPad 11" portrait (834pt); iPad landscape in ½ Split View (~507–683pt) |
| **C — Cards** | < 640px | Card list, checkbox top-left, swipe-left for quick actions | iPad ⅓ Split View, Slide Over, Stage Manager narrow windows |

Tier-specific ergonomics:
- **Row height:** 40–44px desktop; **52–56pt on touch** (iPad). All touch targets ≥ 44×44pt — extend the checkbox hit area beyond the visual box.
- **Sort/filter toolbar:** icon+label buttons on desktop; icons with labels hidden behind an overflow menu on Tier B/C.
- **Typography:** title 15–16px semibold everywhere; metadata 12–13px muted. Respect user zoom / iPad accessibility text sizes — if text forces wrapping, drop to the next tier rather than clipping.
- **iPad pointer:** hover-revealed row actions become always-visible ⋯ on coarse pointers; support leading swipe (select) / trailing swipe (delete) as an accelerator, never as the only path.

## 3. Selection & bulk actions

**Entry points**
- Checkbox column is always present (Tier A/B); on Tier C each card has one.
- Desktop: `⌘/Ctrl+A` selects all in current filter, `Esc` clears, arrow keys move focus, `Space` toggles the focused row.
- iPad: a **"Select" toggle** in the toolbar enters selection mode; in that mode a tap toggles the checkbox instead of opening the note, and long-press offers "Select" from the context menu. This avoids the tap-vs-select ambiguity without requiring long-press for every action.

**Select-all semantics (the part teams get wrong)**
- Header checkbox = indeterminate/tri-state; selects the current page.
- When the filtered result exceeds the page size, show an explicit affordance: *"50 selected on this page — Select all 214 notes matching this filter."* Bulk actions then operate on the full filtered set, resolved server-side.
- Selection survives filter/sort changes and pagination; show a persistent count chip ("214 selected").

**Bulk action bar**
- Desktop: replaces the toolbar row (or docks at top) when count > 0: `N selected · Clear · Move to… · Tag… · Export · Pin/Unpin · Delete`.
- iPad: floating bar anchored above the bottom safe area (and above the keyboard if a search field is focused).
- **Delete:** confirm dialog for ≤ 50 items; for larger sets run an async job with a progress indicator and an **8–10s undo toast** either way. Never block the UI on a 1,000-row delete.
- **Tag/move:** same sheet as the single-note action, applied to the selection; optimistic UI with rollback on failure.
- Clear selection: "Clear", `Esc`, or tapping empty space.

## 4. States

**Row-level sync status** (icon + text, never color alone):
- ✅ Synced · 🔄 Syncing (spinner) · ☁️ Offline/pending · ⚠️ Sync failed → per-row "Retry" in the ⋯ menu; a global banner appears if ≥ 1 row is stuck.

**Empty**
- *No notes ever:* illustration + "Create your first note" + "Import notes" — not a table.
- *No results for filter:* "No notes match these filters" + one-tap "Clear filters". Keep the toolbar and selection bar visible.

**Loading**
- First load: skeleton table — real header + 8–10 shimmering rows matching Tier column layout (skeletons must respect the tier, or layout shift is jarring).
- Re-fetch/pagination: keep existing rows, show a thin progress bar under the header (stale-while-revalidate); selection state is preserved across refreshes.
- Virtualize the body past ~200 rows; paginate or infinite-scroll with a "load more" sentinel on touch.

**Error**
- Total failure: error panel in the table body with the failed reason + "Retry"; never a blank table.
- Partial failure (data loads, sync status doesn't): render rows with a dismissible banner "Sync status unavailable — Retry".
- Offline: persistent banner "Offline — changes will sync when you reconnect"; sync column shows pending state, edits queue locally.

## 5. Guardrails

- `role="grid"` semantics, `aria-sort` on sortable headers, every checkbox labeled ("Select note: {title}"), visible focus rings, `prefers-reduced-motion` for shimmer/spinners.
- Column config, density, and sort persist per user; defaults favor Tier A scanability (title, tags, sync, last edited).
- Test matrix: iPad 11" & 13" × {full screen, ½ Split, ⅓ Split, Stage Manager} + desktop 1280/1440/1920 + 200% browser zoom. The ⅓-Split case is where Tier B designs usually break — verify it lands in Tier C.
