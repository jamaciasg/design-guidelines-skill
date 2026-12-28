# Worked examples

These examples show the quality bar for this skill. They are teaching artifacts: synthetic snippets are labeled, hypothetical features are labeled, and none contains real user data or secrets.

## Design and review examples

| Example | Mode | What it demonstrates |
|---|---|---|
| [01 — DragoNote toolbar review](01-dragonote-toolbar-review.md) | Review | Synthetic JSX review with blockers/high/medium findings, DragoNote invariants, concrete fixes, manual iPad checks |
| [02 — Sync conflict surface in split view](02-overlay-decision-split-view.md) | Design decision | Choosing between sheet, dialog, popover, inline, and full-screen flow using cross-system comparison + precedence ladder |
| [03 — Delete a notebook: confirm, undo, or Trash?](03-delete-restore-pattern.md) | Pattern decision | Proportionate interruption, undo vs confirmation, Trash recovery, permanent-delete confirmation |
| [04 — Motion spec for the pen shelf](04-motion-spec-pen-shelf.md) | Motion spec | Timing, choreography, reduced motion, pane-aware positioning, acceptance checks |
| [05 — Settings form audit](05-settings-form-audit.md) | Review + fix | Labels, validation timing, error copy/association, 44px targets, revised accessible markup |
| [06 — AI "Summarize this notebook"](06-ai-feature-spec.md) | Design spec | AI privacy/consent, scope, editable draft, provenance, waiting/stop states, accessibility, fallbacks |

## Code recipes

- [`code/TouchToolbar.tsx`](code/TouchToolbar.tsx) — keyboard-operable, 44px-target toolbar with pressed state and accessible labels.
- [`code/ReducedMotionSheet.tsx`](code/ReducedMotionSheet.tsx) + [`code/sheet.css`](code/sheet.css) — native `<dialog>` modal sheet with focus trap/return, Escape/backdrop dismissal, and reduced-motion handling.

The recipes are intentionally framework-minimal (React 19 + Tailwind utility classes, no UI library) and use placeholder semantic class names such as `bg-surface`/`text-danger`; map those to the host product's tokens.

## Using these as calibration

- Match the **structure and evidence discipline**, not the exact wording.
- For quick questions, answer in a few sentences; do not force a full report.
- The anti-pattern to avoid is a long, uncited list of advice from all five systems without a decision.
