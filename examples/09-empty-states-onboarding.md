# Example 09 — First-run, empty notebook, and optional onboarding

**Teaching example.** Synthetic first-run redesign for a notes app; all copy is illustrative.

## Input

> Our notes app opens to a blank screen: the sidebar says "No notebooks" and the main area is empty. New users don't know whether to create a notebook, import files, or start writing. Design the first-run and empty-notebook experience plus a short optional 3-step onboarding. It's iPad-first (touch + Pencil) with desktop web later. People must be able to tell empty from loading or an error, onboarding must not block returning users, and permissions must be privacy-respecting.

## Output

# First-run and empty states — design spec

## Decision

**Land in a usable, explained workspace, not a carousel.** First run opens the normal Notebooks view with a primary empty state ("Start your first notebook"), one primary action, two secondary routes, and an optional invitation to a dismissible **3-step onboarding sheet**. Returning users, and anyone with existing data, never see onboarding; it is never on the critical path. **Empty, loading, no-results, and error are four separate components** with distinct structure and copy.

**Evidence:** Consensus on optional, in-context onboarding and empty-state anatomy (HIG, Fluent, Carbon, Atlassian) + WCAG 2.2 AA + local-first privacy. **Confidence:** high; open question: whether a removable sample notebook ships in v1.

## First-run flow

1. **Resolve data before drawing conclusions.** On launch, show a loading skeleton while local storage is read. Render empty states only after the read resolves with a confirmed zero.
2. **Empty workspace.** Sidebar keeps its normal chrome with a small helper ("No notebooks yet") and a **New notebook** action so it is never a dead end. Main region shows the primary empty state (below). **Create notebook** opens a compact sheet with one field, Name (placeholder "e.g. Biology 201"), helper "You can rename it later", primary "Create notebook", secondary "Cancel". No color/icon pickers, templates, or account setup in this step.
3. **After creation:** the new notebook opens in its empty-notebook state. Focus moves to the notebook heading, and **New note** is the obvious next action.
4. **Optional tour invitation:** the empty state includes a real button, **"Take the 30-second tour"**; Settings → Help repeats it as "Show getting started again". On first launch only, the empty state may include a dismissible one-line card: "New here? Learn the three basics in 30 seconds." with **Start tour** and **Dismiss**. Do not auto-open a modal tour.
5. **Returning user with data:** straight to the restored workspace; no onboarding card, no tour, no permission prompts. Dismissal/skip is stored locally as a versioned flag; skipping is permanent until the person replays it from Help.

## Empty, loading, no-results, error

| State | Trigger | Structure | Copy | Actions | Accessibility |
|---|---|---|---|---|---|
| **Loading** | Storage read pending longer than ~150–200ms | Sidebar + list skeleton rows matching final layout; no empty illustration | Visually quiet; announce "Loading your notebooks…" | None; bounded wait (~10s) then error | `aria-busy="true"` on region; announce once; skeleton hidden from screen readers |
| **First-run empty workspace** | Resolved, zero notebooks | Small decorative illustration (alt=""), `<h1>`, short body, action group | **Start your first notebook** — "Notebooks hold your notes, handwriting, and PDFs. Make one for a class, a project, or anything you're studying." | **Create notebook** (primary) · **Import a backup** · "Take the 30-second tour" | Heading is the page `<h1>`; focus is not stolen |
| **Empty notebook** | Notebook exists, zero notes | Notebook header + body + actions | **No notes in Biology 201 yet** — "Type, write with Apple Pencil, or import a PDF." | **New note** (primary) · **Scan a page** · **Import file** | Sidebar remains fully usable; details below stay reachable |
| **Empty folder** | Folder exists, zero notes | Compact empty row | **This folder is empty** — "Create a note here, or move notes into this folder." | **New note in this folder** · **Show notes in Biology 201** | Names the scope so people know where the note will land |
| **No search results** | Query/filters match nothing (library is not empty) | Search field + query + filter chips stay visible | **No notes match "mitosis" in Biology 201** — "Try a shorter word, or search all notebooks." | **Search all notebooks** · **Clear search** · **Clear filters** | Results count announced politely; never shows "No notebooks yet" |
| **Error (initial load)** | Local storage unreadable or read timeout | Inline error panel in the content region; no empty illustration, no tour card | **Couldn't open your notebooks** — "DragoNote couldn't read its local storage. Your notes aren't changed." | **Retry** · optional "Check storage settings" help link | `role="alert"` once on appearance; icon + text, not color alone |
| **Partial error** | Some notebooks load, one fails | Loaded notebooks remain; inline section message above list | "Couldn't load 1 notebook · Retry" | **Retry** per failed item | Failure count announced; loaded content not replaced |
| **Offline / sync pending** | No network, local data present | Normal workspace; quiet status indicator | "Saved on this device · Waiting to sync" | None required | Not an error state; no banner interruption |

