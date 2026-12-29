The graphify skill is loaded. Per its fast path, I'll first check whether an existing graph is present before doing anything else.

No `graphify-out/` in the current directory. Let me look at what's here and search for the graph elsewhere.

Found it — there's a `graphify-out` directory at `/Users/kzuryo/Documents/GitHub/DragoNote-Alpha/graphify-out`. Let me check whether it contains a pre-built graph, and then answer from there.

Since `graph.json` exists, the skill's fast path applies: skip the pipeline and answer from the existing graph. First set up the interpreter guard, then run the query.

The interpreter is ready. Now I'll query the graph about the sync engine — first I'll expand the vocabulary of the query against the graph itself, then run a BFS traversal.

The graph matched the sync engine's module family. Let me narrow the traversal to get the edges/structure, and check the report's community sections for the sync communities.

The report shows sync-related communities (23 `useCloudSyncSettings.ts`, 44 `IcloudAndFirestorePanel.tsx`, 31 Rust `lib.rs` sync functions). To accurately map the modules and their connections, I'll fetch the outlines of the main sync files and a depth-1 edge view.

Good — I've grasped the core structure. I'll complete the overall picture with the Firestore side, the Rust/Tauri native layer, the adapter consumers, and the hub sections of the report.

One more pass to confirm the orchestration layer — who drives `folderLiveSync` and `useFirestoreSync`:

Here's the sync engine architecture, summarized from the existing graph at `/Users/kzuryo/Documents/GitHub/DragoNote-Alpha/graphify-out/graph.json` (3,274 nodes; note: the graph belongs to the DragoNote-Alpha repo, not this temp workspace).

## Architecture summary

The sync engine is a **layered, provider-agnostic design** with a deterministic core in `src/lib/`, React hooks as the orchestration layer, settings UI on top, and Rust/Tauri filesystem primitives at the bottom:

```
UI:  CloudSyncSection / panels / ConflictResolverModal
          │
Ctrl: useCloudSyncSettings (CloudSyncController)   workspaceStore → useFirestoreSync
          │                                              │
Core: syncEngine.ts  (encrypt · merge · snapshot · conflict diff)
          │
Transport: cloudSync.ts (Drive/WebDAV) · firebase.ts (Firestore) · folderLiveSync.ts (local folder)
          │
Native: src-tauri/src/lib.rs (pick_sync_folder, read/write sync files & binary assets)
```

- **Encryption-first vault model**: vault payloads are AES-encrypted (`deriveAesKey`, `encryptVaultPayload`/`decryptVaultPayload` at `src/lib/syncEngine.ts:91-147`) before any provider sees them; `WorkspaceVaultBundle` (`src/lib/cloudSync.ts:19`) is the portable bundle format.
- **Conflict handling is split**: vault-level diffs via `computeVaultConflictDiff` (`syncEngine.ts:209`) surfaced in `ConflictResolverModal.tsx`; item/text-level non-destructive merges via `conflictMerge.ts` (`mergePageNonDestructive:73`, `computeTextMergeHunks:106`).
- **Three sync channels**: Google Drive + WebDAV (`cloudSync.ts`), realtime Firestore (`useFirestoreSync.ts` → `workspaceFirestore.ts` payload builders), and local-folder live sync with watermarks (`folderLiveSync.ts:51-63`).

## Main modules

**Core (`src/lib/`)**
| Module | Role |
|---|---|
| `syncEngine.ts` | Hub: encryption, revision snapshots (`:316-359`), conflict diff, `smartMergeVaultBundles:254`, Dropbox up/down, `deleteCloudData:411` |
| `syncAdapter.ts` | Provider contract: `SyncAdapter` interface (`.pull/.push/.merge/.subscribeStatus`, `:31`) + status state machine (`transitionSyncStatus:54`) |
| `cloudSync.ts` | Drive backup + WebDAV transport, bundle build/parse |
| `folderLiveSync.ts` | Local-folder sync: watermarks, `pushDeviceStateToSyncFolder:83`, `pullAndMergeFromSyncFolder:143` |
| `conflictMerge.ts` | Device IDs, `mergeById`, text merge hunks |
| `firebase.ts` | Firestore client + Drive token cache |

**Orchestration (`src/features/workspace/hooks/`)**
- `useFolderSyncAndSessions.ts` — drives folder push/pull (graph-verified call sites at `:221, :264, :360`)
- `useLocalWorkspacePersistence.ts` — local persistence interplay (`:478`)
- `useFirestoreSync.ts` — wired into `WorkspaceProvider` at `src/lib/workspaceStore.tsx:540`
- `helpers/workspaceFirestore.ts` — Firestore payload builders + preference hydration

**Settings UI / conflict UX**
- `features/settings/sections/cloudSync/useCloudSyncSettings.ts` — `CloudSyncController:672`, connect/disconnect handlers
- Panels: `CloudSyncSection.tsx`, `ExternalProvidersAndE2eePanel.tsx`, `IcloudAndFirestorePanel.tsx`
- `components/ConflictResolverModal.tsx`, `SyncConfirmationModal`

**Native (Rust/Tauri, `src-tauri/src/lib.rs`)**
- `pick_sync_folder:102`, `write/read_sync_text_file:129-143`, `write/read/has_sync_binary_asset:157-197`, `list_sync_files:210`

**Shared types & tests**
- `src/types/workspace.ts` (`WorkspaceItem`, `WorkspacePage`, `FolderNode`, `Stroke`), `tests/sync-engine.test.ts`, `tests/sync-adapter.test.ts`

One honest observation from the graph: the `SyncAdapter` interface in `syncAdapter.ts` has **no production importers** — only `tests/sync-adapter.test.ts` imports it, so the abstraction is defined but providers appear to be wired directly through `useCloudSyncSettings`/`cloudSync` rather than through it.

The most interesting thread this graph can pull: **how a Firestore conflict ends up in `ConflictResolverModal` and gets resolved back through `syncEngine`'s merge** — it crosses four community boundaries (workspace, settings, lib, UI). Want me to trace it?
