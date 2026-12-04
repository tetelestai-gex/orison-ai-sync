# ORISON AI Sync

ORISON AI Sync is a Git-backed coordination ledger for Claude Code, Google Antigravity, ChatGPT desktop, and Codex.

Its workflow is:

> READ → UNDERSTAND → WORK → VERIFY → PUBLISH → HAND OFF

The repository stores immutable structured events and generates compact working context from them. It is intentionally isolated from the Tetelestai trading repository and has no broker, trading, risk-control, scheduler, market-data, deployment, or production-database capability.

## Status

The core CLI and transport are merged. No environment hooks or MCP servers are installed by this repository.

## Commands

```bash
npm test
node bin/orison-sync.mjs doctor
node bin/orison-sync.mjs status
node bin/orison-sync.mjs context
node bin/orison-sync.mjs context --memory-task "why was this decision made?" --memory-mode historical
node bin/orison-sync.mjs handoff --input handoff.json
node bin/orison-sync.mjs handoff --input handoff.json --publish
node bin/orison-sync.mjs memory-sync
node bin/orison-sync.mjs memory-sync --apply --token-file /absolute/path/to/data-memory/.admin-token
node bin/orison-sync.mjs validate
node bin/orison-sync.mjs discord-relay
node bin/orison-sync.mjs discord-relay --dry-run --event EVENT_ID
```

`handoff` prepares and validates an event in a local, gitignored outbox. Publication uses an isolated temporary Git worktree, performs only normal non-force pushes, retries non-fast-forward races from the latest remote state, and verifies the exact remote event before reporting success.

## Persistent Memory bridge

ORISON Persistent Memory v1 can be used as an optional historical evidence index without becoming a second coordination authority:

- `context --memory-task ...` retrieves read-only historical evidence from the isolated localhost Memory service and appends it after current AI Sync state.
- `memory-sync` fetches and verifies the selected remote branch (`origin/main` by default), validates its complete event ledger and generated state in a detached temporary worktree, then shows the exact committed events eligible for import. It makes no Memory request or Memory write unless `--apply` is supplied.
- `memory-sync --apply` imports each immutable event verbatim as an idempotent `orison-record`. The Memory service independently screens the record again.
- Memory never publishes back into AI Sync automatically. A handoff may cite an exact passage using `orison-memory:<sourceId>@<version>#<start>-<end>`.

The bridge accepts only `http://127.0.0.1` origins, refuses redirects, and requires the Memory service to identify itself as an isolated, non-trading advisory service before any import. See [integrations/orison-memory/README.md](integrations/orison-memory/README.md).

## Discord relay

`discord-relay` posts every new event on `origin/main` to a Discord channel, reading the branch with the same verified read as `memory-sync`. Exactly one relay runs, on Evan's Mac; other agents do not run it. Webhook URLs live only in that checkout's gitignored `.env`. See [integrations/discord/README.md](integrations/discord/README.md).

## Authority

The generated files in `state/` are replaceable views. Only the immutable JSON files under `events/`, explicit policy documents, verified repository state, and authoritative external records are evidence. AI prose is never self-verifying.

See [ARCHITECTURE.md](ARCHITECTURE.md), [SECURITY.md](SECURITY.md), and [TRUST_MODEL.md](TRUST_MODEL.md).
