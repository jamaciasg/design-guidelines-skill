## Recommendation: nonmodal side panel (inspector) at regular width; form sheet at compact width

**Why not the alternatives:**

- **Modal sheet / dialog** — modality must earn its interruption. Modal surfaces are for short, focused, rare tasks (Carbon: short/non-frequent tasks; HIG: keep modal tasks short and streamlined). Font, margins, and tags are adjusted *repeatedly while editing*, and the person needs the document visible and interactive to judge each change. A modal sheet blocks exactly the context the task depends on. [HIG · Modality](https://developer.apple.com/design/human-interface-guidelines/modality), [HIG · Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets), [Carbon · Modal](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines)
- **Popover** — for small, transient content anchored to a trigger, one at a time, never nested, and HIG says use a sheet instead in compact views. A multi-control properties form (font + margins + tags) with repeated access exceeds a popover's scope, and it's explicitly the wrong surface at iPad split-view narrow widths. [HIG · Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers)

**Why a side panel:** this is the classic **supporting-pane** pattern — primary work plus an optional inspector/properties surface where the primary content stays interactive. It matches HIG's iPad split-view/side pane conventions and M3's side sheet (standard, nonmodal) for "optional supporting content or properties." The document keeps its context; the inspector can be toggled open/closed quickly for the repeated adjust-and-check loop. [HIG · Split views](https://developer.apple.com/design/human-interface-guidelines/split-views), [M3 · Side sheets](https://m3.material.io/components/side-sheets), [HIG · Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars) *(Consensus across M3 and HIG supporting-pane guidance.)*

## Spec

### Regular width (full-screen iPad, wide Split View, Stage Manager)

- Persistent toggleable inspector pane docked beside the editor (right edge by default; mirror for RTL). Visible trigger button in the toolbar with an accessible name ("Note properties") and pressed state while open.
- **Nonmodal:** the editor and document remain fully interactive and scrollable while the panel is open; the background does *not* become inert. Do not mix modal and nonmodal behavior in the same surface.
- Panel width ~280–360 pt; it must not obscure the document unexpectedly, and the editor reflows or shows a visible edge so the user knows content is still there.
- On sidebar toggle, split-divider drag, window resize, or keyboard appearance, recompute pane bounds and reposition/reclamp the panel — floating UI belongs to its pane, not the viewport.
- Changes apply live (immediate feedback) with undo available for property changes; no "Apply/OK" commit step, since the whole point is repeated low-stakes adjustment. *(House recommendation, consistent with HIG's immediate-feedback principle.)*

### Compact width (narrow Split View, Slide Over, small Stage Manager windows)

- The inspector becomes a **full-width form sheet** (HIG: use sheets instead of popovers in compact views; M3: bottom/side sheets at compact widths present as full-width). Presented modally with a visible title ("Note properties") and a Done/close button.
- Only one sheet at a time — never stack a sheet over the inspector or another sheet; dismiss first, then present the next.
- Selection and panel state survive the width change: when the window widens back, the inspector returns as a side panel with the same state, and the document selection/scroll position persists.

### Focus

- **Regular panel (nonmodal):** no focus trap. Opening moves focus into the panel's first control (e.g., the font control); Tab moves naturally through panel controls and back into the document. Closing the panel returns focus to the toolbar trigger button.
- **Compact sheet (modal):** trap focus inside the sheet; initial focus on the first control; on close, restore focus to the trigger.
- Focus ring is always visible; every control (font picker, margin steppers, tag input, remove-tag buttons) is reachable and operable with an external keyboard and full keyboard access on iPad.
- Never move focus into the panel on a hover — no hover-only affordances; touch targets ≥ 44×44 pt.

### Dismissal

- Explicit close ("Done"/close button with accessible name), Escape on hardware keyboard, and edge-swipe dismissal on the compact sheet.
- Backdrop tap is acceptable **only** if changes have already applied (live-apply + undo means nothing is discarded silently); if the panel holds uncommitted input (e.g., a half-typed tag), do not discard on outside tap — either commit a valid tag, ignore, or warn.
- Closing the panel never closes or scrolls the document; the editor state is untouched.
- If a second overlay is needed (e.g., a tag-suggestion popover inside the panel), it may anchor within the panel but must not nest popovers or stack a second sheet; the compact sheet must be dismissable before presenting it.

### Accessibility (WCAG 2.2 AA floor + HIG)

- Label the surface: visible title naming the task; sheet uses `role="dialog"` + `aria-modal="true"` with `aria-labelledby` on the title; the nonmodal panel is a labelled region (`role="complementary"`/`region` with accessible name), **not** `aria-modal`.
- Every control has a text label (not icon-only); tag add/remove announces its action; live-applied changes are announced politely (`aria-live="polite"` / `role="status"`) without stealing focus [WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html).
- Support Dynamic Type / text scaling up to ~200% with no clipping; respect Reduce Motion (cross-fade instead of slide for panel/sheet transitions), Increase Contrast, and Reduce Transparency.
- Contrast meets AA for text, icons, focus indicators, and selected/pressed states; state is never conveyed by color alone (e.g., selected margin preset also shows a check or label).
- Test with the software keyboard shown — focused fields and the Done button stay above the keyboard; support both orientations [WCAG 1.3.4](https://www.w3.org/WAI/WCAG22/Understanding/orientation.html).
- VoiceOver: the panel reads in logical order (title → font → margins → tags); dismissal is operable; focus returns to the triggering control on close.

**One tradeoff to note:** a docked regular-width panel permanently consumes editor width while open. Mitigate by making it toggleable (collapsed by default or remembered per workspace), rather than by making it modal — modality would cost more than the width.
