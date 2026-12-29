Before the audit, I searched the workspace — and here's the issue: **there is no 12-column notes table in this project.**

What's actually in `/private/var/folders/.../dg-trigger-WkhLP6`:

- `src/components/Sidebar.tsx` — a notebooks list (`<aside>` + `<ul>`), no table markup
- `src/components/SyncDialog.tsx` — a small sync dialog
- `src/lib/workspaceStore.tsx` — a mutable state singleton

A grep for `table|Table|grid|column` returns zero matches anywhere in the repo.

While I was in there, I did spot some real problems worth flagging (though not what you asked about):

1. **`Sidebar.tsx:9` uses `note.id`, but the `Note` interface (line 1) has no `id`** — this is a TypeScript compile error.
2. **`SyncDialog.tsx` has genuine accessibility gaps**: no `role="dialog"`/`aria-modal`, no focus trap, no Escape-to-close, the progress bar isn't announced (`aria-live`/`role="status"` missing), and the overlay has no click-to-dismiss handler (the `stopPropagation` at line 14 guards a close that's never wired up).

How would you like to proceed?

Since this is a non-interactive execution, I'll make a reasonable assumption and state it explicitly: **since the 12-column notes table doesn't exist in this workspace, I'll audit what actually exists**—the `Sidebar` and `SyncDialog` components. That's the user-facing surface where the requested aspects (mobile layout, keyboard, screen reader) can be assessed.

To properly ground the audit, I'll load the design/a11y skills.

The skill directs me to the accessibility topic guide for audits. Let me load it plus the overlays guide (SyncDialog is a dialog) and the review template.

The skill's template folder isn't included in this snapshot, but the accessibility topic has its own detection result format, and that's sufficient. Since the requested table doesn't exist yet, I'll also grab the guides on data-dense UI and adaptive layout, so I can provide solid guidance for the sidebar and the future table.

I have everything needed. Here's the audit.

---

# Accessibility audit — notes workspace

**Stated assumption (non-interactive run):** You asked about a "12-column notes table," but **no table exists in this workspace** — `grep` for `table|grid|column` returns zero matches. The repo contains only `Sidebar.tsx`, `SyncDialog.tsx`, and `workspaceStore.tsx` (no app shell, `package.json`, or entry point). I audited the two UI components that do exist, across your three axes. A compact checklist for the future 12-column table is at the end.

**Method:** Static code review only. No build/typecheck tooling present, so findings are evidence-based but unverified against a live render — see "Not verified" at the bottom.

---

## 🔴 Blockers

### B1. `SyncDialog` has no dialog semantics, focus management, or Escape — keyboard and screen-reader users are effectively locked out
**Evidence:** `src/components/SyncDialog.tsx:12–27` — plain `<div>`s; no `role="dialog"`, `aria-modal="true"`, `aria-labelledby`.
**Impact:** Screen readers announce it as generic content, not a dialog — users don't know a modal opened, and background content remains reachable (not inert). Keyboard users can Tab straight out of the dialog into the page behind it (no focus trap), focus never moves into the dialog on open, Escape does nothing, and focus is never restored to the trigger on close (the component returns `null` at line 11 with no trigger reference).
**Rules:** WCAG [4.1.2 Name, Role, Value](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html), [2.4.3 Focus Order](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html), [2.1.1 Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html).
**Fix:** `role="dialog" aria-modal="true" aria-labelledby="sync-title"` on the panel; move focus to the panel (or first control) on open; trap Tab within it; handle Escape → `onClose`; store and restore the trigger element on close. Native `<dialog>`/`showModal()` handles trap + focus return + Escape for free.
**Verify:** Open with Tab only — focus must cycle inside; press Escape — dialog closes and focus returns to the trigger; open VoiceOver/NVDA — "Sync notes, dialog" announced and background unreachable.

