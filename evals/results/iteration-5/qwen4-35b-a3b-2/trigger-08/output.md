# AI Summarization Feature Design: "Briefs"

Here's a complete design built around two hard constraints: **privacy by architecture** and **notes are immutable** — AI output is always a separate, user-owned artifact.

---

## 1. Product principles

1. **Explicit invocation only.** No summarization ever runs without a deliberate user action (button, slash command, shortcut). Nothing in the background, nothing on note open, nothing on edit.
2. **Notes are read-only inputs.** The model never modifies, annotates, or moves original note content. All output lands in a separate artifact type.
3. **The user controls where inference happens.** Default to on-device; cloud is an explicit, clearly-labeled opt-in per action.

## 2. Core user flows

| Entry point | Trigger | Output |
|---|---|---|
| Single note | "Summarize" in note toolbar / `⌘⇧S` | A **Brief** attached to the note |
| Text selection | Selection context menu → "Summarize selection" | Brief attached to that range's context (not the note itself) |
| Multi-select | Select notes → "Summarize these" | One cross-note Brief (meeting rollup, project digest) |
| Chat-style | "Ask about my notes" panel | Answers with citations back to source notes |

**The Brief lifecycle:**

```
Generate → Review screen (editable draft) → User accepts/discards/regenerates
                                              ↓ (accepted)
                              Brief stored as separate node, linked to source
```

The review step is non-negotiable: the user sees the draft **before** it's saved, can edit it, and can discard it. If they discard, nothing persists (optionally nothing is even logged).

## 3. Privacy architecture

**Tier 1 — On-device (default).** A small local model (e.g., a quantized 1–4B model via Apple Foundation Models / llama.cpp / ONNX Runtime) handles short and medium notes. No data leaves the device, ever. This should cover the majority of real use.

**Tier 2 — Cloud (explicit opt-in).** For long documents where quality matters, offer "Send to cloud for a better summary" with:
- A per-invocation confirmation showing exactly what will be sent (the note text, nothing else — no metadata, no note title unless included, no account info).
- Zero-retention API terms with the provider; request deletion after response.
- A visible badge on the Brief: *"Generated in the cloud"* vs *"Generated on this device."*

**Hard guarantees to encode in the client:**
- Telemetry never includes note content or Brief content — only anonymized event counts ("summarize used"), and only if analytics is globally enabled.
- A "Private notes" flag that hard-blocks cloud tier (and optionally on-device indexing) per note or notebook.
- All Briefs inherit the permissions/sharing scope of their parent notebook — a Brief is never more shareable than its sources.

## 4. Data model: Briefs, not edits

```
Note (immutable content, versioned history)
 ├── Brief (kind: single | selection | multi)
 │     ├── status: draft | accepted | discarded
 │     ├── content (user may have edited it)
 │     ├── source_refs: [note_id + offset range]
 │     ├── provenance: {model, tier: device|cloud, timestamp}
 │     └── note_version_at_generation   ← staleness detection
 └── ...
```

Key properties:
- **Source links are live.** Clicking a citation in the Brief jumps to the exact passage in the note. This builds trust and makes summaries verifiable at a glance.
- **Staleness flag.** If the source note changes after generation, the Brief shows "Source has changed — regenerate?" It never silently re-runs.
- **Regeneration is manual** and replaces the draft after review, keeping history if the user wants it.

##;  5. Guardrails against accidental automation

Even though nothing auto-runs by design, add cheap defenses:

- **No hooks into edit/save events.** Architecturally separate the summarization module from the editor's save pipeline so a future feature can't accidentally wire it in.
- **Rate-limit + cost guard for cloud tier** with a visible counter, so a stuck loop can't burn money or leak content repeatedly.
- **Kill switch:** a single setting, "Disable AI features," that removes all entry points.
- **Audit log** (local): "Brief generated for Note X at 14:02, on-device" — inspectable, exportable, deletable.

## 6. UX details that matter for trust

- Every Brief shows provenance inline: model tier, time, and a "regenerate" / "delete" action.
- Length control (short bullet / paragraph / key-points-only) offered *before* generation, not after.
- Discarded drafts are gone — say so in the UI ("Nothing is saved unless you keep it").
- Keyboard-first: the whole flow works without the mouse, matching power-user note apps.

## 7. Implementation sketch

- **On-device:** Apple Foundation Models on macOS/iOS (zero setup, private compute); fallback to a bundled quantized model on other platforms. Chunk long notes with overlap, map-reduce summarize.
- **Cloud:** single `POST /summarize` with note text only, streaming response, no logging server-side.
- **Prompting:** system prompt forbids adding information not present in the source; ask for bullet summaries with optional quoted anchors used to build source links.

## 8. Open questions worth deciding early

1. **Offline-first vs. cloud-quality default** — which is your user base's priority? (Design above assumes on-device default.)
2. Should Briefs be searchable/indexable, or intentionally opaque blobs? Searchable Briefs mean indexing AI text, which has privacy implications of its own.
3. Multi-note digests: do they need per-source consent flags if sources have different sharing scopes?

---

Want me to take this further — e.g., write it up as a proper design doc/ADR in a repo, spec the on-device model options in more depth, or draft the review-screen UI states?
