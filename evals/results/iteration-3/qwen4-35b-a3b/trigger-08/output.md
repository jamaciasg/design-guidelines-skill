# AI Summarization Feature Design — "Insights"

A privacy-first summarization layer for a notebook app, built on two hard constraints: **note content never leaves the device without explicit consent**, and **the AI never modifies a note**.

---

## 1. Design Principles

| Principle | Implication |
|---|---|
| **User-initiated only** | No background summarization. Every summary results from an explicit action. |
| **Non-destructive** | Summaries are separate artifacts linked to notes, never written into note bodies. |
| **Local-first** | On-device model is the default; cloud is an explicit, per-scope opt-in. |
| **Transparent** | The user always knows *what* was processed, *where* (local vs. cloud), and *why* (which note, which revision). |
| **Reversible & disposable** | Summaries can be regenerated, versioned, and deleted with one action. |

---

## 2. User Experience

### Entry points
- **Note toolbar / context menu:** "Summarize this note"
- **Selection toolbar:** "Summarize selection" (only the highlighted text is processed)
- **Notebook level:** "Generate digest" across a notebook, tag, or search results
- **Command palette:** `Summarize: …` for keyboard-first users

### Summary types
- **TL;DR** — 1–2 sentences
- **Key points** — bullets
- **Action items** — extracted tasks/deadlines (checkboxes the user can act on, but still *not* written into the note)
- **Outline** — structural skeleton of a long note

### The summary surface
- Summaries render in a **side panel or a dedicated "Insights" view**, visually and structurally separate from the note editor.
- Each summary shows: source note(s), summary type, model used (local/cloud badge), generation time, and a **staleness badge** if the note has changed since.
- Actions per summary: **regenerate**, **copy**, **share/export**, **delete**, **restore previous version**.
- Optional **"Pin to note"**: creates a *link* shown in the note's metadata area — it does not alter the note's content. If a user wants text inside the note, they explicitly copy it, or use a preview-confirmed "Insert as new section" command that is undoable and attributed ("Inserted by Insights, <date>"). This is the *only* path that touches note content, and it's always a deliberate user action.

---

## 3. Privacy Architecture

### Model execution tiers

| Tier | Default? | Data flow |
|---|---|---|
| **On-device** | ✅ Yes | Note text → local model runtime (e.g., MLX/Core ML on Apple platforms, llama.cpp-class runtime elsewhere). Nothing leaves the device. |
| **Cloud API** | ❌ Opt-in | Requires explicit enablement. Zero-retention API terms, no training on user content, payload deleted after generation. |
| **Hybrid prompt** | — | For very long notes on local models: "Local summarization may take a while. Send to cloud model instead?" — shown once per request, never auto-applied. |

### Controls (Settings)
- **Master AI switch** — off by default; enabling it only turns on *local* processing.
- **Cloud summarization** — separate toggle, per-workspace granularity, with a plain-language description of what is sent.
- **Exclusion list** — mark notebooks/tags as "Never summarize" (for sensitive material); enforced at the pipeline level, not just hidden in UI.
- **Audit log** — every AI request recorded locally: timestamp, scope, tier (local/cloud), token count. No content stored in the log.
- **Telemetry** — aggregate counts only (requests, latency, regen rate); never note content; opt-outable.

### E2EE compatibility
If notes are end-to-end encrypted, the server physically cannot summarize them — which reinforces the local-first design: decryption and inference both happen on-device, and cloud tier is simply unavailable for E2EE notebooks.

### Data minimization
- Process only the needed scope: selection → selection text only; whole note → body text only (no attachments, no cross-note metadata beyond what the digest scope requires).
- Caching keyed by `(content hash, model, summary type)` avoids recomputation without storing redundant copies.

---

## 4. Non-Destructive Guarantees (enforced, not just promised)

1. **Separate storage:** summaries live in their own store, referenced by note ID + content revision hash. The note document is never a write target of any AI code path.
2. **Code-level guard:** the AI service module has no import/access to the note-writing API — enforceable via a lint rule or module boundary in review.
3. **Staleness detection:** hash the note body when a summary is generated; if the hash changes, the summary is flagged "Note has changed since this summary" with a regenerate button. Old summaries are kept as versions, never silently overwritten.
4. **No auto-insert, ever:** the rendering layer has no pathway that places summary text into the editor without a confirmed user command.

---

## 5. Technical Pipeline

```
User action
   → Scope resolver (note / selection / digest set)
   → Exclusion check (never-summarize list)
   → Context builder (text only, minimal metadata)
   → Prompt assembly (type-specific template)
   → Model runner (local adapter | cloud adapter, streaming)
   → Post-process (length control, structure validation)
   → Persist to summary store (linked to note revision hash)
   → Render with provenance + staleness metadata
```

**Prompt design notes:**
- System prompt enforces *faithful* summarization: no fabrication, no advice, no content beyond the source.
- Type-specific output contracts (bullets for key points, checkbox list for action items).
- Preserve the note's language; handle mixed-language notes by summarizing in the dominant language unless told otherwise.

**Long notes:** chunked map-reduce summarization with visible progress ("Part 3 of 8"), rather than truncation.

---

## 6. Trust & Safety Details

- **Provenance links:** each summary bullet can cite the source passage; clicking jumps to it in the note. This directly mitigates hallucination risk and builds trust.
- **Honest labeling:** cloud-tier summaries carry a visible badge; local ones say "On-device."
- **Disclaimer placement:** subtle but present — "AI summaries can miss or misread details; the note remains the source of truth."
- **Empty/short notes:** the action is disabled or returns "Too short to summarize" rather than generating filler.

---

## 7. Edge Cases

| Case | Behavior |
|---|---|
| Note edited mid-generation | Generation completes against the snapshot taken at request time; result is immediately marked stale. |
| Offline + cloud opt-in | Queue the request or prompt to fall back to local model. |
| OCR'd handwriting | Summarize the OCR text; provenance shows it derives from OCR, with a link to the original image region if feasible. |
| Digest across many notes | Two-level summary (per-note → digest), each level linked back to sources. |
| Deleted source note | Summary is orphaned and flagged; user can keep it as a historical artifact or delete it. |

---

## 8. Rollout Plan

1. **Phase 1 — Local, single note:** on-device model, TL;DR + key points, side panel. Ships with zero privacy risk surface.
2. **Phase 2 — Richer scope:** action-item extraction, digests across notes/tags, versioning + staleness.
3. **Phase 3 — Optional cloud & sharing:** opt-in cloud tier with the consent flow above; shareable summary exports (explicit, watermarked with provenance).

---

The core idea in one sentence: **the AI produces a disposable, linked, user-initiated artifact — never a mutation of the note — and by default it never touches the network at all.**

Want me to turn this into a formal design doc/ADR in a repo, sketch the data model and API surface in code, or draft the consent/privacy UX copy?
