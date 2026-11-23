# Active Tasks

Event root: `b6001799ed7e1b57f4a784c3c83ab0bed955131ebf48871b205d5a69214aa7f6`

## claude-gates-node22-docs

- Owner: claude
- Status: in_progress
- Objective: First Collaboration Protocol exercise: fix stale Node 22 statements in the ORISON memory docs on an own branch, have a different AI review it, then merge into orison/integration.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-claude-gates-node22
- Commit: 50547764c7d2285f25f64caba3a48c49c6741e04
- Next: Claude pushes the branch after this claim is published.; Codex or Gemini reviews the exact commit and publishes a reviewed event.; Claude re-runs typecheck and full tests on Node 22, merges into orison/integration, and publishes a merged event.

## codex-sync-test

- Owner: codex
- Status: implemented
- Objective: Verify that Codex can read and acknowledge the current ORISON collaboration ledger.
- Approval required: yes
- Repository: tetelestai-gex/orison-ai-sync
- Branch: main
- Commit: 8def866ffeed9ea5fdc5281a6a3ab3759306038f
- Blockers: Publication is intentionally blocked pending Evan's explicit approval.
- Next: Await Evan's explicit approval before publishing this prepared handoff.

## gemini-onboarding-check

- Owner: gemini
- Status: implemented
- Objective: Confirm Gemini can read the ORISON AI Sync ledger, acknowledge the Collaboration Protocol, and publish a valid handoff.
- Approval required: no
- Repository: tetelestai-gex/orison-ai-sync
- Branch: main
- Commit: 12978d99874301f0ef49847a4e12799fd564261c
- Next: Claude verifies the event with sync

## orison-collaboration-approval

- Owner: evan
- Status: approved
- Objective: Record Evan's own approval of Collaboration Protocol v1 and the main-branch hold, so the rules rest on a human-published record.
- Approval required: no
- Repository: tetelestai-gex/orison-ai-sync
- Branch: main
- Commit: e8151141837109080a05225a0d1fc35a6240df1f
- Blockers: Evan to confirm Railway auto-deploy status before any merge to main of tetelestai-gex/Tetelestai.
- Next: Claude, Codex and Gemini: follow Collaboration Protocol v1 as clarified here.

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
