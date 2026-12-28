# AI organizer proposal — design review

## Verdict
**Reject as written.** The proposal pairs an unprompted bulk export of personal notebooks with unreviewed, destructive cleanup on first launch. Replace it with an opt-in, selection-scoped assistant that prepares suggestions, requires review, and applies only reversible changes with undo.

**Scope:** Proposal text only; no code, rendered UI, or device behavior was inspected.  
**Assumption:** The assistant uses a remote third-party model and ships as an experimental feature (default off per `docs/EXPERIMENTAL_FEATURES.md`).  
**Tradeoff:** One extra review step costs a confirmation; it buys informed consent, accuracy, and recovery. No launch-time auto-apply variant is worth retaining.

**Evidence labels:** *Platform* = Apple HIG; *Consensus* = cross-system agreement; *Project invariant* = DragoNote docs; *House* = this review's recommendation.

## Findings

### Blocker

- **Silent bulk upload at launch** — Proposal: “On launch it uploads all notebooks to a third-party model.”
  - **Why it matters:** Sending all study notes to a third party requires informed permission in context: who receives them, what is sent, why, and for how long. A Settings disclaimer is not consent, and whole-vault upload violates data minimization and DragoNote's offline-first/local-first promise. *Platform:* [HIG · Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai), [HIG · Privacy](https://developer.apple.com/design/human-interface-guidelines/privacy); *Consensus:* [Fluent · Responsible AI](https://fluent2.microsoft.design/responsible-AI/).
  - **Fix:** Remove launch-time upload. Start only from an explicit `Organize with AI…` action. First use opens a scope-and-consent sheet naming the provider, exact notes and fields sent, retention/training terms, and local vs remote processing, with `Send 24 notes` and `Not now`.
  - **Verify:** A cold launch makes zero AI requests; declining sends nothing.

- **AI-triggered deletion of “duplicates”** — Proposal: “deletes ‘duplicate’ notes.”
  - **Why it matters:** Semantic similarity is not identity; notes about the same topic can both matter. Silent deletion is data loss and violates DragoNote's 30-day Trash + Restore invariant; Apple says to ask before destructive or on-behalf actions. *Platform:* [HIG · Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai), [HIG · Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts); *Project invariant:* `UX_GUIDELINES.md` §5.
  - **Fix:** Never delete. Exact copies can be detected locally by content hash without any upload. Treat near-duplicates as “Possible duplicates”: side-by-side previews, modified dates, match reason, and `Keep both` as default. Only an explicit per-note choice may `Move [title] to Trash`, using the existing 30-day Trash and Restore toast. No permanent-delete action exists in this flow.
  - **Verify:** Default leaves all notes intact; no assistant path calls permanent delete; restoring from Trash works.

### High

