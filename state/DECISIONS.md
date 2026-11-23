# Decisions

Event root: `3a512ee2762b1817b77b2bba66d2f0c9bda7c86e131416b83de39549b85328d7`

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
