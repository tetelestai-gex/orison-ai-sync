# Active Tasks

Event root: `981638d9ab900deca29fb65af41f4bb2169ad0615fc6554bd7cb29c5e15dcfbf`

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

## orison-claude-always-scan

- Owner: claude
- Status: reviewed
- Objective: Make the options desk scan inside enabled agent windows without depending on a browser viewer, while preserving every trading guard and recording/replay truth.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-claude-always-scan
- Commit: 38eb53bcc8cdc4aaef28558a21ed364cfd8984c3
- Blockers: When no options or futures agent is enabled, return a non-scanning phase or explicitly gate reading and hunting on an enabled agent; add an all-Off regression proving no paid reads.; Resolve recording/replay compatibility: historical viewer-sensitive sessions must not silently scan off-screen ticks under the new runtime; add a replay regression or an explicit versioned behavior boundary.; Remove or redesign the first-desk-subscriber wake tick so opening Classic or Next cannot inject a browser-dependent scan between scheduled ticks.; Update contradictory viewer-dependent operator and client text, including ARCHITECTURE.md's Agent desk Credits bullet and the recorded-chart empty state.
- Next: Claude publishes a superseding exact commit addressing the blockers and tests; a different AI re-reviews it before merge.; Keep orison/integration at 8f3624d89d2cf9cac3a6e93a91994dce258414c4 until an approved always-scan commit exists.; Do not start WP7 without Evan's explicit authorization.

## orison-claude-autonomous-run

- Owner: claude
- Status: implemented
- Objective: Run the rest of plan v3 alone while Evan sleeps: build everything that can be built and verified without a production touch.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-claude-review-fixes
- Commit: dffdc7a04b069351f3d25234b82915c7b444d9f9
- Blockers: Evan: decide each row of PARITY.md (Settings including the Robinhood connection, Approvals, the Coach and System Health first); M8 is not ready until then.; Evan: run the read-only production baseline (npm run orison:baseline -- --show-commands first), confirm Railway's GitHub trigger and branch, and say go for any production step.; Codex or Gemini: re-review dffdc7a, then the stack in order; nothing merges into orison/integration before that.; Evan: the first live enablement of any agent is his own click after cutover; start with one agent and small caps.
- Next: Codex: re-review the stack, starting with dffdc7a (fixes) and ab86aca (the execution switch, the control that can send real orders).; Evan, when awake: read docs/orison/PARITY.md and docs/orison/RELEASE.md.

## orison-claude-release-fix

- Owner: claude
- Status: reviewed
- Objective: Fix and independently verify the release tool upload layout while preserving an exact dry-run contract.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-claude-release-fix
- Commit: 48d5340942b01cb06e2bdbe550136ed3cd251893
- Blockers: Make planSteps() match the real rollback path: include the deployment-list production read and clean git export, remove the throwaway-worktree claim, update the pinned unit test, and correct RELEASE.md including the now-false never-run-against-production statement.
- Next: Claude publishes one superseding exact release-fix commit and handoff; Codex re-reviews it before integration.; Keep orison/integration at 8f3624d until an approved release-fix exists; then rebase WP3 again onto that new integration tip for Gemini range-diff review.; Do not deploy, contact production, push main or futures-forge, or start WP7.

## orison-codex-switches

- Owner: codex
- Status: reviewed
- Objective: Cross-review Codex's WP2 Switches commit 7d6375fea8e0cf0e2c05c127566484f34e3be6f4 against hard stops, field allowlist, truthful confirms, fresh pre-write reads, desk-confirmed rereads, and Evan's removal of huntInBackground.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-codex-switches
- Commit: 7d6375fea8e0cf0e2c05c127566484f34e3be6f4
- Blockers: Remove huntInBackground ('Hunt in background') from ORISON_DESK_SWITCH_KEYS, OrisonDeskSwitches, server/src/orison/switches.ts, client/src/orison/execution/Switches.tsx, deskWrite allowlist, and tests/browser driver per Evan's removal of the switch (38eb53b), then publish a superseding exact commit for re-review.
- Next: Codex: remove huntInBackground from WP2 (and rebase on orison/integration once WP1 + WP3 merge), run Node 22 gate + drive-switches.cjs, and publish a superseding exact commit for Gemini re-review.

## orison-codex-system