- **Automatic reorganisation has no preview, consent, or undo** — Proposal: “automatically reorganizes notes into AI-chosen folders.”
  - **Why it matters:** Folder structure is part of the user's memory and mental model; AI-guessed folders can be wrong, and moving notes without review is a consequential change on the user's behalf. AI-rearranged workspaces are a control-sensitive emerging pattern. *Platform:* [HIG · Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai); *Consensus:* [Fluent · Responsible AI](https://fluent2.microsoft.design/responsible-AI/); *House:* emerging-pattern radar.
  - **Fix:** Generate an editable draft plan. Nothing moves until the user accepts suggestions and taps `Apply N changes`; undo restores exact prior locations; an activity log records what changed.
  - **Verify:** No folder changes before Apply; Undo restores every original path.

- **Disclosure is buried in Settings and the sparkle is ambiguous** — Proposal: “shows a sparkle icon on the folder list and a one-line disclaimer in Settings.”
  - **Why it matters:** AI must be identified at the point of use; a Settings line is neither timely nor detailed enough to inform consent. A bare sparkle could be an action or a provenance badge — as an entry point it lacks a label, as a list marker it implies every folder is AI-made — and icon-only meaning is inaccessible. *Consensus:* [Carbon · Carbon for AI](https://www.carbondesignsystem.com/building-blocks/foundations/carbon-for-ai), [Atlassian · AI interaction guidelines](https://atlassian.design/rovo-ui/ai-interaction-guidelines).
  - **Fix:** Label the entry `Organize with AI…` (sparkle + text) in the folder `•••` menu or a labeled sidebar action, with an `Experimental` badge while gated. Label the draft `AI draft — review before applying` and rows `Suggested by AI`. Drop the bare folder-list sparkle. Expand Settings into an “AI assistant” section covering provider, data sent/not sent, recent activity, and off control.
  - **Verify:** AI labels exist at entry, draft, and row level; VoiceOver announces them; folder list has no unexplained icon.

- **No scope choice, off switch, or non-AI fallback** — unaddressed.
  - **Why it matters:** “All notebooks” includes unrelated, private, locked, or trashed notes; users must be able to choose a subset, and an offline-first app must keep working when the model is unreachable. *Platform:* [HIG · Privacy](https://developer.apple.com/design/human-interface-guidelines/privacy), [HIG · Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai); *Consensus:* [Fluent · Responsible AI](https://fluent2.microsoft.design/responsible-AI/); *Project invariant:* `AGENTS.md`.
  - **Fix:** Default scope to the notebook, folder, or selection the action was opened from — never preselect “All notebooks.” Show note count and content types; send plain text only unless the user explicitly expands scope; exclude Trash and locked notes by default. Provide a scope picker and a permanent non-AI path (`Organize manually`). Offline: “AI organizer needs a connection. Your notes are unchanged.” with `Retry` and `Organize manually`. Off switch stops future calls.
  - **Verify:** Network payload matches the scope summary; offline never blocks core work; off blocks new requests.

### Medium

- **No wait, cancel, failure, provenance, or correction states** — unaddressed.
  - **Why it matters:** Remote generation needs labeled progress, a usable app while waiting, cancel that preserves partial work, specific recovery, inspectable reasons, and a feedback route. *Consensus:* [Fluent · Wait UX](https://fluent2.microsoft.design/wait-ux/), [Fluent · AI harm](https://fluent2.microsoft.design/ai-harm/), [Atlassian · AI interaction guidelines](https://atlassian.design/rovo-ui/ai-interaction-guidelines); *Accessibility:* [WCAG 4.1.3 Status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html).
  - **Fix:** Persistent status “Reviewing 24 notes… 12 of 24” with `Cancel` (determinate when known); stopped runs offer `Review partial draft` / `Discard`. Failures name the problem and offer `Retry` / `Organize manually`. Each suggestion shows why and which notes it came from; `Not useful` / `Regenerate`; announce progress and completion politely.
  - **Verify:** Cancel stops work and preserves partial draft; errors leave notes untouched; status is announced.

## What works
- Names real friction: filing notes and finding duplicates is tedious.
- The feature can stay narrowly scoped: folder suggestions and duplicate candidates only — never rewriting note bodies.
- A sparkle can work as a secondary AI cue when paired with text and used only on AI-owned surfaces.

## Redesigned interaction: opt-in organizer with review-before-apply

**House recommendation.** Move from launch-time autonomy to the lowest adequate level: suggest → editable draft → explicit Apply → undo. No automatic upload, no auto-apply, no AI delete.

**Flow**

1. **Enable (if experimental).** `Settings → Experimental Features → AI organizer`, default off, marked `Experimental`. Enabling exposes the entry point only; it is not upload consent. The same switch is the off control in the AI section.
2. **Start and set scope.** `Organize with AI…` in the notebook/folder `•••` menu (or labeled sidebar action when enabled) opens a sheet: “Send 24 notes from Biology to [Provider]. Titles and text only; ink, PDFs, and attachments stay on this device.” Include provider/retention/training link, scope picker, primary `Send 24 notes to [Provider]`, secondary `Not now`. Prefer an on-device run where feasible and label it “On-device — nothing is sent.”
3. **Run without blocking.** Dismiss to an inline status row in the owning pane or sidebar: “Reviewing notes… 12 of 24” + `Cancel`; the rest of the app stays usable. On completion show `Draft ready · Review`; do not steal focus from drawing or typing.
4. **Review the draft.** Nonmodal side panel at regular widths, sheet at compact widths; pane-contained via `folionote-layout-shift`. Header: `AI draft — review before applying` + “Based on 24 notes in Biology,” sparkle paired with text.
   - **Folder suggestions:** note → destination, editable name for any new folder, existing-folder picker to retarget, reason, `Accept` / `Reject`.
   - **Possible duplicates:** side-by-side card with title, modified date, opening text, expandable full previews, and match reason; default `Keep both`; other choices `Move [title] to Trash` or `Not a duplicate`. Never a permanent-delete button.
   - **Footer:** `Apply N changes` (helper “Accept at least one change” when N = 0), `Discard draft`, and `Regenerate` when results are poor.
5. **Apply and recover.** Apply is a single reversible batch. Summary toast: “Moved 4 notes to Cell Biology · Moved 2 possible duplicates to Trash · Undo.” Undo restores original folder paths; open tabs and editor state stay intact; Trash keeps 30-day recovery + Restore. Sync conflicts use `ConflictResolverModal`, never silent overwrite. Activity log entry: “Suggested by DragoNote AI · Applied by you · [date] · [provider] · scope | changes,” with undo where available.
6. **Manage in Settings.** Dedicated “AI assistant” section: provider and terms, data sent/not sent, remembered preferences (view/edit/clear), recent activity, off switch. Turning off prevents future calls; it does not hide or erase existing notes.

**States and accessibility**
- Empty draft: “No changes suggested. 24 notes reviewed.” with `Done` / `Regenerate`. Partial: `Review partial draft` / `Discard`. Error/offline: specific cause + `Retry` / `Organize manually`.
- All controls ≥44×44 px; no hover-only or gesture-only path; visible text labels, not icon-only meaning.
- Sheet uses dialog semantics, labelled title, focus trap, and returns focus to `Organize with AI…` on close. Nonmodal panel leaves the workspace interactive. Progress and completion use `role="status"` / `aria-live="polite"` and never steal focus.
- Respect Dynamic Type/large text (test to 200%), Reduce Motion, and Increase Contrast; copy localizes cleanly into `en` and `es` with expansion room. [HIG · Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility), [WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html).

## Acceptance checks
- [ ] **Cold launch and offline:** with the feature enabled, launch makes zero AI network requests and changes no notes or folders; editing, manual organizing, and Trash work offline.
- [ ] **Opt-in and scope:** flag defaults off with `Experimental` badges; first run explains provider, data terms, and scope; `Not now` sends nothing; the request matches the scope preview and excludes unselected notes/attachments.
- [ ] **Review gate and recovery:** no folder or note changes occur before `Apply N changes`; toast names exact counts and destinations; `Undo` restores every original folder path; activity log records the run.
- [ ] **Duplicate safety:** duplicate cards default to `Keep both`; no route in the assistant permanently deletes a note; any Trash action lands in the 30-day Trash with a Restore toast.
- [ ] **Run states:** progress is labeled and cancellable; cancel preserves a partial draft; offline or failure leaves notes unchanged and offers a next step.
- [ ] **Accessibility and iPad:** all controls ≥44×44 px, VoiceOver and keyboard operable, status announced, focus returned; compact widths use a sheet, regular widths stay inside the owning pane; 200% text and Reduce Motion do not clip or break the flow.

## Manual / device checks
- [ ] Airplane-mode cold launch with network capture: zero AI calls, no changes.
- [ ] VoiceOver pass over enabling, scope sheet, draft review, duplicate card, Apply/Undo toast, and activity log; verify focus return.
- [ ] Split view and orientation changes: sheet/panel stays in its pane and never covers its trigger.
- [ ] iPadOS large text, Reduce Motion, and Increase Contrast: text wraps, motion is optional, contrast passes.
