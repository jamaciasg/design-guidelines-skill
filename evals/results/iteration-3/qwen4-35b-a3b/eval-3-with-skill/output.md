The fixture is loaded. Now let me follow the SKILL.md routing: forms/validation + accessibility + DragoNote profile, and the review template for output shape.

The form and reference guides are in hand. Let me pull the content-trust guide for error copy rules since the fixture's error messaging is a key issue.

# ProfileForm — usability & accessibility audit

**Scope:** Static code review of `evals/fixtures/settings-form.tsx` (20 lines), judged against the skill's forms/validation, accessibility, and content-trust guides plus the DragoNote profile (iPad-first, 44×44px targets, Tailwind tokens, honest save state, en/es i18n).
**Not verified:** real VoiceOver announcement order, actual iPad rendering, touch comfort, keyboard-appearance behavior — these need a device pass.

## Verdict

The form fails the accessibility floor in its current state: neither field has a persistent label, the only error feedback is an unassociated red "Invalid", and every control is below the 44px iPad touch baseline. The biggest risk is that a screen-reader or low-vision user cannot identify the fields or the fix, and a touch user cannot reliably hit them.

## Findings (prioritized)

### Blocker

- **Placeholder-only labels on both inputs** — `settings-form.tsx:8,15`
  - **Evidence:** `placeholder="Name"` / `placeholder="Email"` are the only identifiers; no `<label>`, no `aria-label`.
  - **Why it matters:** Placeholders disappear when typing and vanish entirely for users who tab through; WCAG 3.3.2 (Labels or Instructions) requires labels or instructions, and the skill's forms guide is explicit that placeholder text "cannot be the label." VoiceOver users lose context mid-typing.
  - **Fix:** Persistent top-aligned `<label htmlFor>` paired with `id` on each input (see revision).

### High

- **Error is vague, color-only, unassociated, and mispositioned** — `settings-form.tsx:12,16`
  - **Evidence:** Message text is `"Invalid"`; rendered as `<span style={{ color: 'red' }}>` *after the email input*, not next to the Name field it describes; no `aria-invalid`, no `aria-describedby`, no icon.
  - **Why it matters:** WCAG 3.3.1/3.3.3 require errors to identify the field and suggest a fix; 1.4.1 forbids color-alone meaning. Pure red on white (~4.0:1) also misses the 4.5:1 text contrast bar. A user who taps Submit after a failed attempt gets no guidance on what to change.
  - **Fix:** Field-adjacent error text naming problem + fix ("Enter at least 2 characters for your name."), warning icon, `text-red-700`, linked via `aria-describedby` with `aria-invalid="true"`, announced via `role="alert"`.

- **30px-tall inputs on an iPad-first product** — `settings-form.tsx:9,15`
  - **Evidence:** `style={{ height: 30 }}` on both inputs; the button has no size at all.
  - **Why it matters:** DragoNote's hard invariant is ≥44×44px touch targets (Apple HIG button baseline is 44×44pt; WCAG 2.2 AA's 24×24 is a floor, not a touch goal). 30px will cause mis-taps with fingers or palm-adjacent grip.
  - **Fix:** `min-h-11` (44px) minimum on every interactive control, including the button.

- **Submit silently disabled with no inline reason** — `settings-form.tsx:17`
  - **Evidence:** `disabled={Boolean(error)}` with the explanation ("Invalid") placed away from both the button and the offending field.
  - **Why it matters:** House recommendation (forms guide): prefer an enabled submit that reveals targeted errors over a silent disabled button; disabled controls also drop out of screen-reader tab order, so the user gets no signal *why* nothing happens.
  - **Fix:** Keep submit enabled; validate on submit, focus the first invalid field, and show the reason adjacent to that field. (The revision does disable the button only while saving, where the "Saving…" label is the always-visible reason.)

### Medium

- **Validation flashes on every keystroke** — `settings-form.tsx:10–13`
  - **Evidence:** `onChange` sets the error the moment `length < 2`, i.e., after typing the first character.
  - **Why it matters:** Scolds the user mid-interaction; the "reward early, punish late" pattern says validate ordinary fields on blur/submit, and clear the error once resolved (the clearing behavior here is correct — keep it).
  - **Fix:** Validate on `onBlur` and on submit; clear the stale error as the user edits.

- **No submit/save flow or state feedback** — `settings-form.tsx:6–18`
  - **Evidence:** No `onSubmit` handler (default submission can navigate/reload in WKWebView — an offline-first data-loss risk), no loading/success/failure states, no unsaved-changes protection.
  - **Why it matters:** DragoNote requires truthful save state ("Saved on this device" only after persistence is confirmed) and the forms checklist requires loading/success/failure paths and duplicate-submission prevention.
  - **Fix:** `preventDefault`, validate-and-focus, then a `saving → saved` state machine announced via `aria-live` (see revision).

- **Missing field semantics and up-front constraint hints** — `settings-form.tsx:7–15`
  - **Evidence:** Email input has no `type="email"`/`inputMode`, no `name`/`autocomplete` attributes, and nothing states the 2-character rule before the user trips it.
  - **Why it matters:** WCAG 1.3.5 (Identify Input Purpose) and the forms guide require meaningful `autocomplete`/`name`; constraints shown before interaction are the "reward early" half of validation.
  - **Fix:** `type="email"`, `inputMode="email"`, `autoComplete="name"|"email"`, `required`, plus helper text ("At least 2 characters.") linked via `aria-describedby`.

### Low / polish

