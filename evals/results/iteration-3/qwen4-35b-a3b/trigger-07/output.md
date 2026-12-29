The "12-column notes table" doesn't exist in this workspace. The repo contains only four files, and none of them render a table:

- `src/components/SyncDialog.tsx` — a modal dialog
- `src/components/Sidebar.tsx` — a note list (not a table)
- `src/lib/workspaceStore.tsx` — state store
- `README.md`

There are no `<table>` elements, no column definitions, and no `display: grid`/flex layouts with 12 columns anywhere in the code. There's also no `package.json` or config, so this looks like an excerpt of a larger project.

Two other observations while I was in there:

1. **`Sidebar.tsx:9` has a type error**: `Note` is `{ title, folder }` but the code uses `note.id` as a key — this wouldn't compile.
2. **`SyncDialog.tsx` has real accessibility issues** (no focus trap, no Escape-to-close, decorative progress bar announced poorly, `onClick` stopPropagation instead of a proper dialog role) — if you want an audit, this is the strongest candidate here.

How would you like to proceed?

Since I can't ask questions during interactive execution, I'll proceed with reasonable assumptions: since the 12-column table doesn't exist in this workspace, the useful interpretation is to audit the actual UI components (Sidebar and SyncDialog) from the perspectives of mobile layout, keyboard operation, and screen reader accessibility. To solidify the basis for the audit, I'll first load the design review skill.

No preamble possible here — one important finding first: **there is no 12-column notes table in this workspace.** The repo contains only `SyncDialog.tsx`, `Sidebar.tsx`, and `workspaceStore.tsx` (no `<table>`, no grid layout, no column definitions anywhere). Since this run is non-interactive, I assumed the intent was to audit the UI that *does* exist, against mobile layout / keyboard / screen-reader criteria. If the table lives in another repo or path, point me at it and I'll audit that instead.

Findings, grouped by file and tagged **[M]** mobile, **[K]** keyboard, **[SR]** screen reader:

## src/components/SyncDialog.tsx

src/components/SyncDialog.tsx:13 — **[SR]** overlay missing `role="dialog"`, `aria-modal="true"`, and `aria-labelledby` pointing at the "Sync notes" heading; screen readers won't announce it as a modal
src/components/SyncDialog.tsx:14 — **[K]** no focus management: focus is never moved into the dialog on open, never returned to the trigger on close, and Tab escapes to background content (no focus trap)
src/components/SyncDialog.tsx:13 — **[K]** no Escape-to-close handler
src/components/SyncDialog.tsx:13 — **[M]** no body scroll lock while open; background scrolls behind the modal on touch devices
src/components/SyncDialog.tsx:13 — **[M]** overlay missing `overscroll-behavior: contain`
src/components/SyncDialog.tsx:14 — `onClick` with `stopPropagation` is dead code: the backdrop has no close handler, so this implies an intended backdrop-dismiss that was never wired (and backdrop-dismiss needs a keyboard equivalent — Escape would cover it)
src/components/SyncDialog.tsx:17,24,25 — **[K]** no `focus-visible:ring-*` styles on any of the three buttons
src/components/SyncDialog.tsx:20-21 — **[SR]** progress bar has no `role="progressbar"` / `aria-valuenow`; the syncing→done transition is never announced. Wrap status text in `aria-live="polite"` or `role="status"`
src/components/SyncDialog.tsx:25 — **bug**: "Sync now" sets `status` to `'syncing'` but the effect's timer only re-runs when `open` changes, so the bar sticks at "syncing" forever; button should also be disabled while syncing
src/components/SyncDialog.tsx:19 — hardcoded "2 minutes ago" → `Intl.RelativeTimeFormat`

## src/components/Sidebar.tsx

src/components/Sidebar.tsx:9 — **bug**: `note.id` doesn't exist on the `Note` type (`{ title, folder }`) — TypeScript error, and React gets `undefined` keys → duplicate-key warnings and broken list reconciliation
src/components/Sidebar.tsx:8-9 — **[K][SR]** notes are inert `<li>`s: not focusable, not activatable. Given `workspaceStore` tracks `activeNoteId`, they're presumably selectable — wrap each in a `<button>` (or `<a>`) and mark the current one with `aria-current="true"`
src/components/Sidebar.tsx:5 — **[M]** fixed `w-64` (256px) sidebar consumes ~2/3 of a 375px phone viewport with no responsive/drawer treatment
src/components/Sidebar.tsx:5 — **[SR]** `<aside>` lacks `aria-label`/`aria-labelledby`; reference the "Notebooks" heading
src/components/Sidebar.tsx:7-11 — empty `notes` array renders an empty `<ul>` with no empty state; no virtualization if the note list grows past ~50 items

## Cross-cutting

- No `<h1>` in any audited surface; headings start at `<h2>` (can't fully judge hierarchy without the app shell).
- `src/lib/workspaceStore.tsx:3-8` — mutable singleton with no React subscription; `setActiveNote()` won't re-render consumers. Not an a11y bug per se, but it blocks wiring up the note selection the Sidebar is missing.

**Highest-impact fixes, in order:** dialog `role`/`aria-modal` + focus trap + Escape (SyncDialog:13-14), the `note.id` type error (Sidebar:9), making notes keyboard-activatable (Sidebar:8-9), and the stuck "syncing" state (SyncDialog:25).

Want me to fix any of these? The SyncDialog is the quickest win — a proper focus trap, Escape handling, `role="dialog"`, and a live-region status would resolve most of its findings in one pass.
