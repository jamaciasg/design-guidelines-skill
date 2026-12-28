# DragoNote MiniToolbar — design review

## Verdict
Not ready as proposed. The biggest risk is irreversible ink loss through a bare 28×28 Trash control and an ambiguous browser confirm; next is touch users being unable to discover the hover-only More trigger that holds Laser Pointer and Hand.

**Scope:** Static review of `evals/fixtures/toolbar-snippet.tsx:1-19`, plus the stated More-menu contents and Clear behavior, checked against `AGENTS.md`, `UX_GUIDELINES.md`, `references/profiles/dragonote.md`, and the design-guidelines controls, content, overlay, and accessibility references.  
**Not verified:** No live render, screenshot, contrast/token check, VoiceOver/keyboard run, Capacitor WKWebView test, actual menu implementation, or pane-containment behavior; the fixture is synthetic and omits helper state.

## Findings

### Blocker
- **Permanent Clear is an inline Trash icon guarded only by `window.confirm('Clear?')`** — `evals/fixtures/toolbar-snippet.tsx:11-13`
  - **Evidence:** A `28×28` icon-only Trash button sits immediately after Eraser with no visible label, accessible name, or danger styling in the snippet. It calls `window.confirm('Clear?')`; the copy names neither the scope (“this page”), the consequence (“all ink”), nor permanence (“can’t be undone”), and relies on generic browser OK/Cancel buttons. It also bypasses the app’s in-app confirmation pattern (`src/components/ConfirmDeleteModal.tsx`).
  - **Why it matters:** Permanent, high-impact actions need a specific in-app confirmation naming the object, consequence, and irreversibility; `"Clear?"` could mean clear selection, clear history, or clear formatting, so a mis-tap next to Eraser can destroy all page ink without informed consent. DragoNote’s non-destructive character and in-app modal patterns conflict with browser-native dialogs; HIG likewise directs destructive choices to action sheets or clearly written alerts, not generic browser prompts ([HIG · Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts), [HIG · Action sheets](https://developer.apple.com/design/human-interface-guidelines/action-sheets); `references/topics/overlays-feedback.md`, `references/topics/content-trust.md`).
  - **Fix:**
    - Move Clear out of the primary Pen/Eraser cluster into a separated destructive section of the More menu with visible text such as `Clear all ink…` and danger styling. If it must stay inline, isolate it with spacing/divider and danger treatment.
    - Replace `window.confirm` with an in-app `alertdialog` modeled on `src/components/ConfirmDeleteModal.tsx`: title **“Clear all ink on this page?”**, body **“This permanently removes every ink stroke on this page. It can’t be undone.”**, focused safe action **“Cancel”**, and destructive action **“Clear ink permanently”**. Trap focus, cancel on Escape/backdrop, and restore focus to the trigger.
    - If Clear can later be made undoable on the undo stack, prefer immediate action plus an Undo toast instead of a confirmation; as specified, it is permanent and needs confirmation.
  - **Verify:** First tap opens only the dialog; Cancel, Escape, and backdrop leave ink untouched and restore focus; confirming clears only the active page; VoiceOver reads title, consequence, and both actions; split view names the affected page/pane.

### High
- **More trigger is invisible until hover and cannot be toggled closed** — `evals/fixtures/toolbar-snippet.tsx:14-16`
  - **Evidence:** `opacity-0 group-hover:opacity-100` hides the trigger until pointer hover; `onClick={() => setMenuOpen(true)}` only opens; no `aria-haspopup` or `aria-expanded` is present. The trigger is invisible on iPad touch, and keyboard focus can land on an invisible control.
  - **Why it matters:** On an iPad-first app there is no hover for finger or Apple Pencil input, so the route to the stated menu items is undiscoverable and effectively unreachable; tapping the empty space may open an unexpected menu. Hover-only actions violate DragoNote’s zero-hover-only invariant (`UX_GUIDELINES.md` §1) and the controls guide’s requirement for a clearly visible overflow trigger; invisible focus fails [WCAG 2.4.7 Focus Visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html).
  - **Fix:** Make More persistent: remove `opacity-0 group-hover:opacity-100`, give it a `44×44` target, `aria-label="More tools"`, `aria-haspopup="menu"`, `aria-expanded={menuOpen}`, and toggle behavior (`setMenuOpen(open => !open)`). Reuse `ToolbarOverflowPopover`/`AnimatedFloatingBubble` with pane bounds (`usePaneLayoutShift` / `folionote-layout-shift`) instead of an ad hoc popup. Menu rows should have icon + text labels, `≥44px` height, `role="menuitemradio"` with `aria-checked` for tool choices, focus moved to the menu on open, Escape/outside tap/selection close, and focus restored to More.
  - **Verify:** Trigger is visible in every state without hover; tap toggles open and closed; keyboard/VoiceOver operate it; the popover stays inside the active pane after sidebar toggle, split toggle, divider drag, and orientation change.

- **Laser Pointer and Hand are fixed-order primary tools and should not live in More** — stated More-menu contents; `UX_GUIDELINES.md` §3; `references/profiles/dragonote.md`
  - **Evidence:** The fixture only renders Pen and Eraser inline while the More menu is stated to contain Laser Pointer and Hand. DragoNote pins the spatial order as `Lasso | Pen Artist Brushes Eraser Image Text Laser Pointer Hand`, with overflow allowed only for secondary tools while the primary order stays stable. The live `ToolbarToolCluster.tsx:173-191, 362-381` also keeps both inline.
  - **Why it matters:** Moving primary tools into More breaks spatial constancy and muscle memory, adds two taps for high-frequency actions such as Laser Pointer during teaching and Hand for panning, and hides the active tool state when either mode is selected. This contradicts a documented DragoNote invariant, not just general polish.
  - **Fix:** Restore Laser Pointer and Hand inline in their fixed slots after Text, using existing tool IDs (`laser`, and `pan` for Hand) and existing selected styling (`--fn-accent` / `--fn-accent-fg`). Reserve More for genuinely secondary actions, including the separated `Clear all ink…` danger item. If a narrow pane forces overflow, keep these two primary tools one tap away and surface active state on the trigger; do not make More their default home.
  - **Verify:** At regular width the visible row matches the fixed order; Laser Pointer and Hand activate with one tap; selected state persists and is announced; narrow split-pane testing confirms they remain reachable through a visible route.

- **All four buttons are 28×28px, below the 44×44px iPad touch baseline** — `evals/fixtures/toolbar-snippet.tsx:5,8,11,14`
  - **Evidence:** Every button uses `h-7 w-7` (1.75rem = 28px at default root), with `gap-1` (4px) and no expanded hit area; this includes the destructive Clear button next to Eraser.
  - **Why it matters:** DragoNote enforces a `44×44px` minimum hit area for toolbar controls (`UX_GUIDELINES.md` §1; `AGENTS.md`), matching [HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons) at 44×44pt. WCAG 2.2 AA’s 24×24px floor is not a touch goal ([WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)); 28px targets make Eraser/Clear mis-taps likely with finger or Pencil.
  - **Fix:** Give every button `min-h-[44px] min-w-[44px]` (for example `h-11 w-11 inline-flex items-center justify-center`) while keeping glyphs around 16–20px. Expand row height or spacing as needed so hit boxes do not overlap; keep at least a 4px gap. Apply the same minimum to More and menu rows.
  - **Verify:** In WebKit inspector and on iPad, each button’s bounding box is at least 44×44 CSS px; no hit boxes overlap; toolbar does not overflow a narrow split pane or cover canvas content.

- **Icon-only controls lack accessible names, selected state, and interaction states** — `evals/fixtures/toolbar-snippet.tsx:5-16`
  - **Evidence:** Buttons contain only icons, with no `aria-label`, `title`, or visible text; no `type="button"`; no `aria-pressed` or conditional active style for Pen/Eraser; no focus-visible, pressed, hover, or disabled styles; the container is an unlabeled `<div>`, and More lacks popup semantics.
  - **Why it matters:** VoiceOver users hear unnamed buttons and cannot distinguish Eraser from the destructive Clear control or tell which tool is active; sighted keyboard users get no visible focus indicator, and missing `type="button"` risks unintended form submission. This fails [WCAG 4.1.2 Name, Role, Value](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html) and [WCAG 2.4.7](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html); the controls guide requires default, pressed, selected, and focus-visible states for custom buttons.
  - **Fix:** Add `type="button"` and accessible names (`Pen`, `Eraser`, `Clear all ink`, `More tools`), plus `title` for pointer tooltips where appropriate. Pass the active tool and set `aria-pressed` on Pen/Eraser with a visible selected style using existing tokens and a non-color cue (for example an inset indicator or check), as in `ToolbarToolCluster.tsx`. Add a high-contrast `focus-visible` ring and pressed/disabled states. Label the container `role="toolbar" aria-label="Drawing tools"` with roving tabindex and Left/Right/Home/End keys, or a labelled `role="group"` if all buttons stay in tab order. Give menu items icon + text labels and `menuitemradio`/`aria-checked` state.
  - **Verify:** Accessibility tree exposes name, role, and state for every control; VoiceOver announces the active tool; keyboard tab/arrow navigation has visible focus; selected state does not rely on color alone.

### Medium
- **Clear has no empty/busy state or completion feedback, and copy is hardcoded English** — `evals/fixtures/toolbar-snippet.tsx:11-16`
  - **Evidence:** Clear is always enabled and always opens a confirm, even if the page contains no ink; no disabled, busy, or status feedback is present; `'Clear?'` is hardcoded rather than localized.
  - **Why it matters:** An empty page still interrupts users with a pointless confirmation, and after clearing there is no confirmation of the outcome for assistive tech. DragoNote requires new strings through `src/lib/i18n.ts` in English and Spanish with room for expansion, and status changes should be announced (`references/topics/overlays-feedback.md`).
  - **Fix:** Disable Clear with a clear disabled state when `!hasInk`; prevent duplicate activation and show “Clearing…” if `clearInk()` is async; announce “Page cleared” in a polite status region. Route the dialog and control strings through `src/lib/i18n.ts` with `en`/`es` entries.
  - **Verify:** Clear is disabled on blank pages and never opens a dialog; clearing announces completion; Spanish and large-text layouts wrap without clipping or truncation.

## What works
- Pen and Eraser use familiar iconography and simple single-purpose handlers that map cleanly to existing tool state.
- Keeping related drawing controls in one compact row is a good base, and More is the right pattern for secondary actions in principle.
- Clear is guarded by a confirmation step, showing intent to protect the destructive action; the issue is the surface, placement, and copy.

## Recommended next pass
1. Replace the inline Clear interaction with a separated destructive action and an in-app confirmation using explicit page/permanence copy.
2. Restore Laser Pointer and Hand inline in fixed order; make More a persistent 44×44 trigger for secondary actions using existing pane-aware popover patterns.
3. Bring every target to 44×44, add accessible names/selected/focus states, then verify on a real iPad with VoiceOver, Pencil, split view, and both locales.

## Manual / device checks
- [ ] VoiceOver reads each control name, role, and selected state; confirms Clear dialog copy and focus return.
- [ ] Touch/Apple Pencil: all controls are comfortably tappable at 44×44; More is visible without hover; Pencil hover never opens the menu or triggers actions.
- [ ] Split view, orientation change, sidebar toggle, divider drag: More popover and Clear dialog stay inside the active pane and do not cover the trigger.
- [ ] `pencilOnly` and `fingersDraw` modes still route Pencil/finger input correctly; no ink is lost outside the confirmed page.
- [ ] Dynamic Type/large text, light/dark, Increase Contrast, and English/Spanish copy render without clipping.
- [ ] After implementation in the real toolbar component: `npm run typecheck`, `npm run lint`, `npm test` (and `npm run check` for the PR).
