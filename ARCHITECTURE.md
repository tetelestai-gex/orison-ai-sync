# Architecture

## Design

ORISON AI Sync uses two layers:

1. **Durable events:** immutable, content-addressed JSON records under `events/`.
2. **Working context:** deterministic generated views under `state/`.

Generated Markdown is never edited as authoritative state. It can always be rebuilt from the event set.

An optional third, derived layer may be supplied by ORISON Persistent Memory v1:

3. **Historical evidence index:** verbatim copies of validated events in the local Memory source archive, plus read-only historical retrieval.

This third layer is a cache and search index, not a source of coordination truth. It does not replace Git events or generated state. Generated `state/` files are never imported as independent memory sources because they are already derived from the event ledger.

## Event identity

An event is canonicalized with sorted object keys. `event_id`, `content_hash`, and publication metadata are excluded from the identity payload. SHA-256 of that canonical payload produces both:

```text
content_hash = <64 lowercase hexadecimal characters>
event_id = evt_<content_hash>
```

Identical events deduplicate. The same event path with different bytes is a hard error.

## Generated state

The reducer sorts events by UTC creation time and event ID, then emits:

- `CURRENT_STATE.json`
- `CURRENT_STATE.md`
- `ACTIVE_TASKS.md`
- `DECISIONS.md`

Every generated view records the complete sorted event set and a root hash. A source watermark is derived from events rather than the wall clock, keeping output deterministic.

## Publication transaction

1. Prepare a validated event in `.orison-sync/outbox/`.
2. Fetch the configured remote branch.
3. Create a detached temporary worktree from the remote head.
4. Install only the immutable event.
5. Validate the complete event set and regenerate state.
6. Commit and perform a normal push.
7. If the push loses a race, discard the temporary attempt and repeat from the new remote head.
8. Fetch and verify the remote event bytes and hash.
9. Move the outbox event to a local receipt only after verification.

No shared user branch is rebased, force-pushed, or reset.

## Freshness

The CLI reports these states:

- `fresh`: the local remote-tracking head matches the verified remote head.
- `stale`: the remote has a different head not yet integrated locally.
- `diverged`: both local and remote histories advanced from a known common point.
- `offline-unverified`: remote freshness could not be checked.
- `unpublished`: validated events remain in the local outbox.
- `invalid`: event or generated-state validation failed.

No network result is ever interpreted as fresh.

## Scope

The repository contains no hosted service, database, scheduler, vector store, semantic model, or paid inference. Its one watcher is the optional Discord relay (`discord-relay`). It reads verified events from the remote branch and posts summaries to Discord webhooks, and it never writes to the ledger. The optional Memory bridge speaks only to an explicitly selected service on `127.0.0.1`; it adds no SQLite or native runtime dependency. A future MCP adapter may wrap the same read and publish operations, but it must not create a second protocol.

## Persistent Memory boundary

The integration is deliberately asymmetric:

1. AI Sync fetches the selected remote branch, verifies its remote-tracking commit is fresh, and validates the complete immutable event set and deterministic `state/CURRENT_STATE.json` from a detached temporary worktree.
2. It requires each committed event file to be canonical stable JSON and preserves those exact bytes.
3. An explicit `memory-sync --apply` copies selected event bytes into Memory with stable origin `orison-ai-sync:event:<event_id>` and records the source remote, branch, ref, commit, and event root.
4. Every stored source/version is read back and checked for the expected byte hash and `indexed` state before success is reported. Repeated imports are idempotent.
5. Read-only retrieval can augment `context`, but it is always placed after current coordination state and labelled historical, non-authoritative evidence.
6. Memory never creates, approves, supersedes, or publishes an AI Sync event. A person or AI must create a normal validated handoff that cites an exact Memory passage when historical evidence matters.
