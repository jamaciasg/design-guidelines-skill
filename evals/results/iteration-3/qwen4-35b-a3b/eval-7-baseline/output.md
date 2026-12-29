I'll start by exploring the current repository to understand what's available.

# DragoNote AI Assistant — Review & Redesign

## Verdict

The proposal is not a feature with rough edges; it is a set of four independent decisions that each fail a basic bar, composed so their failures compound. It performs **silent, unscoped, irreversible data egress and destruction on a timer the user did not set, with the only feedback being a decorative icon.**

The single highest-leverage change: **separate the proposing agent from the mutating agent, and make every AI action a reviewable, reversible proposal.** Everything below follows from that.

| # | Issue | Severity | Root cause |
|---|---|---|---|
| 1 | All-notebook upload to third party on launch | **Critical** | Consent obtained after the act, not before |
| 2 | Auto-delete of "duplicates" | **Critical** | Similarity treated as identity; no Trash, no undo |
| 3 | Auto-reorganize into AI-chosen folders | **High** | Destroys the user's spatial memory that recovery depends on |
| 4 | Sparkle icon as sole affordance | **High** | Communicates "AI happened," not *what*, *whether running*, or *what next* |
| 5 | One-line Settings disclaimer | **High** | Wrong surface, wrong timing, wrong function |
| 6 | "On launch" as trigger | **Medium** | Mutates the workspace during the read/write session |
| 7 | No confidence banding, abstention, caps, or report | **Medium** | No failure-mode design |

---

## 1. The critical failures

### Silent egress is not consent

Upload happens *before* the user has any opportunity to decide. That makes it a data export, not a feature. Three sub-problems:

- **Unscoped.** "All notebooks" is the entire corpus at once — journals, drafts, medical details, credentials pasted into notes, client confidences. A notes app is one of the most sensitive categories a consumer product holds. Bulk default-on egress is the wrong posture for that category.
- **Unbounded.** Nothing says which processor, what retention, whether content trains models, or whether embeddings/metadata/attachments leave too.
- **Unrevocable in practice.** A Settings disclaimer documents a decision after the data has already gone.

The default for a notes corpus must be **on-device indexing, cloud off**. Not opt-out.

### "Duplicate" is a wrong premise

Similarity and identity are different properties. Embedding similarity conflates *topically related* with *the same*. In real note corpora, near-duplicates are usually intentional: the same meeting notes after edits, two versions of a recipe, an earlier snapshot kept on purpose, a draft and its finished form. An inference engine will not know which.

Auto-deleting on a heuristic makes the system's guess **load-bearing and unrecoverable**, in a product where the downside of loss is asymmetric and personal.

### The ordering makes both actions worse than either alone

This is the part the proposal doesn't see. Reversibility in a personal knowledge base depends on **spatial memory** — "I know which folder that lives in." Reorganizing first, then deleting, destroys the very map the user needs to notice, understand, and recover from what was deleted. The two features are not additive in risk; they multiply.

---

## 2. Redesigned interaction model

### Principle: three tiers of autonomy, and the default is tier 1

| Tier | Behavior | Default |
|---|---|---|
| **0 — Index** | Local embedding index for search and dedupe candidates. Nothing leaves the device. | **On** |
| **1 — Suggest** | AI proposes; user disposes. Proposals are queued, batched, dismissible. Nothing is applied. | **On** |
| **2 — Auto-apply** | Explicitly enabled *per action class*, *per scope*, with an undo window and hard caps. | **Off** |

Delete never belongs in any default tier. Auto-reorganize is tier 2 at best, and off by default even there.

### First run: a capability sheet, not a disclaimer

A blocking, plain-language sheet at first launch:

- **What leaves the device** — content only, or content + metadata + attachments; named processor; retention period; training-use statement with a link.
- **Two independent controls:** processing location (device / named cloud model) and **scope** (nothing selected by default; user opts in folders, or picks "everything except…" with a pre-populated exclusion list for protected notebooks).
- **Revocable in place later**, with "Turn off and delete cached data" as a first-class action.

The disclaimer stays in Settings — but as a *status panel*, not a consent mechanism.

