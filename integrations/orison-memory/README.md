# ORISON Persistent Memory v1 bridge — optional, not installed

AI Sync and Persistent Memory have separate responsibilities:

| System | Responsibility | Authority |
|---|---|---|
| AI Sync | Cross-environment tasks, decisions, handoffs, approvals, and current coordination state | Immutable Git events and verified repository evidence |
| Persistent Memory | Verbatim source archive, historical search, exact passages, validity windows, and evidence-linked claims | The cited original source; Memory itself is advisory |

The bridge never merges their databases or protocols. It provides two explicit operations over the existing localhost Memory API.

## Read historical evidence with current context

Start Persistent Memory v1 separately in its isolated worktree, then run:

```bash
node bin/orison-sync.mjs context \
  --memory-task "why was this architecture selected?" \
  --memory-mode historical \
  --memory-budget 1200
```

Optional filters are `--memory-as-of`, `--memory-known-at`, and `--memory-entity`. JSON output keeps the layers separate as `coordination` and `persistent_memory`.

If Memory is unavailable, malformed, remote, slow, or does not return an evidence-labelled contract, the command fails explicitly. It never silently pretends that history was checked.

## Import immutable events into Memory

First preview the import. It fetches and verifies `origin/main` but performs no Memory request and no Memory write:

```bash
node bin/orison-sync.mjs memory-sync
```

Then apply it only while the isolated Memory service is running with writes enabled:

```bash
node bin/orison-sync.mjs memory-sync \
  --apply \
  --token-file /absolute/path/to/Tetelestai-orison-memory/dashboard/data-memory/.admin-token
```

Use `--event evt_<sha256>` to import one event. Each record uses:

- source kind `orison-record`;
- format `json-record`;
- scope `project`;
- origin `orison-ai-sync:event:<event_id>`;
- the event timestamp as `observedAt`;
- metadata containing the event path, hash, repository reference, parents, and supersession links.
- verified source metadata containing the remote, branch, ref, Git commit, and complete event root.

Use `--remote` and `--branch` to select a different configured remote branch. The bridge verifies freshness, reads from a detached worktree at that remote-tracking commit, and refuses dirty/uncommitted working-tree events. The committed event bytes must match canonical stable JSON exactly.

The stable origin and immutable bytes make repeat imports idempotent. The bridge imports event sources only—not `state/` summaries—and Memory applies its own secret screening and indexing. It reads the stored source metadata back and requires the expected byte hash and an `indexed` processing state before reporting success.

If a later item in a batch fails, earlier imports remain stored. The error identifies completed event IDs, labels the failed outcome unknown or incomplete, and instructs you to rerun; the stable origins make that retry safe.

## Cite Memory in a handoff

Memory never writes back automatically. When retrieved history is relevant, verify the exact passage and cite it in a normal AI Sync evidence reference:

```text
orison-memory:src_abc123def456@2#140-286
```

That reference identifies source, version, and exact character range. It does not raise the cited text's authority, prove that it is current, or grant permission to act.

## Deliberately not activated

This repository does not register the Memory MCP server, install hooks, start the Memory service, schedule imports, expose it beyond localhost, copy private scopes, or wire Memory into any autonomous trading workflow.
