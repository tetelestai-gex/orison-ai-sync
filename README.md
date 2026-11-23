# ORISON AI Sync

ORISON AI Sync is a private, Git-backed coordination ledger for Claude Code, Google Antigravity, ChatGPT desktop, and Codex.

Its workflow is:

> READ → UNDERSTAND → WORK → VERIFY → PUBLISH → HAND OFF

The repository stores immutable structured events and generates compact working context from them. It is intentionally isolated from the Tetelestai trading repository and has no broker, trading, risk-control, scheduler, market-data, deployment, or production-database capability.

## Status

The core CLI and transport are under development on `feature/codex-ai-sync`. No environment hooks or MCP servers are installed by this repository.

## Commands

```bash
npm test
node bin/orison-sync.mjs doctor
node bin/orison-sync.mjs status
node bin/orison-sync.mjs context
node bin/orison-sync.mjs handoff --input handoff.json
node bin/orison-sync.mjs handoff --input handoff.json --publish
node bin/orison-sync.mjs validate
```

`handoff` prepares and validates an event in a local, gitignored outbox. Publication uses an isolated temporary Git worktree, performs only normal non-force pushes, retries non-fast-forward races from the latest remote state, and verifies the exact remote event before reporting success.

## Authority

The generated files in `state/` are replaceable views. Only the immutable JSON files under `events/`, explicit policy documents, verified repository state, and authoritative external records are evidence. AI prose is never self-verifying.

See [ARCHITECTURE.md](ARCHITECTURE.md), [SECURITY.md](SECURITY.md), and [TRUST_MODEL.md](TRUST_MODEL.md).