### Housekeeping becomes a ritual, not a timer

Remove the launch trigger entirely. Replace with a **"Review" inbox** and a count badge of *pending proposals*. The user opens it when they have a minute.

- Runs as a cancellable, resumable batch job with progress.
- Emits a **report, never a mutation**: *"Reviewed 1,204 notes · 38 merge candidates · 12 suggested folders · nothing has changed."*
- Never runs while a sync or editing session is active.

### Duplicates → merge candidates, with a diff

Reframe the object entirely. Not "duplicates to delete" but **candidate pairs**:

- Side-by-side diff showing *how* they differ — length, edits, timestamps, attachments, folder.
- Per-pair dispositions: **Keep both** (and stop suggesting this pair) · Keep this one · Merge into one · Keep newest · Keep oldest · Dismiss forever.
- **Confidence banding:** *byte-identical* offered as a bulk action, visually separated from *similar content — review*. Below-threshold items are **abstained on and reported**, not guessed at.
- **"Keep both" is training signal.** It raises the threshold for that cluster; repeated dismissals suppress the suggestion class automatically.
- If the user deletes, it goes to **Trash with 30-day retention and "Restore all."** "Delete" is never the default verb and never a hard delete. Version history and attachments are never touched.

### Reorganization → a proposed structure shown as a diff

- Preview as an **overlay diff**: added folders, moved items, unchanged. The live tree is never mutated to display a suggestion.
- Accept all / accept selected branches / reject.
- On accept: an **immutable audit log** (note, from → to, timestamp, reason, confidence) plus a **"Undo this reorganization"** affordance for a defined window.
- **AI-created folders are visually distinct**, user-renamable, and gated behind a separate "AI may create folders" toggle that is off by default.
- **User structure is a constraint, not a suggestion.** A folder the user created is respected; a manual move *out of* an AI folder is a strong negative signal that suppresses that placement.

### Provenance everywhere

Every AI-touched item carries an inline marker — *"Moved by Smart Filing · Dec 14"* — opening to reason, confidence, and a **one-tap Undo**. Add a filter: **"Show only AI-touched notes."** The folder list distinguishes user folders from suggested ones directly, rather than relying on a global icon.

### Replace the sparkle with stateful signaling

A sparkle answers none of the three questions an indicator must answer. Every AI affordance must convey: **what changed · is it running · what do I do next.**

| State | Affordance |
|---|---|
| Idle | "Smart Filing" entry + badge with **pending proposal count** |
| Running | Progress + **Cancel** in the same location |
| Complete | Summary card with counts and a "Review" CTA |
| Disabled | Explicit "AI features paused" state, not an absence |

Plus a global, one-tap **"Pause all AI features"** reachable from anywhere, alongside "Delete AI cache and index."

### Guardrails

- Hard cap on items acted on per pass without human review.
- **Protected** flag on pinned/starred/locked notebooks — never reorganized, never merged.
- Never cross notebook boundaries without explicit consent.
- Abstain and report below threshold rather than guessing.
- No network activity for filing during active edit/sync.

---

## 3. Measure the right thing

Not "tidiness" — that is the vendor's aesthetic preference. Track:

- **Proposal acceptance rate** (low = suggestions are noise)
- **Restore rate after auto-apply** (should trend to 0; a high rate means the threshold is wrong and should widen automatically)
- **Manual move-out-of-AI-folder rate** (high = the model is fighting the user's mental model)
- **Repeat-dismissal rate** (learning loop isn't closing)
- **Time-to-find** (the actual user goal)

---

## 4. Ship order

1. **Local index + Review inbox + merge-candidate diff with Trash-backed recovery.** No egress, no mutation. This alone delivers most of the perceived value with near-zero risk, and it generates the labelled data ("Keep both") needed to tune thresholds.
2. **Cloud processing opt-in** as an explicit capability sheet with scoped selection.
3. **Proposed-structure diff** with audit log and undo.
4. **Auto-apply per action class** — only after restore rates justify it, and only for byte-identical merges.

Auto-delete never ships in this sequence.
