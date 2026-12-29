I checked the workspace (a React + TS notes workspace with `Sidebar`, `SyncDialog`, `workspaceStore` — no pen shelf component exists yet), so I wrote this as a fresh, implementation-ready spec. I'll save it to `docs/` and give you the full contents here.

Saved to `docs/pen-shelf-interaction-spec.md`. Here's the spec:

# Pen Shelf — Minimize / Expand Interaction Spec

## 1. Purpose
Define how the pen shelf minimizes and expands — timing, easing, interruption, and reduced-motion handling — so every platform implements the same feel.

## 2. States
| State | Description | Visual |
|---|---|---|
| **Expanded** | Full shelf visible: pen items with icons + labels | Shelf at full width, docked to its edge |
| **Minimized** | Collapsed to a compact trigger/handle only | Thin strip or icon-only button (≥ 44×44px) |
| **Transitioning** | In-flight animation | Not a resting state; must be interruptible |

There is no "half-open" state; resting state is persisted (§7).

## 3. Triggers
| Trigger | Behavior |
|---|---|
| Click / tap toggle | Toggles minimize ↔ expand (single source of truth) |
| Enter / Space on toggle | Same as click |
| Esc while shelf has focus | Minimizes only (never expands) |
| Click outside *(optional)* | Product decision pending — minimize only, no focus steal |

## 4. Timing & motion (default)
**Expand (minimized → expanded)**
- Duration: **240 ms**, easing `cubic-bezier(0, 0, 0.2, 1)` (decelerate)
- Shelf slides in from its edge; items fade in with **20 ms stagger per item**, total stagger capped at **120 ms** (items past the cap animate together)

**Minimize (expanded → minimized)**
- Duration: **180 ms** (exits faster than enters), easing `cubic-bezier(0.4, 0, 1, 1)` (accelerate)
- Items fade out (no stagger, or 10 ms max), shelf slides back to edge

**Interruption**
- Transitions are interruptible and reverse mid-flight from current position/velocity — never snap or restart from 0. No input debounce on the toggle.
- Animate only `transform`/`opacity` (compositor-friendly); if the shelf takes layout space, animate a wrapper to a measured fixed value with `overflow: hidden`.

## 5. Reduced motion (`prefers-reduced-motion: reduce`)
- Replace all transform/slide/stagger animation with an **instant state swap (0 ms)**.
- Optional soft alternative: **opacity-only crossfade ≤ 100 ms, linear** — no movement, no overshoot.
- No spring physics, bounce, or stagger.
- Detect via `window.matchMedia('(prefers-reduced-motion: reduce)')` and **react to changes live** (OS setting can flip mid-session).
- The state change must still happen and be perceivable (focus moves, ARIA updates).

## 6. Focus & accessibility
- Toggle: `aria-expanded`, `aria-controls="pen-shelf"`, accessible name "Pen shelf".
- On minimize: if focus is inside the shelf, move it to the toggle button.
- On expand: keep focus on the toggle (default; moving to first pen is a product decision).
- Hit target ≥ **44×44 CSS px**; focus outline 2px / offset 2px in both states.

## 7. Persistence
- Store in `localStorage` as `penShelf.expanded`; first-ever default: **expanded**.
- Restore on load **without animating** (including under reduced motion).

## 8. Edge cases
- Resize: shelf stays anchored at its current size, no re-animation.
- Reduced motion changed mid-session applies to the next transition.
- Selected pen persists across minimize/expand; shelf reopens with it highlighted.
- Touch: same timing; swipe gesture out of scope for v1.

## 9. Implementation notes
- CSS transitions on `transform`/`opacity`, zeroed under `@media (prefers-reduced-motion: reduce)`; branch stagger logic in JS with the same query.
- Springs (e.g. Framer Motion): use `useReducedMotion()` with instant variants; springs must preserve velocity on reversal.

One open item worth resolving before build: whether click-outside minimizes the shelf (§3) — everything else is decided. Want me to turn this into a React component with the motion logic wired up?
