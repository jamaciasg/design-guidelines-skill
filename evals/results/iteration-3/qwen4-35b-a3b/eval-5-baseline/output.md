# Button sizes: what each system actually says — and a rule that ends the argument

All three designers are quoting real numbers, but they're answering different questions in different units. Here's what each source actually states, then a rule that reconciles them.

## What the six sources actually say

| Source | Number | Unit | What it governs |
|---|---|---|---|
| **WCAG 2.2 AA** (SC 2.5.8 Target Size, Minimum) | **24×24** | CSS px | Legal *floor* for any interactive target, any input modality — with exceptions |
| WCAG 2.1+ AAA (SC 2.5.5 Target Size, Enhanced) | 44×44 | CSS px | The *enhanced* goal (not required for AA) |
| **Apple HIG** | **44×44** | points (iOS/iPadOS) | Minimum tap target on touch devices; extend invisible hit areas when the visual element is smaller |
| **Material 3** | **48×48** | dp | Minimum *touch target*; the visual element (e.g., a 24dp icon) may be smaller — target and visual size are deliberately decoupled |
| **Fluent 2** | **32** (medium control) | px | Default *control height* on a 4px density grid (small ≈24–28, large ≈40); accessibility docs align to WCAG 2.2 AA, and Microsoft's touch guidance has historically recommended enlarging hit areas (~40px+) on touch surfaces |
| **Carbon** | **40** default (32/40/48 scale) | px | Control heights on an 8px grid; IBM's accessibility checklist targets WCAG 2.2 AA and calls for ~48px touch targets on touch surfaces |
| **Atlassian (ADS)** | ~32–40 (component-dependent) | px | Pointer-first system (Jira/Confluence are desktop tools); compact controls on a 4px grid. Atlassian commits to WCAG AA but does **not** publish a distinct touch-target minimum |

Notes on precision:

- **WCAG's 24px is a floor, not a recommendation.** SC 2.5.8 passes if a target is ≥24×24 CSS px *or* if the "equivalent spacing" exception applies: a 24px-diameter circle centered on each target must not intersect the circles of neighboring targets. It also exempts inline text links, user-agent-controlled dimensions, and "essential" cases (e.g., a signature whose exact shape matters). The 44×44 number is the *AAA* criterion, not the AA one.
- **Units differ, and that matters.** Apple's 44 and Material's 48 are density-independent platform units sized to a fingertip (~7–9mm physically). WCAG's CSS px is also density-independent but maps to ~6.4mm at 24px and ~11.6mm at 44px — deliberately looser, because browsers can't guarantee physical size (zoom, device pixel ratio, viewing distance).
- **Fluent's 32px is a visual control height for pointer-first density**, not a touch-target endorsement. Same for Atlassian's compact buttons and Carbon's 40px default. None of these systems says "32px is a safe *touch* target."
- **Material and Apple both separate visual size from hit area.** A 24dp/24pt icon inside a 48dp/44pt invisible tap region is the canonical pattern. This is the key insight that dissolves the argument: you can have dense visuals *and* large targets simultaneously.

## Why the argument is a category error

The three numbers aren't competing opinions about one thing:

1. **24px** = the minimum legal accessibility floor (WCAG 2.2 AA), with a spacing-based escape hatch for dense UIs.
2. **32px** = a *visual* control height from pointer-first density systems (Fluent, ADS, Carbon-sm) — fine for mouse/trackpad, below any touch recommendation.
3. **44/48** = *touch-target* minimums from platform guidelines (Apple 44pt, Material/Carbon 48dp) sized for fingertips.

Input modality determines the hit area; information density determines the visual size. Those are two independent dials.

## The rule for your app

**Two tiers, one token set:**

1. **iPad-first touch surface (the app):**
   - Minimum **hit area 44×44pt** (Apple), target **48×48** where layout allows (Material/Carbon) — 48 is a safe single global touch floor since it subsumes 44.
   - Visual elements may be smaller (24–32pt icons/labels), but the interactive region must extend to the full 44–48pt.
   - Use device points, not CSS px, and respect iPad context (Split View, Stage Manager, optional trackpad/pointer — pointer mode may shrink *visual* controls but never the touch hit area).

2. **Dense web admin console (pointer-first):**
   - Visual controls at **28–32px** height are fine (Fluent/ADS/Carbon density range).
   - Hard requirement: every target either ≥**24×24 CSS px** or satisfies the 2.5.8 spacing exception (≥24px-equivalent clearance between target circles). Prefer 32–40px hit areas on admin screens that may be touched (many are), and consider 44px if you want to exceed AA.
   - Watch the spacing exception's geometry: tight toolbars and icon rows fail it easily; it's not "24px gap between edges," it's non-intersecting 24px-diameter circles.

3. **Implementation:** define three tokens — `--min-target: 24px` (WCAG floor), `--control-height: 32px` (dense visual default), `--touch-target: 44px` (touch floor, 48px if you want one global number) — and map them per platform layer. Test with a real touch device plus keyboard-only navigation; also check WCAG 2.2's new SC 2.5.7 (Dragging Movements) if the admin uses drag-and-drop, since size disputes often correlate with drag-interaction problems.

**One-line verdict:** *Touch surfaces get 44–48pt/px hit areas with smaller visuals allowed inside; the dense admin keeps 32px visual controls but never ships a target below 24px without the spacing exception. Nobody's number is wrong — they were just answering different questions.*