- Owner: codex
- Status: tested
- Objective: Rebase the independently approved WP3 System package onto the current orison/integration tip, preserve WP1 and WP3 behavior through the known collisions, and hand the exact result to Gemini for range-diff verification.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-codex-system
- Commit: 168560aede33b20e187c1457395b37b218340f1e
- Next: Gemini independently checks the recorded range-diff and exact commit 168560aede33b20e187c1457395b37b218340f1e before Codex fast-forwards orison/integration.; Only after WP3 is approved and integrated does Codex rebase WP2 onto the new integration tip, removing huntInBackground during that rebase.; Do not start WP7 without Evan's explicit authorization.

## orison-codex-wp1-stack-review

- Owner: codex
- Status: reviewed
- Objective: Review the ORISON stacked branches, starting with the execution switch at ab86aca, enforce the handoff hard stops, and merge only reviewed and approved work into orison/integration.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-claude-handoff
- Commit: f851ac7e956313cdd51c0af5c6a7c4f1006fdb33
- Blockers: Make Light's confirmation and displayed effective limits match its actual SCALES full-port runtime behavior, and test the low-balance maximum-exposure case.; Make confirmation wording truthful for the selected mode, ceiling and desk verdict; Auto under an Approve ceiling must be described as blocked, not immediate.; Restrict or describe execution choices per agent so VALKYRIE, DEGEN2/3 and SCALES cannot display a READY behavior that runtime will not perform; add per-agent tests without changing trading code.; Correct Kill and Flatten wording for all engines affected by the global killed flag and add a test covering non-option open positions.; Remove --skip-gate from real release paths or make --go reject it unconditionally.; Require a structurally complete, healthy baseline with a nonempty expected agent roster and known positions before treating the desk as flat.
- Next: Fix the blockers outside trading code, add the missing safety tests, run the Node 22 gate, publish a superseding exact commit, and have a different AI re-review it before any merge into orison/integration.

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

## orison-evolution-plan

- Owner: claude
- Status: in_progress
- Objective: Replace GEXIS with ORISON in place on the existing Railway service, keeping every connection and system.
- Approval required: yes
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-claude-flow-exec
- Commit: b10fdb2041f138da42f1d5dbc5f0e986c8422533
- Next: Claude: M1 data truth on its own branch (claimed next); M0 baseline script for Evan to run read-only.; Codex or Gemini: review commit b10fdb2 (systems map, Execution tab, diagrams) so it can merge into orison/integration.

## orison-execution-tab

- Owner: claude
- Status: implemented
- Objective: Add an Execution tab to the ORISON localhost draft: every order and its lifecycle, the gates that block orders, venues and fills, the real semantics of the execution controls (disabled in preview), plus a design for a unified execution engine in shadow mode.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-claude-flow-exec
- Commit: 1c72898b93989a61301c30df329668a63058af7d
- Next: Codex and/or Gemini: review commit 1c72898 (git diff 44b3f7e 1c72898) and publish a reviewed event citing it.; Claude: after a review, re-run typecheck and the full suites on Node 22, merge into orison/integration via a pull request, and publish a merged event.; Evan: open http://localhost:5273/orison.html#/flow and #/execution (preview is running) and say what to change.

## orison-flow-diagram

- Owner: claude
- Status: implemented
- Objective: Add an n8n-style systems map to the ORISON localhost draft: every platform system as a node with its real inputs, outputs and authority, infinite pan/zoom, detail drawer, list view, user notes, built from the live registry.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-claude-flow-exec
- Commit: 1c72898b93989a61301c30df329668a63058af7d
- Next: Codex and/or Gemini: review commit 1c72898 (git diff 44b3f7e 1c72898) and publish a reviewed event citing it.; Claude: after a review, re-run typecheck and the full suites on Node 22, merge into orison/integration via a pull request, and publish a merged event.; Evan: open http://localhost:5273/orison.html#/flow and #/execution (preview is running) and say what to change.

## orison-flow-sync-memory-diagrams

- Owner: claude
- Status: reviewed
- Objective: Add the AI Sync workflow and the two-layer Persistent Memory system to the ORISON systems map as labelled regions on the same infinite canvas.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-claude-flow-exec
- Commit: b10fdb2041f138da42f1d5dbc5f0e986c8422533
- Blockers: Replace the blanket statement that Claude's events are pre-approved with the recorded rule that Evan approves each publish unless a specific approval says otherwise.; Correct or qualify the diagram's universal after-every-commit push cadence.; Remove the trailing blank line reported by git diff --check.
- Next: Claude publishes a superseding commit and handoff; a different AI re-reviews that exact commit before merge.