Loading skeletons must match final row heights and keep the toolbar in place so nothing jumps. Under one second, skip the skeleton entirely rather than flashing it. [Fluent · Wait UX](https://fluent2.microsoft.design/wait-ux/), [HIG · Loading](https://developer.apple.com/design/human-interface-guidelines/loading)

## Optional 3-step onboarding

**Container:** a modal sheet on iPad (regular width ~540–600pt max; compact width full-width sheet), a standard dialog on desktop web. Escape, Skip, or the close control dismisses without confirmation because nothing has changed. Focus is trapped while open and returns to the "Take the 30-second tour" trigger on close. Steps are not timed and never auto-advance. [HIG · Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets), [HIG · Onboarding](https://developer.apple.com/design/human-interface-guidelines/onboarding)

**Chrome:** title "Getting started", visible progress "Step 1 of 3" plus three dots (dots are not the only indicator), **Skip** text button top-right on every step (≥44×44px), **Back** (disabled on step 1) and **Next** at the bottom.

| Step | Heading | Body | Visual |
|---|---|---|---|
| 1 | **Notebooks hold your notes** | "Group notes by class, project, or anything else. Add folders inside a notebook to keep long ones organized." | Simple sidebar illustration with two notebooks and one folder; informative alt text or `aria-hidden` beside the text |
| 2 | **Capture your way** | "Type, write with Apple Pencil, or import PDFs and images. Notes save on this iPad as you go." (List only capture methods that actually exist.) | Two small panels: typed lines and an ink stroke |
| 3 | **Pick up where you left off** | "Recent shows what you touched last, and Search looks across your notebooks. Sync stays off until you turn it on." | Recent list sketch + search field |

**Final actions:** primary **"Create a notebook"** closes the sheet and opens the Create notebook sheet; secondary **"Not now"** closes to the empty workspace. Both are neutral in tone; "Not now" is not hidden or styled as an error.

**Behavior details:** step changes move focus to the step heading and announce "Step 2 of 3: Capture your way" in a polite live region. Swipe works in addition to buttons, never instead of them. Under Reduce Motion, replace any slide transition with an instant change or ≤120ms crossfade. Sheet respects the software keyboard if a step ever contains a field. [WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)

## Progressive disclosure after onboarding

Teach remaining features at the moment of need, one at a time, dismissible, and never hover-only: first editor open shows a one-time hint "Type here, or tap Pen to write."; first folder creation explains folders briefly; enabling sync opens a short explanation of what leaves the device before the toggle is confirmed. Each hint is announced politely, has a close control, and is shown once. Do not stack hints or repeat them after dismissal. (In-context onboarding is established guidance: relevant, optional, non-distracting. [Fluent · Onboarding](https://fluent2.microsoft.design/onboarding), [Carbon · Empty states](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states))

## Copy summary

| Moment | Copy |
|---|---|
| Sidebar empty helper | "No notebooks yet" + **New notebook** |
| First-run trigger | **Start your first notebook** |
| First-run body | "Notebooks hold your notes, handwriting, and PDFs. Make one for a class, a project, or anything you're studying." |
| Secondary routes | **Import a backup** · "Take the 30-second tour" |
| Tour card (first launch only) | "New here? Learn the three basics in 30 seconds." + **Start tour** / **Dismiss** |
| Create notebook field | Label "Notebook name"; placeholder "e.g. Biology 201"; helper "You can rename it later" |
| Empty field error | "Enter a notebook name." |
| Empty notebook | **No notes in Biology 201 yet** · "Type, write with Apple Pencil, or import a PDF." |
| No results | **No notes match "mitosis" in Biology 201** · "Try a shorter word, or search all notebooks." |
| Load error | **Couldn't open your notebooks** · "DragoNote couldn't read its local storage. Your notes aren't changed." + **Retry** |
| Screen-reader status | "Loading your notebooks…" → "Your notebooks didn't load. Retry available." / "Step 2 of 3: Capture your way." |

## Permissions and privacy

- **No permission prompts on first run or in onboarding** — not notifications, camera, microphone, contacts, or tracking. [HIG · Privacy](https://developer.apple.com/design/human-interface-guidelines/privacy)
- **Ask at the moment of need, one at a time, with a pre-prompt** that says what is requested, why, and what happens if declined:
  - **Scan document → camera:** "Scan with the camera? DragoNote uses the camera to capture paper notes into this notebook. You can also import photos instead." — **Continue** / **Not now**. If the system prompt is declined, keep **Import photo** visible and show "Camera access is off. You can turn it on in Settings."
  - **Photos/files:** use the system photo picker and document picker (limited selection) instead of requesting broad library access.
  - **Notifications:** only when enabling reminders or sync alerts, off by default, with a one-line reason; declining leaves the feature usable without alerts.
  - **Cloud sync:** local-only by default. Enabling sync shows what is uploaded and where before switching on. Never bundle sync consent into onboarding or a "Continue" button.
- Declining uses neutral, equal-weight controls ("Not now"), no repeat nagging, no shame copy, and never disables the core notes workflow. If storage access fails, say whether notes are safe rather than blaming the person. [HIG · Privacy](https://developer.apple.com/design/human-interface-guidelines/privacy)

## Expressive but usable direction (emerging-pattern radar)

| Radar item | Maturity | Use here |
|---|---|---|
| Productive vs expressive modes | **Established** | Spend expression on the first-run empty state and tour illustration (warm accent, one custom illustration, subtle entrance); keep the working editor, lists, and errors calm and productive. |
| In-context onboarding | **Established** | Adopt optional 3-step tour + point-of-need hints. |
| Expressive shape/color and physics motion | **Emerging** | Prototype a small step-transition/illustration motion in the tour only; measure completion, time-to-first-note, and skip rate; ship static illustration + crossfade if no gain. Never apply to frequent flows. |
| Translucent materials | **Established per platform** | Use native sheet material only; no decorative glass behind body text; check Increase Contrast and Reduce Transparency. |

This keeps the welcome moment friendly without letting novelty slow the first note. [Emerging patterns](../references/synthesis/emerging-patterns.md)

## Accessibility

- **Structure:** `<main>` with one `<h1>` for the empty state; heading, body, and actions as plain semantic elements (not an alert dialog). Illustration is decorative (`alt=""`) unless it conveys information. Error panel uses `role="alert"`; tour step updates use a polite live region. [WCAG 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Focus:** empty state does not steal focus on load; after creating a notebook, focus moves to the new notebook heading; the tour sheet traps focus, moves focus to each step heading, and returns focus to its trigger on close.
- **Touch and text:** all actions, Skip, and close are ≥44×44px (the inline "Take the 30-second tour" is a real button, not a tiny link); body text 16–17pt, supports 200% text/Dynamic Type and 320px reflow without clipping; copy stays at a plain reading level and leaves room for Spanish expansion (+30–100%).
- **Color and motion:** body text ≥4.5:1, controls/illustration edges ≥3:1; progress uses text + dots, not color alone; Reduce Motion removes slides and animated illustration; no flashing or auto-advancing content. [WCAG 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)

## Why this answer follows the skill

- **Diagnose before prescribing:** goal (get to a first note without confusion), context (iPad-first touch + Pencil, offline-first, desktop web later), constraints (don't block returning users, privacy, 44px targets, localizable copy).
- **Precedence ladder:** accessibility and privacy sit first (no dark-pattern consent, focus/live-region semantics, readable contrast); iPad HIG governs onboarding/sheets and permission timing; host invariants govern 44px targets, local-first sync honesty, and bilingual strings; cross-system consensus supplies the empty-state anatomy and optional in-context onboarding.
- **Labels evidence and current maturity:** established patterns are adopted; expressive motion is an experiment with measures and a fallback, not a rule.
- **States, copy, and recovery are explicit:** empty, loading, no-results, error, offline, and permission-declined paths each say what happened and what to do next.

## Acceptance checks

- [ ] Loading never flashes the empty state; empty renders only after a resolved zero; error uses distinct copy, `role="alert"`, and Retry.
- [ ] First-run empty state has one primary action ("Create notebook"), two secondary routes, and an optional tour button; sidebar offers "New notebook".
- [ ] Empty notebook, empty folder, no-results, and error states are visually and verbally distinct; no-results keeps query/filters and offers widening/clearing.
- [ ] Onboarding never auto-opens modally, never appears for returning users or users with data, and can be skipped on every step without confirmation.
- [ ] Tour shows "Step N of 3", Back/Next, Skip, and ends in "Create a notebook" or "Not now"; replay is available from Help.
- [ ] No permission dialog is triggered during first run or onboarding; camera/notifications/sync ask only at point of need with a pre-prompt and a working declined path.
- [ ] Sync is off by default and its consent is never bundled; storage failure copy avoids blame and says notes are unchanged.
- [ ] Creating a notebook puts focus on its heading; tour open/close manages focus correctly; live regions announce status and step changes.
- [ ] All touch targets ≥44×44px; 200% text/320px reflow, contrast, and Reduce Motion checks pass.
- [ ] Expressive styling is limited to the welcome/tour moment; core workspace remains calm and immediately usable.

## Manual / device checks

- [ ] Cold first run on iPad in light/dark mode, with VoiceOver, Reduce Motion, and a large text setting; confirm reading order and focus.
- [ ] Create a notebook, skip the tour, force-quit, reopen; confirm the tour does not reappear and workspace state restores.
- [ ] Deny camera access on "Scan a page" and confirm import paths still work.
- [ ] Simulate blocked/unavailable storage (private browsing or revoked site data) and verify the error state, not an empty state, appears.
- [ ] Run on desktop web in a narrow window and confirm the tour sheet/dialog reflows.

## Sources

- [HIG · Onboarding](https://developer.apple.com/design/human-interface-guidelines/onboarding) · [HIG · Privacy](https://developer.apple.com/design/human-interface-guidelines/privacy) · [HIG · Loading](https://developer.apple.com/design/human-interface-guidelines/loading) · [HIG · Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets) · [HIG · Writing](https://developer.apple.com/design/human-interface-guidelines/writing)
- [Fluent · Onboarding](https://fluent2.microsoft.design/onboarding) · [Fluent · Wait UX](https://fluent2.microsoft.design/wait-ux/)
- [Carbon · Empty states](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states) · [Carbon · Loading](https://www.carbondesignsystem.com/building-blocks/core/patterns/loading) · [Carbon · Introduction to onboarding](https://www.carbondesignsystem.com/building-experiences/onboard/articles/introduction-to-onboarding)
- [Atlassian · Empty state](https://atlassian.design/components/empty-state/usage) · [Atlassian · Onboarding](https://atlassian.design/components/onboarding/usage)
- [WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) · [WCAG 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html) · [WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) · [WCAG 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- DragoNote profile — 44px targets, local-first sync copy, non-blocking recovery, `en`/`es` strings.
