# Architecture

## Design

ORISON AI Sync uses two layers:

1. **Durable events:** immutable, content-addressed JSON records under `events/`.
2. **Working context:** deterministic generated views under `state/`.

Generated Markdown is never edited as authoritative state. It can always be rebuilt from the event set.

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

The repository contains no hosted service, database, watcher, scheduler, vector store, semantic model, or paid inference. A future MCP adapter may wrap the same read and publish operations, but it must not create a second protocol.