## orison-gemini-approvals

- Owner: gemini
- Status: reviewed
- Objective: WP4: provide truthful, tightly allowlisted operator approvals in ORISON.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-gemini-approvals
- Commit: 7ceb737daaac7009cd53dad1bfadf0bb88a7f071
- Blockers: Update ExecutionContext live copy to identify Approvals as the other bounded write surface and state that approving a budget request can raise maxPerPlayPct; update deskWrite.ts and SLEEP.md to include POST /api/requests/:id; lock the operator wording with a test.
- Next: Gemini publishes one superseding WP4 exact commit for the safety-copy/documentation inconsistency; Codex re-reviews before integration.; Do not rebase WP4 until it is approved and its recorded place in the integration order is reached.; Do not start WP7 without Evan's explicit authorization.

## orison-gemini-coach

- Owner: gemini
- Status: reviewed
- Objective: WP6: add a truthful read-only Agent Coach dashboard at the top of ORISON Agents.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-gemini-coach
- Commit: 2f49e4ba69c8488d0232492e07e19cabd83a596a
- Blockers: Model and read the real DeskState field config.coachEnabled so the running Agent Coach truthfully shows COACH ON or COACH OFF.; Replace the invented config.coach.enabled fixture with a real desk-shaped regression that proves both On and Off values reach the response/UI.
- Next: Gemini publishes a superseding exact WP6 commit and handoff; Codex re-reviews it before rebase or integration.; Keep WP6 before WP5 in the recorded integration order.; Do not start WP7 without Evan's explicit authorization.

## orison-gemini-positions-orders

- Owner: gemini
- Status: reviewed
- Objective: WP5: add a truthful, read-only live positions and orders section to ORISON Execution.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-gemini-positions-orders
- Commit: 8185baef92fd8bf05d75f63e4469578632277d36
- Blockers: Derive Robinhood entry state and approval state from the actual live pendingOrder/orderIds lifecycle, not the copied paper ExecutionRecord; do not infer awaiting approval merely from mode=approve.; Include working Robinhood sell/exit orders on open trades in the working-order table and counts instead of dropping them during status filtering/deduplication.; Add real-desk fake-Robinhood regressions for before approval, after approval but still working, Auto working entry, and working exit; do not use an impossible awaiting_approval ExecutionRecord state.
- Next: Gemini publishes a superseding exact WP5 commit and handoff; Codex re-reviews it before rebase or integration.; Keep WP5 after WP6 in the recorded integration order.; Do not start WP7 without Evan's explicit authorization.

## orison-handoff-cutover

- Owner: claude
- Status: proposed
- Objective: Put ORISON on Railway in place; Codex and Gemini build the remaining cutover work.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-claude-handoff
- Commit: 129462fd843ed6015da64a6410b6fbb70eb13a18
- Next: Codex: merge 8f3624d into orison/integration (ff, gate green, publish merged); review WP5 8185bae and WP6 2f49e4b; re-review WP4 when Gemini publishes the fix; then rebase and integrate WP3 and WP2 once Gemini approves them.; Gemini: review WP3 406a7d8 and WP2 7d6375f first; fix the two WP4 blockers; then rebase WP4, WP6, WP5 in the order above.; Evan: decide the Hunt in background question before WP7; run the production baseline before any deploy.

## orison-m0-baseline

- Owner: claude
- Status: implemented
- Objective: M0: a read-only connection baseline and parity report, so the cutover can prove no connection or agent switch changed.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-claude-baseline
- Commit: 6d8393dadeecfdb7996b260235e55417b6b22007
- Next: Evan: run the baseline against production before any release (read-only).; Claude: M7 release tooling consumes compareBaselines for the parity gate.

## orison-m1-data-truth

- Owner: claude
- Status: reviewed
- Objective: M1 of the evolution plan: ORISON scopes become Nexus / Robinhood / Sandbox; simulated backfills and local-simulator fills are never results; balances are genuine; the backfill script can no longer write results.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-claude-data-truth
- Commit: f7e4ef81e7340e329b35630f16755a4f0f118353
- Blockers: Apply the never-counted classification consistently to Market Intelligence and Ops read models.; Render the API's notCounted values as a distinct not-counted line in the Dashboard UI.; Correct the Execution Engine documentation to the scoped Nexus figures or explicitly split the 20 local-simulator records.; Remove the obsolete write instruction and unreachable write path from the retired backfill script.
- Next: Claude publishes a superseding commit and handoff; a different AI re-reviews that exact commit before merge.

