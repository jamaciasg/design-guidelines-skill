# DragoNote AI organizer — proposal review and interaction redesign

## Verdict

Not safe to ship as proposed. It combines bulk data export without consent, autonomous workspace changes, and AI-driven deletion, then relies on decoration and a buried disclaimer for trust. Redesign it as an on-demand, consent-gated **suggest → review → apply** flow: AI never uploads on launch, never changes folders without approval, and never deletes.

**Scope:** Written proposal only; no mockups or implementation of this feature exist to inspect. Fit checked against DragoNote's existing AI routes (`server/app.ts`), editor AI actions (`MarkdownEditor.tsx`), Trash flow, and iPad guidelines.
**Not verified:** Visual rendering, VoiceOver, Dynamic Type, reduced motion, and real-device behavior.

## Findings

### Blocker

**1. Uploading all notebooks on launch without consent**
- **Evidence:** "On launch it uploads all notebooks to a third-party model." No scope choice, provider name, purpose explanation, retention statement, or opt-out. Existing AI routes send only content the person explicitly submits for one action (`server/app.ts:237`, `MarkdownEditor.tsx:1124`).
- **Why it matters:** Violates the safety/privacy floor. [HIG · Privacy](https://developer.apple.com/design/human-interface-guidelines/privacy) and [HIG · Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai) require asking in context, minimizing data, and explaining use; [Fluent · Responsible AI](https://fluent2.microsoft.design/responsible-AI/) and [Fluent · AI harm](https://fluent2.microsoft.design/ai-harm/) flag non-transparent data use. DragoNote is offline-first: an iPad may launch offline, on a metered connection, or inside WKWebView with no hosted server. Student notebooks can contain sensitive material, and uploading everything when one notebook is being organized creates needless exposure.
- **Fix:** Remove launch upload entirely. Require an explicit, per-request scope and send action; send only titles and text for the chosen notebooks or notes; name the provider before sending.
- **Verify:** Fresh install and every launch produce zero AI network requests; no payload exists until the person taps a send-labeled button; only selected notes appear in the request.

**2. Automatically reorganizing notes into AI-chosen folders**
- **Evidence:** "automatically reorganizes notes into AI-chosen folders" with no preview, approval, rationale, or undo.
- **Why it matters:** It breaks spatial memory and navigation stability, and misfiled notes become immediately visible chaos. This is Level 5 autonomy applied to a consequential bulk data change. [HIG · Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai) says keep people in control and ask before significant actions; [Fluent · Responsible AI](https://fluent2.microsoft.design/responsible-AI/) and [Atlassian · AI interaction guidelines](https://atlassian.design/rovo-ui/ai-interaction-guidelines) require preview, provenance, and adjustable control.
- **Fix:** AI produces an editable proposal only. Moves and new folders happen only after explicit **Apply**, as one atomic, undoable batch, with per-item accept, skip, and destination change.
- **Verify:** Cancel or dismiss leaves the workspace identical; no folder mutation runs during generation; Undo restores prior folder membership.

**3. AI-deleting "duplicate" notes**
- **Evidence:** "deletes 'duplicate' notes." The model decides what is a duplicate and deletion executes without comparison or recovery.
- **Why it matters:** Irreversible loss based on probabilistic similarity. Obvious false positives include lecture notes vs. summaries, drafts vs. finals, ink-heavy variants, and notes referenced by backlinks. Even if wired to Trash, automatic removal is still an unapproved bulk action. DragoNote's non-destructive invariant makes items recoverable for 30 days with an immediate **Restore** toast (`UX_GUIDELINES.md:50`); silent deletion would discard that protection. [HIG · Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai) also warns against automating destructive or hard-to-undo actions.
- **Fix:** AI may only flag **Possible duplicates**. Show a side-by-side comparison; the person chooses **Keep both** or **Move one to Trash**. Use the existing 30-day Trash and Restore toast. Permanent delete stays a manual, confirmed action inside Trash. Defer merge until the merged result can be previewed with originals preserved.
- **Verify:** No AI path can permanently delete; duplicate actions are never preselected; Trash restore works; links, ink, and attachments remain intact.

### High

**4. Sparkle decoration on the folder list and a one-line Settings disclaimer**
- **Evidence:** A sparkle icon sits on folder navigation rows; the only disclosure is one line in Settings.
- **Why it matters:** [Carbon · Carbon for AI](https://www.carbondesignsystem.com/building-blocks/foundations/carbon-for-ai) reserves AI visual language for identifying AI use, never for decorating unrelated surfaces. An unlabeled sparkle is ambiguous — Are these AI-generated folders? Is AI active? Is it tappable? — and an icon-only row may fail 44×44 and accessible-name expectations. A Settings footer is not labeling at the point of use and arrives far from the consent decision.
- **Fix:** Remove the sparkle from folder rows. Put AI identity on labeled entry points and AI output: **Organize with AI**, an **AI suggestions (N)** sidebar row only when suggestions exist, and a provenance line in the review sheet. Replace the Settings one-liner with a full **AI & Data** section.
- **Verify:** Every AI-marked surface says "AI" in visible text or accessible name and is actionable; manual folder rows have no AI styling; first send shows an in-context consent sheet.

**5. No state model for an offline-first app**
- **Evidence:** The proposal defines only the automatic happy path: no loading, progress, Stop, partial results, offline, stale suggestions, error, or undo states.
- **Why it matters:** Long AI waits without labeled progress or cancellation block work; partial moves can leave folders inconsistent; background uploads fail silently when offline. [Fluent · Wait UX](https://fluent2.microsoft.design/wait-ux/) and [HIG · Loading](https://developer.apple.com/design/human-interface-guidelines/loading) require labeled progress, cancellation, preserved work, and a visible non-AI path.
- **Fix:** Use the state table and recovery paths below. Generation is non-modal and cancellable; apply is atomic; suggestions are revalidated before applying; offline produces an inline message plus manual fallback.
- **Verify:** Airplane-mode, partial-response, stale-suggestion, apply-failure, and Stop tests pass.

### Medium

**6. No correction or feedback loop**
- **Evidence:** No mechanism to skip a wrong grouping, correct a destination, or exclude a notebook from AI.
- **Why it matters:** [Fluent · Responsible AI](https://fluent2.microsoft.design/responsible-AI/) expects correction and feedback; without it, bad suggestions repeat and sensitive notebooks cannot be kept out of scope.
- **Fix:** Per-suggestion **Skip**; destination overrides count as corrections; a **Never send this notebook to AI** control; if preferences are remembered, show and clear them in Settings.
- **Verify:** Skipped and excluded items stay out of future requests; learned preferences are inspectable and clearable.

## What works

- It targets a real problem: finding and filing related notes becomes harder as a workspace grows, and AI grouping suggestions can genuinely help when kept advisory.
- It intends AI to be visible and documented. The instinct is right; the mechanism is wrong — use labeled AI entry points and in-context disclosure instead of folder decoration and a Settings footer.
- It aligns with DragoNote's existing explicit AI actions (Study Summary, Flashcards, Research AI), so it can reuse those server routes and patterns instead of creating an autonomous subsystem.

## Redesigned interaction model

### Decision

Replace the launch-time assistant with **Organize with AI**: an on-demand, consent-gated suggestion flow. The person chooses scope, confirms exactly what will be sent and to which provider, keeps working while suggestions generate, then reviews and edits proposed moves, new folders, and possible duplicates before applying. AI never sends on launch, never moves notes without **Apply**, and never deletes. AI styling appears only on labeled AI controls and outputs; Settings gains a full **AI & Data** section.

**Evidence:** Consensus ([HIG · Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai), [HIG · Privacy](https://developer.apple.com/design/human-interface-guidelines/privacy), [Fluent · Responsible AI](https://fluent2.microsoft.design/responsible-AI/), [Carbon for AI](https://www.carbondesignsystem.com/building-blocks/foundations/carbon-for-ai), [Atlassian · AI interaction guidelines](https://atlassian.design/rovo-ui/ai-interaction-guidelines)) plus DragoNote invariants. **Confidence:** high. **Assumptions:** iPad-first offline app; third-party model reached through the DragoNote server (currently Gemini in `server/app.ts`); no reliable on-device model assumed.

### Core invariants

| Boundary | Rule |
|---|---|
| **Data** | Nothing is sent on launch or in the background. Only chosen note text is sent; provider, scope, and exclusions are shown before sending. |
| **Workspace** | AI returns suggestions only. Moves occur only on **Apply**, in one atomic batch, with Undo. |
| **Deletion** | AI has no delete capability. Duplicate handling is **Keep both** or **Move to Trash** (30 days + Restore). |
| **Identity** | Sparkle + "AI" text only on AI entry points, suggestions, and AI output; never on folder rows. |

### Entry points

- **Notebooks sidebar header and notebook `•••` menu:** labeled **Organize with AI** action (sparkle icon + text, ≥44×44). Opens the scope step with the current notebook preselected — never "all notebooks."
- **Notebook `•••` menu → Find possible duplicates…:** opens the same review sheet on its Duplicates section.
- **Pending suggestions:** one **AI suggestions (24)** row directly below the Notebooks header, with a plain tabular count (no pill cluster). It appears only while unreviewed suggestions exist and persists until applied or discarded. No folder rows change appearance.
- Existing **Research AI** and study tools remain separate explicit actions; organization is not folded into a chat persona.

### Flow

```text
Organize with AI → scope + send confirmation → non-modal progress → review sheet → Apply → Undo
```

**1. Scope and send confirmation (sheet)**

- Shows exact scope: "Biology · 24 notes" with **Change scope** (this notebook / choose notebooks). Locked and Trash notebooks are excluded.
- Shows provider block: "[Provider] via the DragoNote server", what is sent ("titles and text of 24 notes"), what is not ("ink, PDF pages, attachments, other notebooks"), and a provider data-policy link. State retention or training use only if verified; do not claim "not used for training" without a contractual basis.
- Buttons: primary **Send 24 notes and get suggestions**; neutral **Cancel** that is never tiny or hidden. First use adds a short explanation; every later run keeps the send-labeled button and scope summary. There is no standing "always upload" consent.

**2. Generating (non-modal)**

- Waits under about one second show no spinner; results appear directly.
- Longer runs put a status row under the Notebooks header: "Organizing 24 notes with AI… 12 of 24" with a ≥44×44 **Stop** control. Use determinate progress when per-note progress is available. The rest of the app stays usable; closing or switching notes does not interrupt the run.
- Completion changes the row to "24 AI suggestions ready · Review" and shows a quiet toast with **Review**; announce via `role="status"` without stealing focus.
- **Stop** halts further processing and keeps completed suggestions, labeled "Partial: 12 of 24 notes"; the person can review or discard.
- **Offline/error:** persistent inline message with **Try again**; no silent queueing or retry. Manual drag-to-folder and context-menu moves remain available.

**3. Review sheet**

- Title: **Review AI suggestions**. Provenance line: "Nothing has changed yet · Biology · 24 notes · sent to [Provider] on Dec 28". A **How suggestions work** disclosure expands inline instead of opening another overlay.
- Two sections via a segmented control:
  - **Organize (18):** grouped by destination for scannability, e.g., "Move 12 notes → Cell Biology." Each row has a checkbox (selected by default for non-destructive moves), note title, current folder → proposed folder, and a one-line rationale with a source cue ("Mentions mitochondria in 3 sections"). Persistent ≥44×44 **Preview**, **Change**, and **Skip** controls — no hover-only actions. **Change** expands an inline destination picker with existing folders, search, and **New folder…**; do not stack a popover or second sheet. Proposed new folders are editable group headers with note counts; renaming a group updates all its rows.
  - **Possible duplicates (3):** never preselected for action. Each pair shows both notes side by side (stacked in compact panes) with folder, last edited, word count, ink/attachment indicator, backlink count, textual diff markers, and the similarity reason. Actions: **Keep both**, **Move older to Trash**, **Move newer to Trash**, with the note "Trash keeps notes for 30 days." No permanent delete and no auto-merge in v1.
- Sticky footer: "18 moves selected", primary **Apply 18 moves**, secondary **Not now** (closes review, keeps suggestions in the sidebar row, changes nothing). Apply is disabled with a visible reason when nothing is selected. Close and Escape never apply.
- **Stale check before apply:** revalidate notes and folders. Suggestions whose note was edited, moved, or deleted since generation are marked **Outdated — Refresh**, excluded from Apply, and counted in an inline explanation; the remaining selection can still apply.
- **Apply:** atomic. All selected moves, folder creations, and duplicate Trash actions succeed together or nothing changes. Open notes stay open; split panes, scroll position, selection, and ink state survive; moving a note does not remount or reset the editor/canvas. Duplicate choices use the standard Trash path.
- **After apply:** close the sheet; show a confirmation toast such as "Moved 18 notes and sent 2 duplicates to Trash · Undo" with a ≥44×44 **Undo** action available long enough to act (at least ~10 seconds; stays until next unrelated action). Undo restores previous folder membership, removes newly created empty folders, and returns trashed notes from Trash. Announce the result politely.
- **Empty states:** "No changes suggested. Biology already looks organized." and "No possible duplicates found in Biology," each with **Close**.
- **Large batches:** up to roughly 40 suggestions use the sheet; larger runs use a full-screen review workspace with the same structure and sticky action bar.

**4. Settings → AI & Data**

- **Allow AI features** switch: turning it off hides AI entry points, stops pending generation, and leaves manual filing intact.
- Provider line: "[Provider] via the DragoNote server · Data policy", with what is sent. Update and re-confirm if the provider changes.
- Clear statement, which must remain true in tests: "Only notes you choose for an AI action are sent. Organizing never runs automatically and nothing is uploaded on launch."
- **AI suggestions:** pending count and **Clear suggestions**.
- **AI history:** recent sends ("24 notes sent to [Provider] · Dec 28") with **Delete AI history**.
- If preferences or memory are stored: show them and provide **Clear**.
- Per-notebook **Never send this notebook to AI**, also available in the notebook `•••` menu; default off. Locked and Trash notebooks are excluded automatically.
- If shipped experimentally, register the flag in `experimentalFlags.ts` with `defaultEnabled: false` and show the **Experimental** badge on both entry and toggle.

### States and behavior

| State / moment | Behavior | Recovery / next step |
|---|---|---|
| Default, no AI used | Manual sidebar unchanged; labeled **Organize with AI** available; no sparkle on folders. | Manual filing always works. |
| Scope / send confirmation | Sheet names provider, exact note count, sent and not-sent data; default scope is active notebook/note. | **Cancel** sends nothing. |
| Generating | Non-modal progress row with label, count, and **Stop**; app remains usable. | Stop keeps partial suggestions; offline/error shows **Try again**. |
| Offline / unavailable | Inline message near the trigger or inside the sheet; no upload attempt, no silent retry. | **Try again** when connected; manual moves remain. |
| Partial result | "Suggestions for 18 of 24 notes. 6 notes couldn't be processed." | Review 18, retry the 6, or discard. |
| Empty result | Explains no changes are suggested, distinguishes from error. | **Close**. |
| Review, nothing selected | Apply disabled with visible reason. | Select at least one suggestion. |
| Stale suggestions | Outdated rows labeled and excluded before apply. | **Refresh** to regenerate them. |
| Apply success | Toast with **Undo**; status announced; provenance recorded in AI history. | Undo restores folders and trashed notes. |
| Apply failure | Atomic rollback; nothing moved or trashed. | **Try again**; details available. |
| Duplicate review | Destructive choice never preselected; both notes shown with metadata and diff. | **Keep both**, or move one to Trash for 30-day recovery. |
| AI turned off | AI entries hidden; Settings explains how to turn them back on. | Manual filing unaffected. |

### Interaction details

- **Dismissal:** **Not now**, close button, or Escape closes review without applying and keeps pending suggestions. Backdrop tap closes the consent step (nothing sent) and review sheet (nothing applied); never discard unsaved scope choices silently.
- **Focus:** Opening the sheet moves focus to its title/first control, traps focus while modal, and returns focus to the invoking **Organize with AI** or **Review** control on close. Background is inert while the sheet is open. One sheet at a time.
- **Touch, Pencil, keyboard:** All actions are tappable at ≥44×44 px/pt. Pencil taps work like touch; hover never commits an action or is required for one. Full keyboard order, visible focus, and Escape support.
- **Responsive and pane-aware:** In split view or compact panes, the sheet is scoped to the active pane and never spans or blocks the other pane. Floating elements follow pane bounds through `folionote-layout-shift`. Duplicate comparisons stack vertically; before → after lines wrap. Orientation, sidebar, or divider changes preserve selections and scroll.

### Accessibility and motion

- **VoiceOver:** Labeled rows include full context and state, e.g., "Move 'Cellular Respiration' from Biology to Cell Biology, checked." The sparkle is decorative only and folded into the accessible label "Organize with AI." Duplicate pairs read as labeled "Note A" and "Note B" groups. Diffs use +/− or added/removed text labels, not color alone. Status, count, and selection state always include text or icon plus text.
- **Dynamic Type:** Supports up to 200% without clipping folder names or hiding the footer; rows reflow vertically; sticky footer leaves scroll clearance so the last row and focused control are never covered.
- **Announcements:** Generation start, completion, apply result, and failure use polite `role="status"`; do not steal focus. See [WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html).
- **Contrast:** AI identity and status meet WCAG 2.2 AA in both themes; no meaning depends on accent color alone.
- **Motion:** No sparkle shimmer, looping animation, or decorative gradient. Sheet presentation follows iPadOS conventions; reduced-motion mode replaces transitions with an instant change or dissolve. Motion never carries meaning alone.

### Copy

All strings are localizable in `en` and `es` via `src/lib/i18n.ts`, using full-sentence placeholders and ICU plurals rather than concatenated fragments. Copy uses "tap" on iPad and omits "we" in errors.

| Moment | Copy |
|---|---|
| Entry action | **Organize with AI** |
| Pending row | **AI suggestions (24)** |
| Send confirmation title | **Send 24 notes to [Provider]?** |
| Send confirmation body | DragoNote will send the titles and text of 24 notes in Biology to [Provider] through the DragoNote server to suggest folders and moves. Nothing changes until you tap Apply. Ink, PDFs, attachments, and other notebooks aren't sent. |
| Send primary / cancel | **Send 24 notes and get suggestions** · **Cancel** |
| Generating | **Organizing 24 notes with AI… 12 of 24** · **Stop** |
| Complete | **24 AI suggestions ready** · **Review** |
| Review status line | **Nothing has changed yet. Based on 24 notes in Biology. Sent to [Provider] on Dec 28.** |
| Sections | **Organize (18)** · **Possible duplicates (3)** |
| Apply | **Apply 18 moves** · **Not now** |
| Success toast | **Moved 18 notes into 3 folders** · **Undo** |
| Duplicate actions | **Keep both** · **Move older to Trash** · **Trash keeps notes for 30 days.** |
| Empty | **No changes suggested. Biology already looks organized.** · **Close** |
| Offline | **Organizing with AI needs a connection. Your notes are saved on this device.** · **Try again** |
| Error | **Couldn't get AI suggestions. No notes were changed.** · **Try again** |
| Partial | **Stopped after 12 of 24 notes. Review 12 suggestions or discard them.** |
| Stale | **2 suggestions are out of date. Refresh to review them.** |
| Settings section | **AI & Data** |
| Notebook exclusion | **Never send this notebook to AI** |

### Tradeoffs and rejected options

- **Option A — Autonomous organizer (the proposal):** rejected. It saves taps only when the AI is always right, while violating privacy, control, and non-destructive invariants. One wrong bulk move or deletion costs more trust than the feature can earn.
- **Option B — Chat-first AI assistant:** rejected for organizing. Conversation hides scope and consequences, and scanning or undoing 20 moves through prose is slow and error-prone. Structured review provides preview, per-item control, and atomic undo. Research AI remains the home for open-ended questions.
- **Option C — Structured "Organize with AI" suggestions (recommended):** adds one review step and requires an explicit connection and send for each run. In exchange it is inspectable, reversible, and safe for sensitive notebooks. Manual filing remains the always-available non-AI fallback; local/on-device grouping can later replace the cloud call without changing this interaction model.

### Acceptance checks

- [ ] Every launch makes zero AI network requests; no payload exists until the person taps a send-labeled button.
- [ ] Send confirmation names the provider, exact note count, what is sent, and what is not; **Cancel** sends nothing.
- [ ] Scope defaults to the active notebook or note; "all notebooks" requires explicit choice; excluded, locked, and Trash notebooks never appear in payloads.
- [ ] Generation is non-modal, labeled, shows **Stop**, and keeps the editor usable; offline shows the inline message and manual filing works.
- [ ] No folder membership changes before **Apply N moves**; Apply is atomic and reversible through Undo; failed apply changes nothing.
- [ ] AI cannot delete; duplicates require an explicit **Keep both** or **Move to Trash**; 30-day restore, links, ink, and attachments remain intact.
- [ ] Editing or moving a note after generation marks its suggestion outdated and prevents a wrong-folder move.
- [ ] Sparkle appears only alongside "AI" text on entry points and suggestions; no decoration on folder rows; Settings **AI & Data** includes provider, off switch, history clearing, and notebook exclusion.
- [ ] All controls are ≥44×44; keyboard, Escape, focus return, VoiceOver labels, polite announcements, 200% text, diff markers beyond color, and reduced motion pass.
- [ ] Split view, sidebar, and orientation changes preserve open notes, scroll, selection, and ink state without resetting the canvas.
- [ ] `en` and `es` strings fit without truncation; errors state what happened, impact on work, and next step.

### Open questions

- Which third-party provider and model will be used, and what are its verified retention and training terms? The current server uses Gemini via a server-held key; confirm terms before writing consent copy.
- Can the backend return structured per-note suggestions (note IDs, destination folder, rationale, duplicate pairs) and per-note progress without sending anything beyond selected note text? If not, scope v1 to notebook-level suggestions only.
- Is merge beyond **Keep both / Move to Trash** in scope? If so, it needs a merged-result preview and must move originals to Trash rather than destroy them.
- Should optional, previously consented background suggestion generation exist later? It would need separate scoped delegation, an activity log, and the same rule: never auto-apply.

### Manual and device checks

- [ ] VoiceOver walkthrough of send confirmation, review, apply, Undo, and focus return.
- [ ] Largest Dynamic Type sizes in compact split view: rows, diff cards, and sticky footer remain readable and operable.
- [ ] Airplane mode before and during generation: no silent retry, no queued upload, clear recovery.
- [ ] Pencil, touch, and keyboard operate every row action at ≥44×44; no action is hover-only.
- [ ] Reduce Motion enabled: no sparkle shimmer or decorative animation; sheet and toast remain understandable.
