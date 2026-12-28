# WCAG 2.2 AA quick reference

**Web Content Accessibility Guidelines (WCAG) 2.2, Level AA** is the accessibility floor for this skill. It is a W3C standard, not a visual design system; platform guidance (HIG, Material, Fluent, Carbon, Atlassian) explains how to implement accessible experiences within each ecosystem.

- Specification: [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- Quick reference: [WCAG 2.2 Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/)
- Understanding docs: [W3C WAI](https://www.w3.org/WAI/WCAG22/Understanding/)

This is a working summary, not legal advice and not a substitute for the normative text. For a conformance claim, test every applicable Level A and AA criterion.

## Criteria most often implicated in UI reviews

| Area | Criterion | Level | Practical requirement |
|---|---|---|---|
| Non-text content | 1.1.1 | A | Images, icons, charts, and controls that convey meaning have text alternatives; decorative content is ignored by assistive tech |
| Structure and relationships | 1.3.1, 1.3.2 | A | Use real headings, lists, labels, tables, and landmarks; reading order matches visual order |
| Orientation | 1.3.4 | AA | Do not restrict to portrait or landscape unless essential |
| Input purpose | 1.3.5 | AA | Use semantic autocomplete tokens where collecting user info |
| Color | 1.4.1 | A | Color is not the only visual means of conveying information or state |
| Contrast | 1.4.3 | AA | 4.5:1 for normal text; 3:1 for large text (≥18pt regular or ≥14pt bold, roughly 24px/18.66px CSS) |
| Resize text | 1.4.4 | AA | Text can resize to 200% without loss of content or function |
| Reflow | 1.4.10 | AA | Content works at 320 CSS px width (equivalent to 400% zoom at 1280px) without two-dimensional scrolling for most content |
| Non-text contrast | 1.4.11 | AA | UI component boundaries/states and meaningful graphics have at least 3:1 against adjacent colors |
| Text spacing | 1.4.12 | AA | Increasing line height, letter/word spacing, and paragraph spacing does not clip or overlap content |
| Hover/focus content | 1.4.13 | AA | Tooltips/popovers are dismissible, hoverable, and persistent until hover/focus leaves |
| Keyboard | 2.1.1, 2.1.2 | A | All functionality works by keyboard; no keyboard trap |
| Timing | 2.2.1, 2.2.2 | A | Adjustable time limits; moving/blinking content can be paused, stopped, or hidden |
| Focus | 2.4.3, 2.4.7 | A / AA | Logical focus order; visible keyboard focus indicator |
| Focus not obscured | 2.4.11 | AA (2.2) | Focused component is not entirely hidden by sticky headers, footers, overlays, or author content |
| Headings and labels | 2.4.6 | AA | Headings and labels describe topic or purpose |
| Pointer gestures | 2.5.1 | A | Multipoint or path-based gestures have a single-pointer alternative unless essential |
| Pointer cancellation | 2.5.2 | A | Activation happens on up-event and can be aborted, except where the down-event is essential |
| Label in name | 2.5.3 | A | Accessible name contains the visible text label |
| Motion actuation | 2.5.4 | A | Device motion (shake, tilt) can be disabled and has a UI alternative unless essential |
| Dragging movements | 2.5.7 | AA (2.2) | Functionality that uses dragging has a single-pointer alternative (for example, tap-to-move, cut/move, or explicit controls) unless dragging is essential |
| Target size | 2.5.8 | AA (2.2) | Targets are at least 24×24 CSS px, or have enough spacing to satisfy the criterion; exceptions for inline links, user-agent controls, and essential cases |
| Target size (enhanced) | 2.5.5 | AAA | 44×44 CSS px — not required for AA, but many platform touch baselines already call for 44 or 48 |
| Consistent help | 3.2.6 | A (2.2) | Help mechanisms repeated across pages appear in the same relative order |
| Error identification | 3.3.1 | A | Errors are identified in text and described to the user |
| Labels or instructions | 3.3.2 | A | Labels or instructions are provided when content requires input |
| Error suggestion | 3.3.3 | AA | If an error is known and a correction is known, suggest it |
| Error prevention | 3.3.4 | AA | For legal, financial, or data submissions, allow review, correction, or confirmation |
| Redundant entry | 3.3.7 | A (2.2) | Do not ask for the same information twice in one process unless re-entry is essential or the earlier value is available |
| Accessible authentication | 3.3.8 | AA (2.2) | Do not require a cognitive function test for login unless there is an alternative, mechanism, or assistance; allow paste/password managers |
| Name, role, value | 4.1.2 | A | Custom controls expose name, role, state, and value to assistive technology |
| Status messages | 4.1.3 | AA | Status changes are announced by assistive tech without moving focus |

## What WCAG does not decide

- Which component to use (dialog vs sheet vs popover).
- Visual hierarchy, brand expression, or density.
- Exact platform navigation conventions.
- Touch comfort beyond minimum target size.

Use the platform and topic guides for those decisions, with WCAG as the floor.

## How this skill applies WCAG

1. **Run as a baseline check** on every design and implementation review.
2. **Prefer the stricter platform/touch rule**: WCAG 2.5.8's 24×24 minimum does not make a 24px touch button acceptable when the platform baseline is 44 or 48.
3. **Do not require AAA** unless the product or user explicitly targets it; distinguish AAA observations from AA failures.
4. **Mark manual verification honestly.** Static code review cannot prove screen-reader output, real focus behavior, or color perception. State what needs a device/browser test.
5. **Consider context:** target size, reflow, timing, and contrast exceptions depend on function, not on convenience.

## Minimum verification passes

- **Keyboard only:** reach and operate every control; focus order is logical; focus is always visible; no traps; overlays restore focus.
- **Zoom/text:** 200% text and 400% zoom/320px reflow; no clipped labels or lost actions.
- **Screen reader:** control names/roles/states, headings, lists, forms, live status, and modal title/focus announcement.
- **Pointer/touch:** targets meet the applicable baseline; drag and multi-point gestures have alternatives; pointer cancellation works.
- **Visual:** contrast ratios; states not by color alone; focus indicator contrast; reduced motion and increased contrast/transparency modes.
- **Forms:** labels, instructions, error text tied to fields, suggested fixes, review/confirm for consequential submissions, no redundant re-entry.
