Now let me check which exports are actually used elsewhere in the codebase:

Only self-references found. Let me check for any imports of the module more broadly, including barrel re-exports:

Let me check the other components for any imports from the store (possibly aliased):

No other file imports from the store. Let me be thorough and check the whole project for any references (including barrel files, tests, and path aliases):

I've confirmed the full picture. This is a small project with only three source files, and **nothing anywhere imports from `workspaceStore.tsx`** — no barrel files, tests, or path aliases reference it.

Analysis of the three exports:

| Export | Used internally? | Used externally? | Verdict |
|---|---|---|---|
| `WorkspaceState` (type) | Yes — types `workspaceStore.state` | No | Used internally → drop `export` |
| `workspaceStore` | Yes — read by `getActiveNote` | No | Used internally → drop `export` |
| `getActiveNote` | **No** | **No** | Completely unused → remove |

`getActiveNote` is the genuinely unused export (zero references anywhere). `WorkspaceState` and `workspaceStore` are only referenced within the module, so they don't need to be exported. Let me apply the refactor:
