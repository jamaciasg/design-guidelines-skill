Now let me check which exports are used elsewhere in the codebase:

The grep only found the definition file. Let me verify nothing imports this module via other patterns, and check the project structure:

The project is small. Let me check the components to be thorough about any dynamic or indirect usage:

Let me also check the README and verify there are no config files or tests that could reference these symbols:

I've now got the full picture. Investigation results:

**Usage analysis of the three exports in `src/lib/workspaceStore.tsx`:**
- `getActiveNote` — **completely dead**: zero references anywhere in the repository (not even inside the file itself)
- `WorkspaceState` — only used *inside* the file (as the type annotation for `workspaceStore.state`); never imported from anywhere else
- `workspaceStore` — the core of the module (the store itself); removing this would effectively delete the module, so it must remain as the public API

The rest of the repository (`Sidebar.tsx`, `SyncDialog.tsx`, `README.md`) doesn't import this module at all, so it's safe to remove these unused exports. I'll apply the refactoring:

Now let me verify the result and run a quick syntax check:

The file is clean. Let me try a quick type-check using any available TypeScript:

Done. Refactored `src/lib/workspaceStore.tsx`:

```tsx
type WorkspaceState = { activeNoteId: string | null };

export const workspaceStore = {
  state: { activeNoteId: null } as WorkspaceState,
  setActiveNote(id: string | null) {
    this.state = { ...this.state, activeNoteId: id };
  },
};
```

**What I removed and why:**

| Export | Decision | Reason |
|---|---|---|
| `getActiveNote` | **Removed entirely** | Completely dead — zero references anywhere in the repo, not even internally. It just duplicated `workspaceStore.state.activeNoteId`. |
| `WorkspaceState` | **Un-exported** (kept as internal type) | Never imported by any other file; only used internally as the type annotation for `workspaceStore.state`. |
| `workspaceStore` | **Kept exported, logic untouched** | It's the module's core API. Un-exporting or removing it would gut the store, which goes beyond "removing unused exports." |

**Verification:**
- Grepped the entire workspace (only 4 files exist: the store, `Sidebar.tsx`, `SyncDialog.tsx`, `README.md`) — nothing imports `workspaceStore.tsx`, so no consumer can break.
- Ran `tsc --noEmit --strict` on the file — passes cleanly.

Behavior is fully preserved: the store's runtime logic is byte-identical, and since nothing imports the module, removing the dead accessor and narrowing the type's visibility has no runtime effect.
