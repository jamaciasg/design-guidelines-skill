# DragoNote AI Assistant — Proposal Review & Redesign

**Scope:** Written proposal only — no screens, code, or live app inspected. Visual and VoiceOver behavior below are design requirements, not observed facts.
**Not verified:** Real iPad rendering, ink/annotation handling of merged notes, actual privacy posture of the third-party provider.

## Verdict

The proposal inverts the autonomy ladder: it runs the highest-risk autonomy level (bulk upload, autonomous restructuring, autonomous deletion) with the lowest-risk disclosure (a Settings footnote and a decorative icon). Every element of it must change before shipping; the underlying value — helping students organize and deduplicate notes — is worth keeping at a much lower autonomy level.

## Findings

### Blocker

- **Bulk upload of all notebooks to a third-party model on launch, with no consent or scope choice**
  - **Evidence:** "On launch it uploads all notebooks to a third-party model."
  - **Why it matters:** Sends the user's entire corpus off-device by default. Consent must be requested at the moment of need, explaining what is requested, why, and what happens if declined ([HIG · Privacy](https://developer.apple.com/design/human-interface-guidelines/privacy); [HIG · Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai)). This also contradicts DragoNote's local-first, offline-first, calm-and-non-destructive product character (project invariant, `references/profiles/dragonote.md`).
  - **Fix:** AI is off by default. Nothing leaves the device until an explicit opt-in that names the data scope (selected notebooks vs. all), the provider, what is stored, and how to turn it off. Prefer on-device processing where sufficient; disclose when content is sent to a provider vs. processed locally.
  - **Verify:** With AI declined or untouched, zero network egress of note content; declining does not shame the user or degrade the non-AI app.

- **Autonomous deletion of "duplicate" notes**
  - **Evidence:** "…and deletes 'duplicate' notes."
  - **Why it matters:** AI duplicate detection produces false positives; silent deletion of study material is the worst possible failure mode. Apple says avoid automating destructive or hard-to-undo actions and confirm significant actions on someone's behalf ([HIG · Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai)); the autonomy ladder requires preview, scope, and confirmation before data-changing actions. DragoNote's invariant is that deletion means Trash — recoverable 30 days with an immediate Restore toast.
  - **Fix:** Never delete. Surface candidates as a reviewable list with side-by-side comparison (text, ink, and annotations preserved), and let the user choose Keep both / Merge / Move to Trash. Deletion is always a Trash move with the existing Restore toast.
  - **Verify:** No note is removed without a user tap on a review sheet; every removal is restorable from Trash for 30 days.

- **Autonomous reorganization into AI-chosen folders**
  - **Evidence:** "automatically reorganizes notes into AI-chosen folders."
  - **Why it matters:** Silently rewrites the user's information architecture and breaks spatial memory; the emerging-patterns radar explicitly classifies "agents that act without per-action confirmation" and "UI that rearranges the workspace" as experiments requiring scope, audit trail, and rollback (`references/synthesis/emerging-patterns.md`). It also violates the default sidebar posture invariant (Notebooks mode, stable structure).
  - **Fix:** Produce a reorganization **plan as a draft** (autonomy level 2–3): proposed folder tree, per-note moves with rationale, preview before apply, batch-level undo, and an activity log. Existing folders and note locations are never changed without an explicit Apply.
  - **Verify:** After a full run, the user can see every proposed change, apply selectively, and undo a batch; untouched notes stay exactly where they were.

### High

