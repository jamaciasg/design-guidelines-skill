Reviewed `src/components/SyncDialog.tsx` against WCAG 2.2 AA and cross-system dialog guidance (HIG/Carbon/Fluent/Atlassian consensus). Findings ranked by user impact:

## Blockers

**1. No dialog semantics — screen readers won't announce it as a modal**
- Evidence: L13–14 — plain `<div>`s; no `role="dialog"`, `aria-modal="true"`, or `aria-labelledby` pointing at the `<h2>` (L16). The background page also stays interactive/announced.
- Impact: A screen-reader user gets no indication a modal opened, what it's titled, or that the content behind it is inert. WCAG 4.1.2 / 1.3.1.
- Fix: `role="dialog" aria-modal="true" aria-labelledby="sync-title"` on the panel, `id="sync-title"` on the h2; mark the backdrop/app shell `aria-hidden` (or `inert`) while open.

**2. No focus management — no initial focus, no trap, no restoration, no Escape**
- Evidence: nothing in the file moves focus on open, traps Tab inside, restores focus to the trigger on close, or handles `Escape`. Tab from the dialog lands on background controls behind the overlay.
- Impact: Keyboard users are stranded outside the modal or tabbing through dead background content; Escape does nothing. WCAG 2.4.3, 2.1.1/2.1.2.
- Fix: on open, save `document.activeElement` and focus the dialog (or its close button); trap Tab within the panel; on close, restore focus to the saved element; add a keydown handler for `Escape` → `onClose`.

## High

**3. Sync state is conveyed by color and motion only — never announced, never textual**
- Evidence: L20–22 — the only sync signal is the bar turning from blue (2/3 width) to green (full). No text, no `role="status"`/`aria-live`, no `role="progressbar"` with `aria-valuenow`/`aria-valuetext`.
- Impact: Screen-reader and color-blind users can't tell syncing from done; WCAG 1.4.1 and 4.1.3. Fluent's wait guidance also calls for a labeled `-ing` verb ("Syncing…").
- Fix: add a visible status line ("Syncing…" / "Synced just now") inside a `role="status"` region, and give the bar `role="progressbar"` (omit value if indeterminate, or use `aria-valuetext`).

**4. "Sync now" is broken — the progress bar sticks forever**
- Evidence: L25 sets `status` to `'syncing'`, but the completion timer only exists in the effect keyed on `[open]` (L5–10). After clicking, the bar returns to blue 2/3 and never completes. The button also isn't disabled while syncing, so it can be re-triggered.
- Impact: The primary action appears to hang — a functional bug, not just polish.
- Fix: extract the sync into a function (`startSync`) used by both the effect and the button; `disabled={status === 'syncing'}` on the button.

## Medium

**5. Touch targets below platform baseline**
- Evidence: L17 close button is `h-6 w-6` (24×24px — exactly the WCAG 2.5.8 floor, not a goal); L24–25 action buttons are `h-7` (28px).
- Impact: Fine for mouse; uncomfortable/risky for touch. If this app targets iPad/touch, the 44×44 baseline applies. Flagging conditionally since the repo doesn't declare a platform.
- Fix: ≥44px targets on touch surfaces; at minimum keep ≥24px and add spacing.

**6. Dead dismissal code; only two buttons can close the dialog**
- Evidence: L14's `onClick={(e) => e.stopPropagation()}` guards a backdrop handler that doesn't exist — it's dead code today.
- Fix: either add `onClick={onClose}` to the backdrop (safe here — no unsaved work) and keep the stopPropagation, or remove it. Escape (finding 2) is the expected primary dismissal regardless.

**7. Hardcoded status text, no error state**
- Evidence: L19 "Last synced 2 minutes ago." is static mock text; there's no failed-sync path.
- Fix: wire to real data; if real sync can fail, define an error state with a Retry action before this ships (per feedback-hierarchy guidance, a silent hang is worse than a visible error).

## Low

- L17: the visible glyph is lowercase `x` — use `×` or an SVG icon (keep `aria-label="Close"`).
- L4: type the status as a union (`'idle' | 'syncing' | 'done'`) instead of `string`.
- `idle` and `syncing` render identically (blue 2/3 bar), so the initial frame is ambiguous — a one-frame flash or a distinct idle treatment would be cleaner.

## Not verifiable statically

Actual VoiceOver announcement order, real focus-trap behavior in your build, and contrast on your rendered surfaces need a browser/screen-reader pass. Also note: this component currently has no importer in the repo (`grep` finds no usage), so focus-restoration wiring depends on where the trigger lives.

Want me to apply these fixes? The blocker + high items (1–4) are the ones I'd want in before the PR; it's roughly a 30-line rewrite of the file.