### B2. Notes are not operable at all — no keyboard (or pointer) path to open a note
**Evidence:** `src/components/Sidebar.tsx:7–11` — notes render as plain `<li>` with no button/link; `setActiveNote` exists in `workspaceStore.tsx:5` but **nothing in the repo ever calls it**.
**Impact:** In a notes app, the core task (open a note) is impossible for every input method. The `activeNoteId` store proves selection was intended but never wired.
**Rules:** WCAG [2.1.1 Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html); list-detail [HIG · Split views](https://developer.apple.com/design/human-interface-guidelines/split-views).
**Fix:** Render each note as a `<button>` (or link) that calls `setActiveNote(note.id)`; mark the selected one with `aria-current="true"`; keep DOM order = visual order.
**Verify:** Tab reaches each note, Enter/Space selects it, selected state is exposed to AT.

### B3. Build blocker: `note.id` doesn't exist on `Note`
**Evidence:** `Sidebar.tsx:9` uses `note.id`; the interface at `Sidebar.tsx:1` is `{ title: string; folder: string }`.
**Impact:** `tsc` fails; if this ships via a loose pipeline, `key={undefined}` on every row causes React duplicate-key warnings and broken reconciliation (which degrades focus/DOM stability — itself an a11y hazard).
**Fix:** Add `id: string` to `Note` (and ideally render `folder` too — see M3).
**Verify:** `tsc --noEmit` clean.

---

## 🟠 High

### H1. Sync progress is never announced and is encoded by color alone
**Evidence:** `SyncDialog.tsx:20–22` — the bar changes width and color (blue → green) with no text, no `role="status"`/`aria-live`, no `role="progressbar"` semantics.
**Impact:** Screen-reader users get zero feedback that sync started or finished — the dialog's entire purpose is invisible to them. Sighted low-vision/color-blind users can't distinguish states either.
**Rules:** WCAG [4.1.3 Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html), [1.4.1 Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html).
**Fix:** Add a visually-hidden (or visible) `role="status"` region reading "Syncing…" / "Sync complete", plus `role="progressbar"` with `aria-valuetext` on the bar.
**Verify:** With VoiceOver on, trigger a sync — completion is announced without stealing focus.

### H2. "Sync now" strands the dialog in a permanent syncing state
**Evidence:** `SyncDialog.tsx:5–10` — the 1.2 s timer effect depends only on `[open]`; clicking "Sync now" (line 25) calls `setStatus('syncing')` with **no timer**, so status never returns to `done` until the dialog is closed and reopened.
**Impact:** Functional bug that also breaks H1's announcement path — completion never happens, for anyone.
**Fix:** Move the timer into the sync action itself (e.g., a `runSync()` callback used by both the effect and the button), or key the effect on a `syncToken` counter.
**Verify:** Click "Sync now" repeatedly; bar reaches done each time.

### H3. Touch targets below mobile baseline
**Evidence:** `SyncDialog.tsx:17` — close button is `h-6 w-6` = **24×24 px** (exactly the WCAG 2.5.8 AA floor, not a touch goal); `SyncDialog.tsx:24–25` — action buttons are `h-7` = **28 px** tall.
**Impact:** Misses the 44×44 CSS px touch-first baseline (Apple/Fluent/Carbon consensus; WCAG 24×24 is a floor, not a target). On mobile these are hard to hit.
**Fix:** 44×44 minimum hit area for the icon button (keep visual size small via padding, or `min-h-11 min-w-11`); ≥44 px height on action buttons.
**Verify:** Measure rendered boxes at 320 px width; test thumb reach on a real device.

### H4. Fixed widths break reflow at 320 px
**Evidence:** `SyncDialog.tsx:14` — `w-80` (320 px) dialog, fixed, centered; any viewport padding or browser chrome overflows it. `Sidebar.tsx:5` — `w-64` (256 px) fixed sidebar with no collapse/drawer behavior: on a 320 px phone it consumes 80 % of the screen with no way to dismiss it.
**Impact:** WCAG [1.4.10 Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) requires content usable at 320 CSS px without two-dimensional scrolling; the sidebar also traps mobile users in a nav pane with no close control.
**Fix:** Dialog → `w-full max-w-80 mx-4` (or a bottom sheet under ~600 px, per M3 compact-width guidance). Sidebar → collapsible drawer/sheet on compact widths with a visible toggle, or list-detail navigation where the list *is* the mobile screen.
**Verify:** 320 px viewport + 200 % zoom: no horizontal page scroll, sidebar dismissible.

---

## 🟡 Medium

### M1. Backdrop close is half-built (dead code, inconsistent dismissal)
**Evidence:** `SyncDialog.tsx:14` — `onClick={e => e.stopPropagation()}` on the panel, but the overlay (line 13) has **no** click handler. Someone intended backdrop-to-close and never finished it.
**Fix:** Decide: either add `onClick={onClose}` to the overlay (safe here — no unsaved work) or delete the `stopPropagation`. Also mark background content `inert`/`aria-hidden` while open so AT can't reach it.

### M2. No busy state on "Sync now"
**Evidence:** `SyncDialog.tsx:25` — button stays active during sync; repeated clicks are no-ops at best (see H2).
**Fix:** `disabled` while `status === 'syncing'`, or queue/ignore explicitly; expose the busy state via `aria-busy` on the panel.

### M3. Sidebar heading mislabels its content; `folder` data is dropped
**Evidence:** `Sidebar.tsx:6` — heading says "Notebooks" but the list renders note *titles*; `Note.folder` (line 1) is never displayed.
**Impact:** SR users hear a "Notebooks" list containing what are actually notes — a mental-model mismatch; folder context (the only grouping signal) is lost.
**Fix:** Either group by folder (nested lists with headings) or rename the heading; render folder as secondary text.

### M4. No landmark name on the sidebar
**Evidence:** `Sidebar.tsx:5` — `<aside>` with no accessible name; two unnamed `complementary` landmarks would be indistinguishable if the app grows.
**Fix:** `aria-label="Notebooks"` (or `aria-labelledby` pointing at the heading).

---

## ⚪ Low

- **L1.** Empty state: `notes=[]` renders an empty `<ul>` with no message (`Sidebar.tsx:7`). Add "No notes yet — create one" with a next step.
- **L2.** Close button uses the letter "x" as content (`SyncDialog.tsx:17`). The `aria-label="Close"` makes it nameable, but prefer an aria-hidden SVG icon and label "Close dialog".
- **L3.** Heading levels (`h2` with no `h1` in either component) can't be validated — no app shell exists here.

## ✅ Checked and passing

- **Contrast:** `text-gray-500` on white ≈ 4.8:1 and white on `blue-600` ≈ 5.2:1 — both clear 4.5:1 AA for their text sizes. `gray-600` ≈ 7.6:1.
- **Reduced motion:** no animations present, nothing to gate.
- **Close button naming:** `aria-label` present (icon-only buttons are named — good instinct, just improve the label).

## Not verified (static review limits)

No `index.html`, `package.json`, or app shell exists, so I could not verify: `lang` attribute, viewport meta, `h1`/heading hierarchy, `:focus-visible` rendering, actual VoiceOver/NVDA announcement order, or behavior on a physical device. Those need a runnable app or a device pass.

---

## Bonus: checklist for the 12-column table when you build it

Since you asked about a 12-column notes table specifically — 12 columns will never fit a phone. From the data-dense-UI guidance:

1. **Choose an explicit narrow-width strategy** — for notes, "priority columns + detail row/panel" or card transformation beats horizontal scroll; if you scroll, contain it to the table region (never page-level), make the key column sticky, and give the scroll region a label + keyboard scrollability.
2. **Semantic `<table>`** with `<th scope="col">`; `aria-sort` + a visible (non-color) indicator on sorted headers.
3. **Keyboard:** sortable headers, row actions, and any inline cell controls reachable by Tab with visible focus; row selection operable without a pointer.
4. **Touch:** ≥44 px row targets in touch contexts — don't bake desktop density into mobile.
5. **State:** selection and sort never color-only; loading skeletons, empty, no-results, and error states designed; result counts visible.
6. **Test at 320 px and 200 % zoom** with long note titles before shipping.

---

Want me to **apply the fixes**? B1–B3, H1–H4 are all small, surgical changes — I can implement them (including wiring `setActiveNote` into the sidebar) and you'd get a reviewable diff. And if the real 12-column table lives in another repo or branch, point me at it and I'll audit that too.