- **Sparkle icon on the folder list mislabels AI involvement**
  - **Evidence:** "It shows a sparkle icon on the folder list."
  - **Why it matters:** AI visual language must identify AI use, not decorate unrelated surfaces (Carbon is explicit that AI styling is strictly for identifying AI use — [Carbon for AI](https://www.carbondesignsystem.com/building-blocks/foundations/carbon-for-ai)). Here the sparkle sits on folders the user created, while the actual AI actions (upload, reorganize, delete) are unlabeled at the point of use. An icon alone also can't carry status for assistive tech.
  - **Fix:** Move AI marking to where AI acted: the suggestion sheet, each flagged duplicate, and assistant activity entries — always paired with a text label. A sparkle is acceptable as the AI affordance only on those artifacts.
  - **Verify:** Every AI-generated item is identifiable by text + icon; user-created folders show no AI marker.

- **One-line Settings disclaimer is not disclosure or consent**
  - **Evidence:** "a one-line disclaimer in Settings."
  - **Why it matters:** Disclosure belongs at the moment of need and must explain data use concisely and specifically ([HIG · Privacy](https://developer.apple.com/design/human-interface-guidelines/privacy)); background AI work must be transparent about what is sent, stored, and done ([Fluent · Responsible AI](https://fluent2.microsoft.design/responsible-AI/)). A buried footnote after the fact inverts consent.
  - **Fix:** First-use consent sheet (what/why/provider/decline consequence) + a discoverable AI & data page in Settings with provider details, data scope, memory/preferences view-and-clear, and an off switch.
  - **Verify:** A new user can answer "what left my device, to whom, and how do I stop it?" without hunting through Settings.

### Medium

- **No off switch, activity log, pause/stop, or undo** for a feature that restructures data. Level-4+ delegation requires scope, log, and stop control ([Atlassian · AI interaction guidelines](https://atlassian.design/rovo-ui/ai-interaction-guidelines)); at minimum, pause/stop and undo must exist for long runs ([Fluent · Wait UX](https://fluent2.microsoft.design/wait-ux/)).
- **Offline behavior undefined.** DragoNote is offline-first; when the provider is unreachable there must be no dead end — the non-AI workflow stays fully functional and AI states stay honest ("Waiting for connection").
- **Status announcements.** Progress and completion of AI runs must be labeled ("Organizing 12 notes…"), politely announced, and never steal focus ([WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)).

## What works

- Duplicates and organization are real pain points for study-note users; the problem is worth solving.
- The proposal shows transparency instinct (a visual marker, a disclosure) — the placements are wrong, but the intent aligns with the guidance.
- Cleanup as a discrete, reviewable task is the right shape once autonomy is lowered.

## Redesigned interaction — what changes

**Flow (autonomy level 1–3, user-initiated):**

1. **Off by default.** The assistant appears as a prompt starter / "Organize my notes" entry point, not a launch event. First tap opens a **consent sheet**: which notebooks may be used, on-device vs. third-party processing, what is stored, off switch. Declining is one tap and costs nothing.
2. **Suggestions, not actions.** The assistant produces two review surfaces:
   - **Organization plan** — proposed folder tree with per-note moves and short rationales; apply All / per group / per note.
   - **Duplicate review** — side-by-side pairs (text, ink, annotations); Keep both / Merge / Move to Trash.
3. **Safe execution.** Every applied move and every Trash move is undoable (undo toast / activity log entry); Trash keeps the existing 30-day Restore path. Nothing is permanent.
4. **Visible work.** Long runs show labeled progress with **Stop** (partial results preserved), completion is announced politely, and results land in an **Activity log**: "Assistant suggested 14 moves · you applied 9 · 3 trashed."
5. **Honest AI marking.** Sparkle + text label only on AI artifacts (plan sheet, flagged duplicates, log entries). Folder list stays clean.
6. **Graceful offline.** Full manual organization/search always works; AI shows "Waiting for connection" or is disabled with an explanation — never a silent failure.

**Key states:** invited (off) → consented → processing (labeled progress + Stop) → results (review sheet) → applied (undoable, logged) → offline/partial → error (specific, recoverable: "Couldn't reach the AI service. Your notes are safe on this device.").

**Safety & accessibility deltas:** review-sheet actions are ≥44×44px touch targets reachable without hover; AI items carry text labels for VoiceOver; progress uses polite live-region announcements; sheet dismissal returns focus to the trigger; reduced-motion path for any AI animation; all copy localizable (`en`/`es`), outcome-naming verbs ("Move 3 notes to Trash"), no "we."

## Acceptance checks

1. With AI never enabled, zero note content leaves the device, and all organization features work fully offline.
2. No note is deleted except by an explicit user tap in the duplicate review sheet, and every deletion is restorable from Trash for 30 days with a Restore toast.
3. No folder structure changes without a preview and an Apply; any applied batch can be undone from the activity log.
4. Every AI-generated item is labeled with text + icon at the point of use; no AI marker appears on user-created folders.
5. Stop during a run preserves partial usable output; completion and errors are announced politely without stealing focus.
6. VoiceOver can complete consent → review → apply → undo without sighted assistance; focus returns to the triggering control after each sheet.

## Manual iPad checks (flag for device testing)

- [ ] VoiceOver operates the consent sheet, review sheets, and activity log; status announcements are polite and non-intrusive.
- [ ] Review-sheet targets are comfortable with pencil and fingers in both handedness modes; popovers/sheets stay inside the active pane in split view.
- [ ] Reduced Motion and large text set on device: no clipping, no motion-only meaning.
- [ ] Offline toggle: AI states honest, non-AI workflows unaffected, sync state remains truthful after an AI session.
