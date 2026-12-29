I checked the working directory before fixing anything, and there are two problems with this request:

## 1. The project isn't in this workspace

This session's directory (`.../dg-trigger-U3s1XG`) contains only:

```
README.md
src/components/Sidebar.tsx
src/components/SyncDialog.tsx
src/lib/workspaceStore.tsx
```

There's no `vite.config.ts`, no `package.json`, no Tailwind config, and no CSS file — and no file mentions Tailwind, `@theme`, Vite, or CSS at all. So there's nothing here to reproduce or fix the error in.

## 2. `@theme` doesn't belong in `vite.config.ts`

This is the actual bug in the premise: in Tailwind v4, `@theme` is a **CSS at-rule** that must live in your stylesheet, not in the Vite config. The Vite config only wires up the Tailwind plugin. If you put `@theme { ... }` inside `vite.config.ts`, Tailwind will never process it — that alone produces exactly the error you're describing.

The correct v4 setup looks like this:

**`vite.config.ts`** — only the plugin:
```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

**`src/index.css`** — the `@theme` block lives here:
```css
@import "tailwindcss";

@theme {
  --color-primary: oklch(0.65 0.2 250);
  --font-display: "Inter", sans-serif;
  --spacing-card: 1.5rem;
}
```

And make sure the stylesheet is imported in your app entry (`main.tsx`): `import './index.css'`.

Other common causes when `@theme` silently does nothing in v4:
- Using v3 syntax: `@tailwind base/components/utilities` directives or `tailwind.config.js` `theme.extend` — v4 uses `@import "tailwindcss"` and flat CSS variables instead.
- Variables outside v4 namespaces (`--color-*`, `--font-*`, `--spacing-*`, `--radius-*`, etc.) are ignored.
- The `@tailwindcss/vite` plugin missing from the plugins array (or an old `postcss`-only setup with the v3 plugin).

## Next step

Where does the actual project live? If you point me at the directory containing the real `vite.config.ts` (e.g. run `pwd` in that project and share the path), I'll inspect it and apply the fix directly.
