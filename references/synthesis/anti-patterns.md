# Anti-patterns

Common failure modes this skill should catch. Each entry names why it fails and what to do instead.

## Strategy and system

| Anti-pattern | Why it fails | Do instead |
|---|---|---|
| **Five-skin soup** | Mixing Apple chrome, Material tokens, Fluent shadows, Carbon density, and Atlassian messaging produces a product with no coherent model | Use one primary platform/system for behavior and the host product's tokens for visuals. Borrow ideas, not skins |
| **Design-system dump** | Loading all five systems into one answer buries the recommendation and produces contradictions | Read the minimum references; recommend one path and mention alternatives only when the choice is genuinely close |
| **Trend as requirement** | Adopting expressive motion, glass, or AI agents because they are current can hurt clarity and speed | Tie each adoption to a user problem and an experiment plan; keep fallbacks |
| **Rule by screenshot** | Copying a screenshot ignores states, input, content length, localization, accessibility, and platform difference | Reconstruct the behavior and test it with real constraints |
| **One-off pattern** | A novel control for a standard action raises learning cost and breaks user expectations | Use existing components and platform conventions unless the existing pattern demonstrably fails the task |

## Interaction and navigation

| Anti-pattern | Why it fails | Do instead |
|---|---|---|
| **Hover-only or gesture-only action** | Touch and keyboard users cannot discover or perform it; Apple and WCAG both require alternatives to gestures for important actions | Keep a visible, focusable control; make the gesture a shortcut, not the only route |
| **Tiny target hidden in large padding** | Visual spacing does not guarantee a usable hit area, especially for icon-only controls | Make the interactive hit box meet the platform minimum (44×44 touch baseline; 48×48 Material) even if the glyph is smaller |
| **Mystery-meat icons** | Unlabeled icons are ambiguous across cultures and products | Pair unfamiliar icons with text or tooltips; use familiar symbols for standard actions |
| **Modal-on-modal** | People lose their place and cannot see the context they are blocking | Close or replace the first surface; use one modal at a time and never stack popovers |
| **Popover in compact view** | It covers the trigger or runs out of space, and people miss or accidentally dismiss it | Use a sheet on compact widths; reserve popovers for wide/regular contexts |
| **Modal for everything** | Repeated interruptions make routine tasks slow and make the product feel hostile | Use inline editing, side panels, or direct manipulation for frequent tasks |
| **Hidden navigation change** | Rearranging tabs or toolbars by context forces people to re-learn where things are | Keep primary navigation stable; move secondary actions, not landmarks |

## Content and feedback

| Anti-pattern | Why it fails | Do instead |
|---|---|---|
| **Alert for non-actionable information** | Interrupts flow for something the person cannot act on | Use inline status, a banner, or an indicator in context |
| **Toast for critical errors** | A disappearing message is easy to miss and usually has no room for recovery | Use a persistent inline error, dialog, or message bar with a clear next step |
| **Vague labels ("OK", "Done", "Submit")** | They force people to remember the question and obscure the consequence | Name the action and object: "Delete 3 notes", "Save changes", "Merge copies" |
| **Confirmation without consequence** | "Are you sure?" adds friction without helping people decide | Explain what will happen, to what, and whether it can be undone |
| **Placeholder as the only label** | The label vanishes when typing and fails accessibility/labeling requirements | Keep a persistent visible label; use placeholder only for format examples |
| **Auto-dismissing actionable message** | People who read slowly, use magnification, or look away lose the action | Keep actionable messages persistent until dismissal; give non-actionable confirmations a gentle timeout |
| **Disabled submit with no explanation** | People cannot tell what is missing and may be stuck | Validate visibly, state what is needed, or enable submit and show targeted errors when attempted |

## Accessibility and motion

| Anti-pattern | Why it fails | Do instead |
|---|---|---|
| **24px as a touch target** | WCAG's 24×24 is a minimum conformance floor, not a comfortable finger target | Use 44×44 or 48×48 for touch surfaces |
| **Color-only status** | Color-blind users and high-contrast modes lose the meaning | Add text, icon, shape, or pattern; preserve the label |
| **Removed focus ring** | Keyboard and switch users cannot tell where they are | Use a strong, consistent `:focus-visible` style; never set `outline: none` without an equivalent |
| **Motion as the only signal** | People who reduce motion or miss the animation do not get the message | Pair motion with text, state, or haptics |
| **Reduced-motion ignore** | Vestibular sensitivity and attention differences make large motion uncomfortable | Respect `prefers-reduced-motion`, avoid parallax/auto-play by default, replace motion with an instant state change |
| **Fixed-height text containers** | Large text and localization clip or overlap | Let containers grow; test 200% text and 400% zoom |
| **Dense enterprise controls on touch** | 32px mouse targets become error-prone on a tablet | Keep dense modes for pointer/keyboard surfaces; enlarge touch variants |

## Loading, empty, and error states

| Anti-pattern | Why it fails | Do instead |
|---|---|---|
| **Blank screen while loading** | Looks broken and invites repeated taps | Show content or a labeled placeholder immediately; use skeletons for content and progress for operations |
| **Spinner with no label** | People do not know what is happening or whether it is stuck | Use a concise `-ing` label ("Saving…") and prefer determinate progress when known |
| **Spinner for a sub-second wait** | Flicker adds noise without explaining anything | Delay indicators; render instantly when possible |
| **Dead-end empty state** | A blank page gives no next action | Explain what belongs here and give one primary next step |
| **Error without recovery** | People know something failed but not what to do | Say what happened, why if useful, and the specific recovery action |
| **Endless skeleton** | A decorative loading state hides failure | Transition to content or an error state with retry after a bounded wait |

## AI experiences

| Anti-pattern | Why it fails | Do instead |
|---|---|---|
| **Undisclosed AI authorship** | People cannot calibrate trust or verify claims | Label AI involvement clearly; show sources or reasoning where possible |
| **Confident fabricated facts** | Hallucinations presented plainly mislead people | Scope the task, show uncertainty/limits, link sources, and avoid high-stakes facts without verified data |
| **Unrequested irreversible action** | An agent can delete, send, publish, or buy before the person understands the scope | Start with suggestions/drafts; require confirmation for consequential actions; make delegation scope explicit |
| **AI styling as decoration** | Sparkle icons and gradients without clear meaning increase noise | Reserve AI visual language for signaling AI presence or provenance |
| **Babysitting an agent** | Constant manual polling breaks flow | Show progress in context, notify on completion or decision points, and keep work resumable |
| **Hidden AI data use** | People cannot make informed privacy choices | Disclose what is sent, stored, or used for improvement; minimize data; ask before using personal information |

## Quick review screen

If you see three or more of these in one surface, recommend a focused redesign rather than a polish pass:

- more than one primary action competing for attention;
- small icon-only controls without labels or adequate hit areas;
- normal text contrast below 4.5:1 or state indicators below 3:1;
- alerts, modals, or toasts used for information that belongs inline;
- no visible focus state;
- fixed heights with clipped text at larger sizes;
- destructive action without undo or confirmation;
- AI output that looks human-authored and cannot be edited or verified.
