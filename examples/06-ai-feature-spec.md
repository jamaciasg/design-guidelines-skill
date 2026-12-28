# Example 06 — AI "Summarize this notebook" feature spec (hypothetical)

**Teaching example.** This is a design exercise for a hypothetical DragoNote AI feature, not a description of an existing feature. It shows the `templates/design-spec.md` format and how to use the AI, wait, content, and DragoNote guidance together.

## Input

> Design an AI feature for DragoNote: "Summarize this notebook." It should work on iPad, help students review their notes, not surprise them with data usage, and not modify their notes. Most notebooks are text, but some contain ink strokes and PDFs. Offline-first matters.

## Output

# Summarize this notebook — design spec

## Decision
Add an **opt-in, review-first summary draft**: the person chooses a scope (current notebook; optional section selection), sees where processing happens and what will be sent, gets an editable summary with source-note links, and explicitly copies/inserts it only if they choose. **Autonomy level 2 (Draft)** — the feature never writes into notes automatically. Default to **on-device processing when available and sufficient**; if server processing is needed for larger/diagram content, disclose exactly what is sent and require consent before sending.

**Evidence:** Consensus + system-specific AI principles (Apple HIG Generative AI, Fluent Responsible AI/Wait UX, Carbon for AI, Atlassian Rovo UI) + DragoNote invariants. **Confidence:** high on interaction model; open questions on model availability and ink/PDF extraction quality.

## Context
- **User goal:** Review a notebook quickly, find key ideas, and decide what to study next without re-reading everything.
- **Platform / inputs:** iPad first, touch + Pencil + keyboard; split view; offline-first.
- **Existing system:** DragoNote tokens/components; in-app modal/sheet, status/toast; no browser alerts.
- **Constraints:** Never modify notes without explicit action; do not send personal notes to a server without clear permission; no dead end when AI is unavailable; accessible for VoiceOver and large text.

## Flow

1. **Entry point:** In the notebook header/overflow and in the empty editor state, show **"Summarize notebook"** with a small, labeled AI indicator (not a decorative sparkle everywhere). If no AI capability is available (feature off, model unavailable, offline with no on-device model), keep the action visible but disabled only if accompanied by an inline explanation + setup/retry action; never silently hide it. (Prefer showing it and explaining unavailability.)
2. **Scope sheet:** A compact sheet shows:
   - Notebook name and what's included: "24 text notes · 6 ink pages · 2 PDFs".
   - Processing location: "On this iPad" or "Sent to [Provider] for processing".
   - If server: a plain-language list ofwhat is sent ("Text of 24 notes and OCR text from ink/PDFs"), what is not sent (e.g., other notebooks), retention statement, and a **Continue** action that records consent for this run (not buried in a global disclaimer). [HIG · Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai)
   - For ink/PDF-only content with poor extraction, state limits ("Ink is read as handwriting text on this device; diagrams aren't interpreted") and offer a text-only scope.
   - **Generate summary** (primary) and **Cancel**.
3. **Generating:** Replace the sheet with/transition to a summary review surface (in-pane sheet or supporting pane, not a blocking full-screen spinner). Show a determinate step list when available: "Reading 24 notes… Summarizing… Linking sources…" with a **Stop** action that keeps partial results if safe. Under Reduce Motion, use instant state/text updates.
4. **Review draft:** Show the summary in an editable text area/review card labeled **"AI draft — check before using"**.
   - Each bullet/section that draws from notes has a subtle source link/chip ("Sources: Lecture 4, Ink page 3") that opens/previews the note; do not fabricate citations. If a claim cannot be tied to a source, omit it or mark it "Not found in your notes."
   - Actions: **Copy**, **Insert as new note** (explicitly creates a new note titled "Summary — [Notebook] · [date]"; does not overwrite existing content), **Regenerate**, **Discard**. Insert creates a normal editable note in the notebook and shows a toast "Summary added as a new note · Undo".
   - No auto-insert, no auto-save into the notebook, no silent overwrite.
5. **Feedback:** A lightweight "Was this summary useful?" with optional reason (missing key idea, wrong, too long) and a "Report a problem" link. Feedback is optional and never blocks closing.

## States and behavior

| State | Behavior | Feedback / copy | Recovery |
|---|---|---|---|
| Feature unavailable | Action disabled with explanation + setup/retry | "Summaries aren't available offline. Summarize on this iPad after enabling on-device AI, or reconnect." | Link to settings / retry when online |
| Scope / consent | Sheet with scope, data disclosure, primary Generate | "24 notes will be summarized on this iPad." | Cancel returns with no data sent |
| Generating | Progress by stage, Stop button, rest of app usable | "Reading notes… (2 of 4)" / "Generating summary…" | Stop keeps partial draft if available; retry |
| Partial extraction | Draft shows what was included/excluded | "2 PDF pages had no readable text and were skipped." | Edit scope and regenerate |
| Success | Editable draft + sources + actions | "AI draft — check before using. Based on 24 notes." | Insert as new note (undoable), copy, discard |
| Error | Inline persistent error in summary surface; draft input preserved | "Couldn't finish the summary. Your notes weren't changed. Try again." | Retry, narrower scope, use on-device/offline option |
| Offline no local model | Explain unavailability; link to non-AI options | "Summaries need a connection unless on-device AI is enabled." | Retry when online; manual outline templates |
| Consent declined | No request sent | Return to notebook with no changes | Entry remains available |

