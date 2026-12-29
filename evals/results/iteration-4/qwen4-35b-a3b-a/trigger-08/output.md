# Feature Design: "Recap" — AI Summaries That Never Touch Your Notes

## Design Principles

1. **Notes are immutable.** The app never rewrites, appends to, or annotates an original note. A summary is always a *separate artifact* the user can choose to create, keep, or delete.
2. **Privacy by default, not by policy page.** Processing happens locally when possible; anything that leaves the device is opt-in, per-note, and visible in the UI.
3. **User-initiated only.** No background summarization, no "smart" auto-summaries, no summaries generated on open. The user explicitly asks for one.
4. **Deletable and explainable.** Every summary shows where its content came from, and deleting it (or the source note) removes it completely.

---

## Core UX

### Entry points
- **Per note:** a "Summarize" action in the note's overflow menu.
- **Selection:** summarize only a user-highlighted passage (explicit scope beats whole-note by default for long notes).
- **Batch (opt-in):** "Summarize this notebook" — shows a preview list of what will be processed and where processing will happen *before* any work starts.

### The summary artifact
- Created as a linked card, either pinned to the top of the note or stored in a "Recaps" section — the user picks when creating it, and can move it later.
- The card shows: **source note link, creation time, model used (on-device vs. cloud), and length**. Tapping "sources" highlights the passages in the original note the summary drew from — transparency without mutation.
- Actions: copy, share, pin, delete, regenerate. Regeneration replaces the *summary card*, never the note.

### Explicit edit boundary
- Users can edit summary text themselves (it's their artifact), but the app never proposes edits to notes, even "improve this sentence" flows that write back. If a user wants to refine a note, they do it in the note editor like any other edit.

---

## Privacy & Processing Architecture

### Tiered processing (shown in the confirm dialog)
| Tier | When | Data flow |
|---|---|---|
| **On-device** (default) | Small/medium notes | Local model; nothing leaves the device |
| **Private cloud** (opt-in) | Long notes or richer summaries needing more capability | E2E-encrypted payload, zero-retention endpoint, no training on content, per-request keys |
| **Never** | Passwords flagged sections, notes in "Locked" notebooks | Feature disabled for that content; UI states why |

### Concrete safeguards
- **Scope preview:** before cloud processing, show exactly which note/selection will be sent, to which provider, under which retention terms. One tap to cancel.
- **Redaction pass:** regex/heuristic detection of obvious secrets (API keys, card numbers) with a "these look sensitive — exclude?" prompt before sending.
- **No telemetry of content:** analytics record that a summary was created and its length/latency — never its text or the note's text.
- **Local-first cache:** summaries stored encrypted on device; cloud tier keeps nothing after the response.
- **Kill switch:** a single setting — "Disable all AI features" — plus per-notebook opt-out.

---

## Technical Notes

- **On-device model:** a small quantized summarization model (e.g., a 1–3B parameter distilled model via Core ML / ONNX Runtime) with graceful degradation — if the device can't run it, offer the cloud tier or a non-AI fallback (extract first/last sentences, list headings).
- **Chunking:** long notes are summarized hierarchically (chunk → chunk summaries → final), with the confirm dialog estimating cost/time upfront.
- **Determinism of the invariant:** the summary writer has write access *only* to the recaps store — architecturally, there is no code path from the summarization module to the note database. This makes "never edits notes" a testable invariant, enforced with an automated test that runs the full summarize flow against a canary note and asserts the note's content hash is unchanged.
- **Streaming:** stream the summary into the card so users see progress; a "stop" button aborts and discards partial output.

---

## Edge Cases

- **Note edited after summary exists:** card shows "Summary may be outdated — source changed" with a regenerate action. Never auto-refresh.
- **Note deleted:** summary is tombstoned immediately; "source no longer available" state; hard-deleted with the note per the user's trash settings.
- **Offline:** on-device tier works; cloud tier queues nothing silently — it just shows "requires connection."
- **Multilingual / mixed content:** language detected locally; summary language matches the note by default with a manual toggle.

---

## Rollout Plan

1. **Phase 1:** On-device summaries for notes under ~2k words, manual trigger only.
2. **Phase 2:** Selection-scoped summaries + sources highlighting.
3. **Phase 3:** Opt-in private-cloud tier for long notes, with the scope-preview dialog.

The success metric that matters most isn't usage — it's **zero incidents of note mutation** and a trust survey where users understand exactly what leaves their device. Want me to draft the confirmation-dialog copy, the data model for the recaps store, or a spec for the automated "notes are immutable" test?
