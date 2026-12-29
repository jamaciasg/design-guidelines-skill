Short answer: **that warning doesn't actually fail the build.** Vite's "Some chunks are larger than 500 kB after minification" message is informational — Vite still exits with code 0 and produces the bundle. If `npm run build` is exiting non-zero, something else is going on:

**Most likely causes**

1. **The real error is elsewhere in the output.** A common build script is `tsc && vite build` — a TypeScript error aborts the build, and the chunk-size warning (from a prior successful run's output, or printed by a plugin) makes it *look* like the cause. Look for lines like `error TS2xxx` or an actual Rollup resolution error above the warning.

2. **A plugin or wrapper treats warnings as errors.** `vite-plugin-checker`, some CI scripts that grep output for `warning`, or a custom script can convert it into a failure.

3. **The warning is just noise.** People see it, assume it's fatal, and stop looking — but the exit code comes from something else entirely.

**If you do want to silence the warning** (it's a performance hint, not a bug):

```ts
// vite.config.ts
export default defineConfig({
  build: {
    chunkSizeWarningLimit: 1000, // raise threshold, or
    rollupOptions: {
      output: {
        manualChunks: { vendor: ['react', 'react-dom'] }, // or split properly
      },
    },
  },
});
```

**One note:** this workspace (`dg-trigger-VjKzRu`) only contains `README.md` and a few source files — no `package.json`, `vite.config.ts`, or `node_modules` — so I can't reproduce your build here. If you paste the **full build output** (especially the last ~20 lines before the exit), or tell me which directory the build runs in, I can pinpoint the actual failure.