- **Raw inline styles instead of project tokens** (`style={{ height: 30 }}`, `color: 'red'`) — DragoNote styling invariant says use Tailwind utilities/existing tokens; the revision uses Tailwind classes.
- **Button copy** — "Submit" names the mechanism; prefer "Save changes" (names the outcome, per DragoNote copy rules and the content-trust label patterns).
- **Hard-coded strings** — real DragoNote strings live in `src/lib/i18n.ts` (en/es); keep strings whole and localizable (no concatenation, room for expansion).
- **Fixture hygiene** — `useState` is used without an import, so the file wouldn't compile as-is; the revision adds imports.

## What works

- Errors clear as soon as the input becomes valid — correct "clear on correction" behavior; the revision preserves it.
- Controlled inputs with React state (no uncontrolled-value antipatterns).
- Error is conditionally rendered rather than permanently occupying layout.

## Revised markup/copy

```tsx
// Revised fixture. In the real DragoNote repo, strings come from src/lib/i18n.ts
// (en/es) and persistence goes through workspaceStore; shown inline for clarity.
import { useRef, useState } from 'react';

type FieldErrors = { name?: string; email?: string };

function validateForm(name: string, email: string): FieldErrors {
  const errors: FieldErrors = {};
  if (name.trim().length < 2) errors.name = 'Enter at least 2 characters for your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
    errors.email = 'Enter a valid email address, for example name@example.com.';
  return errors;
}

export function ProfileForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved'>('idle');
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const revalidate = (field: keyof FieldErrors) => {
    const next = validateForm(name, email);
    setErrors((prev) => ({ ...prev, [field]: next[field] }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = validateForm(name, email);
    setErrors(next);
    if (next.name) { nameRef.current?.focus(); return; }
    if (next.email) { emailRef.current?.focus(); return; }
    setSaveState('saving');
    // Persist via workspaceStore; only report success after confirmation.
    await saveProfile(name.trim(), email.trim());
    setSaveState('saved');
  };

  const inputClasses =
    'min-h-11 w-full rounded-lg border border-neutral-500 bg-white px-3 text-base ' +
    'text-neutral-900 focus-visible:outline focus-visible:outline-2 ' +
    'focus-visible:outline-offset-2 focus-visible:outline-blue-700';
  const errorClasses = 'flex items-start gap-1.5 text-sm text-red-700';

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Profile" className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="profile-name" className="text-sm font-medium text-neutral-800">Name</label>
        <input
          id="profile-name"
          ref={nameRef}
          type="text"
          name="name"
          autoComplete="name"
          required
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            // Clear the stale error as soon as the person starts fixing it.
            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
          }}
          onBlur={() => revalidate('name')}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? 'profile-name-error' : 'profile-name-help'}
          className={inputClasses}
        />
        {errors.name ? (
          <p id="profile-name-error" role="alert" className={errorClasses}>
            <span aria-hidden="true">⚠︎</span>
            <span>{errors.name}</span>
          </p>
        ) : (
          <p id="profile-name-help" className="text-sm text-neutral-600">At least 2 characters.</p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="profile-email" className="text-sm font-medium text-neutral-800">Email</label>
        <input
          id="profile-email"
          ref={emailRef}
          type="email"
          name="email"
          inputMode="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
          }}
          onBlur={() => revalidate('email')}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? 'profile-email-error' : undefined}
          className={inputClasses}
        />
        {errors.email && (
          <p id="profile-email-error" role="alert" className={errorClasses}>
            <span aria-hidden="true">⚠︎</span>
            <span>{errors.email}</span>
          </p>
        )}
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={saveState === 'saving'}
          className="min-h-11 rounded-lg bg-blue-700 px-5 text-base font-medium text-white " +
            'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ' +
            'focus-visible:outline-blue-700'
        >
          {saveState === 'saving' ? 'Saving…' : 'Save changes'}
        </button>
        <p aria-live="polite" className="text-sm text-neutral-600">
          {saveState === 'saved' ? 'Saved on this device.' : ''}
        </p>
      </div>
    </form>
  );
}

async function saveProfile(name: string, email: string): Promise<void> {
  // Placeholder for the DragoNote workspaceStore persistence call.
}
```

Key behavior changes: labels replace placeholders; validation moves to blur/submit with focus to the first invalid field; errors are adjacent, icon-plus-text, programmatically associated, and announced; all targets are ≥44px; submit stays actionable except while saving (where "Saving…" is the visible reason); save state is honest and announced.

## Acceptance checks

1. VoiceOver reads "Name, edit text, required" with the helper text; a blur-triggered error is announced and re-read on refocus via `aria-describedby`/`aria-invalid`.
2. Keyboard-only: Tab order is Name → Email → Save; focus ring visible on both light and dark surfaces; submit with errors moves focus to the first invalid field.
3. Every interactive target measures ≥44×44px (inspect in Safari responsive mode / on device).
4. Error text is legible at 4.5:1 (`text-red-700` on white) and meaning survives grayscale (icon + text, not color alone).
5. At 200% text zoom / Large iPad text size, labels, helper text, and errors wrap without clipping; the button keeps ≥44px height.

## Manual / device checks (static review can't confirm)

- [ ] VoiceOver on real iPad: announcement order for label → value → error, and that `role="alert"` doesn't double-read with the focus move.
- [ ] Keyboard appearance/dismissal doesn't cover the focused field or the error text in the settings pane.
- [ ] Split-pane/narrow widths: form reflows to single column without overlap.
- [ ] Pencil tap hits fields/buttons accurately at 44px; no accidental activation from palm contact.
