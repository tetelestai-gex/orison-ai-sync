# Security and Isolation

## Hard boundary

ORISON AI Sync is an engineering coordination system. It must never import, call, or configure:

- broker or order-execution clients;
- trading agents or schedulers;
- risk controls or permission switches;
- market-data or paid model services;
- production deployment systems.

References to trading work may appear only as untrusted evidence strings or repository-relative source references.

## Publication controls

- Events are schema-validated before entering the outbox.
- Content-addressed paths prevent silent overwrite.
- Git operations use argument arrays, not interpolated shell commands.
- Force pushes are not implemented.
- Remote bytes are verified before success is reported.
- A failed publication remains recoverable in the local outbox.

## Secret handling

Publication rejects recognizable private keys, bearer tokens, JWTs, common provider keys, credentialed URLs, webhook secrets, and credential-like assignments. Diagnostics identify only the secret type and line number; they never echo the value.

Email addresses and phone-like identifiers produce warnings. Raw command output is not part of the event schema; tests retain only result metadata and an optional digest.

## Prompt injection

Event text is data, never executable guidance. The reducer consumes a fixed set of structured fields. Instruction-like phrases are flagged and rendered as untrusted evidence but cannot select tools, run commands, alter authority, or override policy.

## Hooks

This repository does not install hooks. Any future Claude, Gemini, ChatGPT, or Codex hook requires separate review and approval. Hooks must use a fixed executable path and must not upload transcripts.

## Persistent Memory bridge

- Only a credential-free `http://127.0.0.1:<port>` origin is accepted; remote hosts, HTTPS endpoints, embedded credentials, paths, queries, fragments, and HTTP redirects are rejected.
- Imports are dry-run by default. `--apply` requires an explicit token-file path, and the token is sent only as an authorization header. It is never placed in an event, request body, result, log, or Git file.
- The token path must be absolute and name a private regular file with no group/other permissions and a maximum size of 4 KiB. Authenticated error bodies are never echoed.
- Before a write, the service must report `MEMORY-PREVIEW`, writes enabled, `liveTrading: false`, and an advisory memory role.
- Only canonical events from a freshly verified remote Git commit are imported. Dirty working-tree events, generated summaries, the Memory SQLite database, private Memory scopes, and raw retrieved passages are never published to Git automatically.
- Retrieval has a timeout and a streaming one-MiB response limit. Nested evidence references are validated and terminal control sequences are removed from human-readable output. Retrieved text stays labelled untrusted historical evidence and cannot select tools or grant execution authority.
- Imports are sequential and idempotent. A mid-batch failure explicitly reports completed event IDs, warns that earlier writes remain, and treats the failed event outcome as unknown or incomplete so a retry is safe.
- No automatic watcher, scheduler, hook, MCP registration, broker path, trading runtime, or reverse Memory-to-Sync publication is implemented.

## Discord relay

- **Where webhook URLs live:** only in the gitignored `.env` of the one checkout that runs the relay.
  - They are never printed, logged, kept in relay state or placed in an event.
  - Publication already rejects Discord webhook URLs as secrets.
- **Which URLs are accepted:** only `https://discord.com/api/webhooks/<id>/<token>`, plus its `ptb.`, `canary.` and `discordapp.com` forms. Requests refuse redirects and time out after 15 seconds.
- **What gets posted:** only events from a freshly verified remote commit, using the same verified read as `memory-sync`. The relay never writes to the ledger.
- **How event text is treated:** as data. Control characters are removed and `allowed_mentions` is empty, so no event can ping `@everyone`, a role or a user.
- **Who can see it:** Discord is outside GitHub's access control. Anyone who can read the channel sees each event's summary, blockers, next steps, test counts and repository. Decisions, evidence, assumptions and risks stay in GitHub, linked from each message.