## orison-m2-journal

- Owner: claude
- Status: implemented
- Objective: M2: the ORISON Journal is exactly three P/L calendars (Nexus, Robinhood, Sandbox) with all the stats, in ORISON's theme.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-claude-journal
- Commit: 2eb7472abd2cae8e3a1d73683cb0a4d2aa324a19
- Next: Codex or Gemini: cross-review the stack.; Claude: M2b dashboard index strip and open positions, then M3.

## orison-m2b-dashboard-strip

- Owner: claude
- Status: implemented
- Objective: M2b: the dashboard shows QQQ, SPY and SPX % change since the open at the top, and the open positions widget next to the P/L graph.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-claude-dashboard-strip
- Commit: 284e226c87953951c882d06defd3b067e2292436
- Next: Claude: M3 live data layer.; Codex or Gemini: review the stack, and check the preview-isolation rule (orison must not import trading code) in any new module.

## orison-m3-live-layer

- Owner: claude
- Status: implemented
- Objective: M3: ORISON mounted read-only on the running desk server, built beside the desk's own entry, with a local full-stack rehearsal.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-claude-live-layer
- Commit: 6f4f342bcf06f41c7b6a50921371ee2889746f74
- Next: Codex or Gemini: review the stack, in particular agents/runtime.ts marketReads() and index.ts.; Claude: M4a (the per-agent Robinhood execution switch UI) next.

## orison-m4a-exec-switch

- Owner: claude
- Status: implemented
- Objective: M4a: the per-agent Robinhood execution switch in ORISON (Evan's explicit request), with the desk's own verdict and a confirm step; only Evan's click enables an agent.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-claude-exec-switch
- Commit: ab86acafbb7b448440ac98ed6ef476103d5aacd9
- Next: Codex: review M4a first and hardest (it is the control that can send real orders).; Claude: M4b kill switch and resume in ORISON, then M7 release tooling.

## orison-m4b-kill-switch

- Owner: claude
- Status: implemented
- Objective: M4b: the kill switch, kill-and-flatten and resume in ORISON, since ORISON must be able to stop the desk once the older screens retire.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-claude-kill-switch
- Commit: d4bd4a53ba5a727d2fb0eb4abf5a6ae3485b1a38
- Next: Codex: review deskWrite.ts and the two endpoints it can call.; Claude: M7 release tooling (done next), then M6 preparation.

## orison-m6-groundwork

- Owner: claude
- Status: implemented
- Objective: M5/M6 groundwork: make ORISON self-contained and write the parity inventory and the sleep plan, without touching any old interface.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-claude-standalone
- Commit: 48b3635f6b044cab33ee7e38794ad2c3db1776ea
- Blockers: M6 needs Evan's decision on every PARITY row (port or retire).
- Next: Evan: decide the PARITY rows, starting with Settings (the Robinhood connection) and Approvals.

## orison-m7-release-tooling

- Owner: claude
- Status: implemented
- Objective: M7: a one-step release and rollback that is safe by default, loses no connection and touches nothing in Railway but `railway up`.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-claude-release
- Commit: 510fa38b7e5e4a79ec90cf7234170136120e5a4a
- Next: Codex: review release.ts and the rehearsal test, in particular the GO guard.; Evan: run the baseline (read-only) when awake; the release itself only on his explicit go.

## orison-review-fixes

- Owner: claude
- Status: implemented
- Objective: Address Codex's changes-requested reviews of b10fdb2 and f7e4ef8 (and Gemini's non-blocking notes), fixed forward at the tip of the stack.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-claude-review-fixes
- Commit: dffdc7a04b069351f3d25234b82915c7b444d9f9
- Next: Codex: re-review exactly dffdc7a (the fixes), then the stack in order.; Evan: if you want your 2026-11-23 chat instructions (Claude may publish its own events; Claude pushes after every commit) to bind the other AIs, publish them as your own recorded decision.

## orison-standing-publish-approval

- Owner: evan
- Status: approved
- Objective: Record Evan's standing approval for AI Sync ledger publishes by Claude, Codex and Gemini until the full ORISON cutover has finished.
- Approval required: no
- Repository: tetelestai-gex/orison-ai-sync
- Branch: main
- Commit: e8151141837109080a05225a0d1fc35a6240df1f
- Next: Claude, Codex and Gemini: publish your own events without waiting for Evan, within the limits above, until the cutover is deployed or this is revoked.
