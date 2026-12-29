# DragoNote mini-toolbar (`evals/fixtures/toolbar-snippet.tsx`) — design review

## Verdict
The toolbar hides primary tools behind hover, undersizes every target for touch, and guards a permanently destructive action with a vague native browser dialog. All three are blockers for an iPad-first, non-destructive product.
**Scope:** synthetic JSX fixture plus the stated behavior (More menu holds Laser Pointer and Hand; Clear permanently removes all page ink). No live render or device behavior inspected.
**Not verified:** real hit areas, focus/hover behavior, pane containment of the overflow menu, Pencil routing, VoiceOver order.

## Findings

### Blocker

- **Hover-only `More` trigger hides Laser Pointer and Hand** — `toolbar-snippet.tsx:14`
  - **Evidence:** The only overflow trigger is `opacity-0 group-hover:opacity-100`, and Laser Pointer and Hand live inside that menu.
  - **Why it matters:** On iPad there is no hover for finger input, so these tools are undiscoverable and effectively unreachable by touch; keyboard users get no focus-revealed path either. DragoNote forbids hover-only affordances, and its fixed toolbar order (`Lasso | Pen Artist Brushes Eraser Image Text Laser Pointer Hand`) treats Laser Pointer and Hand as **primary** tools — the `More` overflow may hold only secondary tools. (System-specific: DragoNote invariants; Consensus: [HIG · Designing for iPadOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-ipados) requires controls to work across input modes.)
  - **Fix:** Move Laser Pointer and Hand into the visible primary toolbar in the fixed order. If an overflow is still needed for genuinely secondary tools, make the `•••` trigger persistent (always visible), 44×44, labeled, with `aria-haspopup="menu"`.
  - **Verify:** In touch, keyboard, and Pencil-only modes, every primary tool is visible or reachable through a persistent, labeled trigger; Laser Pointer and Hand are one tap away.

- **Clear permanently destroys all ink behind `window.confirm('Clear?')`** — `toolbar-snippet.tsx:11`
  - **Evidence:** A native browser `confirm` with one-word copy gates an irreversible page-wide ink wipe; no undo exists.
  - **Why it matters:** Three separate failures. (1) Native browser dialogs break the WKWebView native feel — DragoNote bans `window.alert`/`window.open`, and `window.confirm` is the same class of native chrome (house recommendation extending the invariant). (2) "Clear?" names neither the object, the scope, nor the fact that it cannot be undone; DragoNote's design character is explicitly **non-destructive**, and its Trash flow shows the house pattern: recoverable action + immediate Restore undo toast. (3) A mis-tap on an uninformative "OK" loses all page work. Consensus: irreversible, high-impact actions need confirmation proportional to the loss, and recovery is preferred over blocking ([HIG · Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts), [HIG · Undo and redo](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo); skill conflict rule "Confirm vs undo").
  - **Fix:** Preferred: make Clear recoverable — snapshot the page ink, clear immediately, and show an "Ink cleared · Undo" toast (mirroring the Trash Restore pattern), with the clear added to the undo stack. If it must be truly permanent, replace `window.confirm` with an in-app dialog that names scope and consequence ("Clear all ink on this page? This can't be undone."), with **Cancel** and a danger-styled **Clear ink** button, correct focus management, and i18n-localizable strings. Never "Yes/No" pairs.
  - **Verify:** Clear either (a) restores exact ink via in-app Undo, or (b) requires an explicit in-app confirmation stating irreversibility. No `window.*` dialog calls remain.

### High

- **28×28 targets fail the 44×44 touch baseline** — `h-7 w-7` on all four buttons (lines 5–14)
  - **Evidence:** Tailwind `h-7 w-7` = 28×28px visual **and** interactive box.
  - **Why it matters:** DragoNote requires ≥44×44px for toolbar buttons; [HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons) sets 44×44 pt as the iPad baseline. 28px targets cause mis-taps while holding a tablet or using the Pencil. (WCAG 2.2 AA's 24×24 is a floor, not a touch goal — [WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).)
  - **Fix:** Keep the glyph visually small if desired, but make each button at least `min-h-11 min-w-11` (44px) with a real 44×44 hit area, and confirm the row still fits compact split-pane widths (overflow secondary tools only).
  - **Verify:** Measure every button's bounding box in the running app: ≥44×44px, including in compact split width and both handedness modes.

- **Icon-only buttons have no accessible names or selected state** — lines 5–15
  - **Evidence:** All four buttons contain only icons; no `aria-label`, no `aria-pressed` for the active tool.
  - **Why it matters:** VoiceOver announces "button" with no purpose; Voice Control can't target them; nothing communicates which tool is currently selected. (System-specific/Consensus: [WCAG 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html), [HIG · Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility).)
  - **Fix:** Add `aria-label` ("Pen", "Eraser", "Clear page ink", "More tools") and `aria-pressed` on the pen/eraser tool toggles; keep tooltips as pointer-only enhancement, never the name.
  - **Verify:** Every control announces name, role, and pressed state; the active tool is announced.

### Medium

- **No focus-visible, pressed, or selected styling** — class strings on lines 5–14 define size only
  - **Evidence:** No `focus-visible` ring, no pressed feedback, no persistent selected state for the active tool.
  - **Why it matters:** Keyboard and switch users can't see focus; custom buttons must respond on press; the selected tool needs a cue beyond color. ([WCAG 2.4.7](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html), [HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons).)
  - **Fix:** Add a high-contrast `focus-visible` ring for light and dark surfaces, a pressed state, and a selected state combining icon change + background/underline (not color alone). Also visually separate the destructive Clear from the tool-selection group (divider or spacing) so the action hierarchy reads correctly.
  - **Verify:** Tab through the toolbar — focus is always visible and never obscured; the active tool is identifiable without color.

## What works
- Pen and Eraser — the highest-frequency tools — are visible, primary, first in the row.
- The intent to gate Clear behind a confirmation is right for an irreversible action; the mechanism and copy are what need replacing.
- One compact, low-chrome row fits DragoNote's calm, content-first character.

## Recommended next pass
1. Restore Laser Pointer and Hand to the visible fixed-order toolbar; make any `More` trigger persistent, 44×44, and labeled.
2. Replace `window.confirm('Clear?')` with an in-app Undo toast (preferred) or a consequence-specific destructive dialog.
3. Enforce 44×44 hit areas, accessible names, `aria-pressed`, and focus/pressed/selected states.

## Manual / device checks
- [ ] Touch and Pencil: every toolbar button and the overflow trigger hit comfortably (≥44×44), left- and right-handed.
- [ ] VoiceOver: names, roles, and selected state announced for all controls; Clear flow understandable; focus returns after the dialog/menu closes.
- [ ] Keyboard: Tab/Enter/Space/Escape work through toolbar and overflow menu; focus visible and ordered.
- [ ] Overflow menu (when implemented): pane-contained across sidebar toggle, divider drag, orientation change — wired to `folionote-layout-shift`; never covers its trigger.
- [ ] Ink integrity: Clear + Undo restores pixel-identical strokes; unrelated toolbar re-renders never reset the canvas backing store.

## Sources
- [HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons) · [HIG · Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts) · [HIG · Undo and redo](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo) · [HIG · Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) · [HIG · Designing for iPadOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-ipados)
- [WCAG 2.4.7](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html) · [WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) · [WCAG 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- DragoNote profile invariants (toolbar order, no hover-only affordances, 44×44 targets, native-dialog ban, non-destructive flows; snapshot 2026-12-28) — live `UX_GUIDELINES.md`/`AGENTS.md` win if they differ.
