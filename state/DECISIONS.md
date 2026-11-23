# Decisions

Event root: `1b6226d518c8a8a5ca3bd178ef3609bf3fb2a836ee941dfcfc9fa4e29adab705`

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
