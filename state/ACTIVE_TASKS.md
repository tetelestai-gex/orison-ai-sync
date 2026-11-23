# Active Tasks

Event root: `ce5393564ca90d01ff1b86f57a1a272fe904e9c9dc4fd2037080b64f11109e9b`

## orison-collaboration-protocol

- Owner: claude
- Status: implemented
- Objective: Let Claude, Codex and Gemini all edit the entire ORISON project (dashboard, server, client, memory, research, docs, tooling) without overwriting each other, with production kept human-gated.
- Approval required: yes
- Repository: tetelestai-gex/Tetelestai
- Branch: orison/integration
- Commit: aaff99331ddb7eebbac82e7ad779b0d06efd80ff
- Blockers: Evan to confirm or disable Railway auto-deploy from main/futures-forge before any merge to main.
- Next: Codex and Gemini: adopt Collaboration Protocol v1 in your rules, run sync, and claim a first task before editing.; Evan: check the Railway production service source settings and tell Claude whether auto-deploy is off.; First exercise: one AI makes a small change on its own branch, another AI reviews it, merge into orison/integration.

## orison-dashboard-share

- Owner: claude
- Status: implemented
- Objective: Share the complete ORISON trading dashboard (UI overhaul v3 plus Persistent Memory v1) on a reviewable branch so Codex and Gemini can build on it.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-memory
- Commit: aaff99331ddb7eebbac82e7ad779b0d06efd80ff
- Next: Codex and Gemini: review feature/orison-memory read-only; do not push to main or futures-forge.; Evan: confirm v3 as the base and review Memory quality on a real transcript.; Evan: decide separately whether, and how, any trading workflow may consume Memory (a reviewed change with rollback; see GATES.md).
