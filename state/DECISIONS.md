# Decisions

Event root: `59f44f89502d71a85209bd7a83d699300e2fd6b646147442a879ccacb4e0588c`

- **reviewed_document** — Keep AI Sync as a thin separate Git repository and leave Tetelestai and the existing ORISON memory proof of concept untouched.
  - Task: orison-ai-sync-mvp
  - Evidence: [evt_beb5c07c2cc4d9ef481419b0ff3676050dd587fb409671389e83506b086e8150](../events/2026/11/23/evt_beb5c07c2cc4d9ef481419b0ff3676050dd587fb409671389e83506b086e8150.json)
- **reviewed_document** — Keep all environment hooks and MCP adapters uninstalled until the explicit-workflow review checkpoint.
  - Task: orison-ai-sync-mvp
  - Evidence: [evt_beb5c07c2cc4d9ef481419b0ff3676050dd587fb409671389e83506b086e8150](../events/2026/11/23/evt_beb5c07c2cc4d9ef481419b0ff3676050dd587fb409671389e83506b086e8150.json)
- **reviewed_document** — AI Sync remains authoritative for cross-environment tasks, decisions, approvals, handoffs, and current coordination state.
  - Task: orison-persistent-memory-bridge
  - Evidence: [evt_a68aec229f10e9799493d9dcdc0aadffed9fa3db9305e45bb683b7f197e91ce4](../events/2026/11/23/evt_a68aec229f10e9799493d9dcdc0aadffed9fa3db9305e45bb683b7f197e91ce4.json)
- **reviewed_document** — Persistent Memory remains advisory historical evidence; it never automatically creates or supersedes AI Sync events and never grants trading or execution authority.
  - Task: orison-persistent-memory-bridge
  - Evidence: [evt_a68aec229f10e9799493d9dcdc0aadffed9fa3db9305e45bb683b7f197e91ce4](../events/2026/11/23/evt_a68aec229f10e9799493d9dcdc0aadffed9fa3db9305e45bb683b7f197e91ce4.json)
- **ai_report** — Dashboard code lives in tetelestai-gex/Tetelestai on feature/orison-memory; orison-ai-sync stays a thin coordination ledger that holds only handoffs and does not receive trading code.
  - Task: orison-dashboard-share
  - Evidence: [evt_c1f85085a13ddc347579bbe1c54e123bd0b785c4c1b20bf6292a3f54d910c06b](../events/2026/11/23/evt_c1f85085a13ddc347579bbe1c54e123bd0b785c4c1b20bf6292a3f54d910c06b.json)
- **ai_report** — Claude pushes each new commit on feature/orison-* branches after it is made, never to main or production branches.
  - Task: orison-dashboard-share
  - Evidence: [evt_c1f85085a13ddc347579bbe1c54e123bd0b785c4c1b20bf6292a3f54d910c06b](../events/2026/11/23/evt_c1f85085a13ddc347579bbe1c54e123bd0b785c4c1b20bf6292a3f54d910c06b.json)
- **user_decision** — Evan approved the Persistent Memory review checkpoint as passed and authorised setup of the read-only orison-memory MCP adapter and the AI Sync to Memory import. This satisfies the condition in evt_beb5c07c to keep hooks and MCP adapters uninstalled until the explicit-workflow review checkpoint, for Claude Code on Evan's machine.
  - Task: orison-dashboard-share
  - Evidence: [evt_c1f85085a13ddc347579bbe1c54e123bd0b785c4c1b20bf6292a3f54d910c06b](../events/2026/11/23/evt_c1f85085a13ddc347579bbe1c54e123bd0b785c4c1b20bf6292a3f54d910c06b.json)
- **ai_report** — The orison-memory MCP adapter and the AI Sync context hook are read-only context sources for Claude Code only. Runtime consumption of Memory by Coach, VAPOR or any trading agent, LLM-assisted extraction, merge and deploy remain unauthorised and need a separate reviewed change with a rollback.
  - Task: orison-dashboard-share
  - Evidence: [evt_c1f85085a13ddc347579bbe1c54e123bd0b785c4c1b20bf6292a3f54d910c06b](../events/2026/11/23/evt_c1f85085a13ddc347579bbe1c54e123bd0b785c4c1b20bf6292a3f54d910c06b.json)
- **user_decision** — Claude, Codex and Gemini may each edit any ORISON file (dashboard server, client, shared, memory, research, docs, tests, tooling). Each may merge into main after tests pass and a different AI has cross-reviewed, subject to the main-merge hold below. Deploys, live broker or trading changes, risk limits, enabling or disabling agents, production data, paid services, credentials and runtime consumption of Memory by trading agents still need Evan's approval each time.
  - Task: orison-collaboration-protocol
  - Evidence: [evt_b55265814916a439a4f503613a147ccda2edb3062626f379ad32c3d6a59840f5](../events/2026/11/23/evt_b55265814916a439a4f503613a147ccda2edb3062626f379ad32c3d6a59840f5.json)
- **ai_report** — Collaboration Protocol v1. (1) Claim: after sync, publish an in_progress task event naming the task id, area and files before editing; if another active task overlaps, coordinate through the ledger or ask Evan. (2) Branch: work on feature/orison-<ai>-<task> cut from the latest orison/integration; push only your own branch, non-force. (3) Integrate into orison/integration only with observed passing typecheck and full tests on Node 22, a clean merge with the latest integration, and a reviewed event from a different AI citing the exact commit. (4) Record a merged event with the resulting commit. (5) Never force-push, rewrite shared history, delete another AI's branch, edit state/ or published events by hand, or self-approve.
  - Task: orison-collaboration-protocol
  - Evidence: [evt_b55265814916a439a4f503613a147ccda2edb3062626f379ad32c3d6a59840f5](../events/2026/11/23/evt_b55265814916a439a4f503613a147ccda2edb3062626f379ad32c3d6a59840f5.json)
- **ai_report** — HOLD: no AI merges or pushes to main (or futures-forge) until Evan confirms that Railway GitHub auto-deploy for the production service is off or points elsewhere. A push to main may deploy to production. This preserves Evan's rule that deploying needs his approval.
  - Task: orison-collaboration-protocol
  - Evidence: [evt_b55265814916a439a4f503613a147ccda2edb3062626f379ad32c3d6a59840f5](../events/2026/11/23/evt_b55265814916a439a4f503613a147ccda2edb3062626f379ad32c3d6a59840f5.json)
