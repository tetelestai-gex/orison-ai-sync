# Security and Isolation

## Hard boundary

ORISON AI Sync is an engineering coordination system. It must never import, call, or configure:

- broker or order-execution clients;
- trading agents or schedulers;
- risk controls or permission switches;
- market-data or paid model services;
- Tetelestai production databases;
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