## Accessibility
- Sheet/dialog: accessible title ("Summarize notebook"), `aria-modal`, focus trap, Escape/Cancel, focus restored to trigger.
- All controls ≥44×44px; summary text uses Dynamic Type-friendly sizing and wraps; no fixed-height clipping at 200% text.
- Live status announcements for "Reading notes…", "Summary ready", and errors (`role="status"`/`aria-live="polite"`); do not move focus while generating. When generation completes, keep focus where it is and announce readiness with a clear route to the draft.
- `Stop` is a real button, keyboard reachable; focus never trapped in a progress animation.
- Source links have accessible names that include the note/section, not "click here".
- Motion: subtle progress transitions only; respect Reduce Motion; no shimmer if reduced motion is on.
- Contrast 4.5:1 for body, 3:1 for AI label/badges and controls; AI indicators include text, not color alone.

## Copy

| Context | Copy |
|---|---|
| Entry | "Summarize notebook" (with small "AI" label) |
| Scope title | "Summarize 'Biology 201'?" |
| On-device scope | "This summary will be generated on this iPad. Your notes stay on this device." |
| Server scope | "To summarize this notebook, the text of 24 notes (and text extracted from 2 PDFs) will be sent to [Provider]. Other notebooks aren't included. [Provider] deletes the content after processing." (only if true) |
| Generating | "Reading notes… 12 of 24" / "Generating summary…" |
| Draft label | "AI draft · Check before using" |
| Insert | "Insert as new note" → toast: "Summary added as a new note · Undo" |
| Error | "Couldn't finish the summary. Your notes weren't changed. Try again." |
| No sources found | "No relevant sources were found in this notebook. Try a narrower scope or add more notes." |

## Privacy and trust
- Never send notebook content before the scope/consent screen confirms what is sent and where. Do not use one blanket onboarding consent for all future notebooks.
- No training on user notes unless explicit opt-in; state this plainly where data is sent. [HIG · Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai)
- Do not use AI to fabricate citations; sources must link to real notes/pages. [Fluent · Responsible AI](https://fluent2.microsoft.design/responsible-AI/), [Fluent · AI harm](https://fluent2.microsoft.design/ai-harm/)
- Output labeling uses text + consistent non-decorative AI signifier; do not use gradients/sparkles as decoration. [Carbon · Carbon for AI](https://www.carbondesignsystem.com/building-blocks/foundations/carbon-for-ai), [Atlassian · Rovo UI](https://atlassian.design/rovo-ui/about-rovo-ui)
- No agent/autonomy: this feature does not act on its own; it's strictly Draft level.

## Rejected options
- **Inline ghost summary inserted live into the note:** risks accidental edits/overwrites and makes AI authorship ambiguous. Rejected.
- **Auto-generating on notebook open:** violates opt-in, sends data without context, and interrupts. Rejected.
- **A separate full-screen chat tab as the only entry:** separates assistance from the notebook and makes scope/linking harder. Rejected; review surface stays in the notebook's context (sheet/supporting pane).
- **Silent server fallback:** rejected; processing location must be disclosed.

## Acceptance checks
- [ ] Entry action clearly labeled AI; unavailable state explains why + what to do.
- [ ] Scope screen lists notebook contents and processing location; no content leaves device before explicit Generate/Continue.
- [ ] Generating state has stage text, Stop, no frozen UI; under Reduce Motion no shimmer/slide.
- [ ] Draft is editable, has real source links, and cannot modify existing notes.
- [ ] Insert creates a new note, is undoable, and does not overwrite; Copy/Discard work without side effects.
- [ ] Errors preserve notes and allow retry; offline behavior is explicit; no dead end.
- [ ] VoiceOver order/announcements, focus, targets, contrast, and 200% text pass.
- [ ] Feedback path is optional and accessible.

## Manual / device checks
- [ ] Run on iPad in airplane mode with no on-device model: unavailability copy and fallback work.
- [ ] Run in split view: sheet/pane stays within the owning pane across sidebar/divider changes.
- [ ] Test with a notebook containing handwritten ink and scanned PDF pages; verify skipped-content disclosure and source links.
- [ ] Verify server disclosure/consent copy against the actual provider contract and retention policy before shipping.

## Sources
- [HIG · Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai) · [HIG · Privacy](https://developer.apple.com/design/human-interface-guidelines/privacy)
- [Fluent · Responsible AI](https://fluent2.microsoft.design/responsible-AI/) · [Fluent · AI harm](https://fluent2.microsoft.design/ai-harm/) · [Fluent · Wait UX](https://fluent2.microsoft.design/wait-ux/)
- [Carbon · Carbon for AI](https://www.carbondesignsystem.com/building-blocks/foundations/carbon-for-ai)
- [Atlassian · Rovo UI](https://atlassian.design/rovo-ui/about-rovo-ui) · [Atlassian · AI interaction guidelines](https://atlassian.design/rovo-ui/ai-interaction-guidelines)
- DragoNote `UX_GUIDELINES.md` / `AGENTS.md` (pane awareness, 44px targets, no browser dialogs)
