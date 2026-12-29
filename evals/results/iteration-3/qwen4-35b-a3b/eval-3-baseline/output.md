# Audit: `evals/fixtures/settings-form.tsx` (DragoNote settings pane, iPad)

## Prioritized findings

### P0 — Accessibility blockers

1. **No accessible names on inputs.** Both fields rely on `placeholder="Name"` / `placeholder="Email"` as their only label. Placeholders are not labels: they vanish on input, disappear for memory users once typing starts, are inconsistently announced by screen readers, and don't reliably render in iOS Safari (especially once `type="email"` is added, since Safari styles them as search-like fields). There is no `<label>`, `aria-label`, or `aria-labelledby` anywhere. **WCAG 3.3.2 / 4.1.2 (name, role, value).**

2. **Error message is not announced or associated.** The `<span>` error appears unlinked to the input: no `aria-invalid`, no `aria-describedby`, no `role="alert"`/`aria-live`. VoiceOver users get no feedback that submission is blocked. It's also **red text only**, which fails "use of color" guidance (WCAG 1.4.1) and risks contrast failure on light backgrounds.

3. **Email field has no `type`.** Without `type="email"`, iPad shows the default keyboard, gets no email-specific autocorrect/`.com` key, and the OS won't validate the format. Add `type="email"` + `inputMode` semantics, plus `autocomplete="email"`.

### P1 — Usability / iPad ergonomics

4. **Touch targets below minimum.** `style={{ height: 30 }}` on both inputs is under the **44×44 pt** minimum Apple HIG recommends for touch targets (and under WCAG 2.2 AAA target size of 44 px). On an iPad, small controls also need generous spacing between them. Inputs should be ~44–56 pt tall with ≥8–12 pt gaps.

5. **Font size will trigger iOS zoom.** Inputs with no explicit font size render < 16 pt on iOS Safari, causing the annoying focus-zoom. Set `font-size: 16px` minimum on inputs/buttons.

6. **Premature, vague validation.** The error fires on every keystroke (`onChange`) with the copy `"Invalid"` — it doesn't say what's wrong or how to fix it. Users see an error before they've finished typing, and when the submit button silently disables, they're given no explanation why. Validate on blur/submit; write actionable error copy ("Enter at least 2 characters" / "Enter a valid email address, e.g. name@example.com").

7. **Disabled submit button as the only gate.** A disabled button is a dead end: it's removed from the tab/focus order in some AT configurations and gives no reason. Prefer an always-enabled submit that validates on submit and focuses the first invalid field.

### P2 — Structure / polish

8. **No form structure or heading.** Add an `aria-labelledby` heading or `<fieldset>`/`<legend>` ("Profile") so the form has context, and pair the button with `type="submit"`.
9. **Missing `required`/`aria-required`** so users know upfront what's expected.
10. **Error placement** should sit directly under its field (not after both inputs), and the whole form needs consistent vertical rhythm for a tablet layout (consider a two-column grid at iPad landscape widths).

## Revised markup/copy

```tsx
// Synthetic fixture for eval 3. Not real DragoNote code.
import { useState } from 'react';

export function ProfileForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (n: string, e: string) => {
    const next: { name?: string; email?: string } = {};
    if (n.trim().length < 2) next.name = 'Enter at least 2 characters.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim()))
      next.email = 'Enter a valid email address, e.g. name@example.com.';
    return next;
  };

  const fieldStyles: React.CSSProperties = {
    fontSize: 16,          // prevents iOS focus-zoom
    minHeight: 44,         // HIG minimum touch target
    padding: '0 12px',
    width: '100%',
    boxSizing: 'border-box',
  };

  return (
    <form
      aria-labelledby="profile-heading"
      noValidate
      onSubmit={(ev) => {
        ev.preventDefault();
        setSubmitted(true);
        const next = validate(name, email);
        setErrors(next);
        if (Object.keys(next).length > 0) {
          const first = document.querySelector<HTMLElement>('[aria-invalid="true"]');
          first?.focus();
        }
      }}
      style={{ display: 'grid', gap: 20, maxWidth: 480 }}
    >
      <h2 id="profile-heading" style={{ margin: 0 }}>Profile</h2>

      <div style={{ display: 'grid', gap: 6 }}>
        <label htmlFor="profile-name">Name</label>
        <input
          id="profile-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          value={name}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'profile-name-error' : undefined}
          style={fieldStyles}
          onChange={(e) => {
            setName(e.target.value);
            if (submitted) setErrors(validate(e.target.value, email));
          }}
          onBlur={() => setErrors(validate(name, email))}
        />
        {errors.name && (
          <span id="profile-name-error" role="alert" style={{ color: '#b3261e', fontSize: 14 }}>
            {errors.name}
          </span>
        )}
      </div>

      <div style={{ display: 'grid', gap: 6 }}>
        <label htmlFor="profile-email">Email</label>
        <input
          id="profile-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          value={email}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'profile-email-error' : undefined}
          style={fieldStyles}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => setErrors(validate(name, email))}
        />
        {errors.email && (
          <span id="profile-email-error" role="alert" style={{ color: '#b3261e', fontSize: 14 }}>
            {errors.email}
          </span>
        )}
      </div>

      <button type="submit" style={{ minHeight: 44, fontSize: 16, padding: '0 20px' }}>
        Save profile
      </button>
    </form>
  );
}
```

**Copy changes:** `"Invalid"` → `"Enter at least 2 characters."`; added `"Enter a valid email address, e.g. name@example.com."`; `"Submit"` → `"Save profile"` (outcome-predictable button label); added a `"Profile"` heading.

**Key behavior changes:** validation on blur/submit instead of every keystroke; submit always enabled and focuses the first invalid field; error text is `role="alert"` + `aria-describedby`-linked so VoiceOver announces it; 44 pt targets and 16 px fonts for iPad touch and no focus-zoom.
