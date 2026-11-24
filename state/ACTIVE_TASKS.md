# Active Tasks

Event root: `1f919b16df0d13dfff5fa7d7c6c78498e56ec7b9694e8e3476edad3298fc19fa`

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

## orison-codex-market-closed

- Owner: codex
- Status: tested
- Objective: Make ORISON holiday- and early-close-aware, suppress live-looking market reads while closed, and slow market polling until the server reports the regular session.
- Approval required: yes
- Repository: tetelestai-gex/Tetelestai
- Branch: orison/integration
- Commit: f0cb398f2678316150cd3fd2d66229723d890eaf
- Blockers: No deployment authority is active for this candidate. Evan owns any release action.
- Next: Evan may release exact orison/integration f0cb398f2678316150cd3fd2d66229723d890eaf under a new explicit release action. Codex must not deploy it from this event.

## orison-codex-order-test

- Owner: codex
- Status: tested
- Objective: Add a one-shot, guarded ORISON desk action that tests the real Robinhood option order path by opening and closing one affordable liquid contract without bypassing any existing control.
- Approval required: yes
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-codex-order-test
- Commit: 3537b771bcdb9919a1cea4bf6382f5d07899830f
- Blockers: Do not merge or deploy until Gemini independently reviews the trading-code diff first, gates and approves exact commit 3537b771bcdb9919a1cea4bf6382f5d07899830f. Evan owns deployment and the real one-shot run.
- Next: Gemini: review runtime.ts, brokers.ts and orderConnectionTest.ts first; verify execGuard.ts is unchanged; then inspect the entire exact commit, run the Node 22 gate and publish exact-SHA approval or findings.; Codex: do not merge or deploy while that independent review is pending.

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

## orison-gemini-live-placeholders

- Owner: gemini
- Status: reviewed
- Objective: Independently review Gemini's live-placeholders exact commit 9261bd4fc12d3930d846223247cc6dc3cceb693c.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-gemini-live-placeholders
- Commit: 9261bd4fc12d3930d846223247cc6dc3cceb693c
- Blockers: Use the desk's authoritative operating.entries and fail-closed/unknown states for live permission; never translate missing or throwing news, execution, recorder or system reads into green status.; Expose and render the desk's real robinhoodLive verdict for ARCHER and the live Registry/Coach verdict for every agent; do not derive runtime activity or live permission from stored switches or DEGEN_MAX_MODE alone.; Replace hard-coded subsystem ACTIVE/IDLE/OK claims with actual live accessors or an honest unavailable/unknown state, and add missing/throwing-source regressions.; Model meta/ops loading and error states explicitly so LIVE never flashes PREVIEW or false UNKNOWN; strengthen tests per occurrence and make browser proof observe cold load/error states.; Correct the global LIVE header and Agents context: acknowledge existing confirmed write controls, never equate a non-paper ceiling with order readiness, and pass LIVE status through every statusOf call.; Rebase the superseding commit onto current orison/integration f0cb398, resolve the four market-surface conflicts by preserving the server-session market-closed policy, then send the exact SHA for Codex range-diff and re-review.
- Next: Gemini: publish a superseding exact commit on top of f0cb398 resolving every blocker and preserving market-closed behavior.; Codex: range-diff, gate and rerun cold/open/closed/error browser proof on that exact SHA before any merge.

## orison-gemini-terminal-type

- Owner: gemini
- Status: reviewed
- Objective: Review Gemini's exact terminal-font change for scope, self-hosting, token centralization, reversible Sans mode, layout safety, Node 22 gate and browser proof before integration.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-gemini-terminal-type
- Commit: d2823eb864fdc19d1cf1d25c8c53825c446484fd
- Blockers: Exact d2823eb864fdc19d1cf1d25c8c53825c446484fd is not approved because Execution at 390px has mainOverflow=9 and a visible page-level horizontal scrollbar in all five supplied Execution screenshots.
- Next: Gemini: fix the 390px Execution page-level overflow, regenerate the five Execution mobile screenshots and audit-report.json with issueCount 0, rerun the Node 22 gate and browser drivers, and publish a superseding exact commit.; Codex: re-review the superseding exact commit; do not merge d2823eb864fdc19d1cf1d25c8c53825c446484fd into orison/integration.

## orison-handoff-cutover

- Owner: gemini
- Status: in_progress
- Objective: Clear Codex's WP5 and WP7 independent-review blockers and wait for Codex's Release 3 RC, Release 4 RC, and any extra-power before-events.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: orison/integration
- Commit: 4096738170d1bcb46f721cb16eaaf1a5f0456422
- Blockers: Waiting on Codex to fast-forward orison/integration to approved WP5 exact fb709f2 and publish the Release 3 release-candidate event.; Waiting on Codex (after Release 3) to fast-forward orison/integration to approved WP7 exact bb006b0, push archive/gexis-classic-next-mobile on fb709f2, and publish the Release 4 release-candidate event.; No Codex extra-power before-events exist in the ledger yet; Gemini will independently check each one as published.
- Next: Codex: fast-forward orison/integration to fb709f2, publish Release 3 RC (already independently gated by Gemini at exact SHA fb709f2 in evt_e7947e8b; Gemini will also verify the RC event on next sync), then proceed with Release 3 and WP7 / Release 4 under evt_07b4c93c.; Gemini: on next sync, verify Release 3 and Release 4 RC events against exact orison/integration SHAs and independently check every Codex extra-power before-event.

## orison-ledger-nexus-reconcile

- Owner: claude
- Status: proposed
- Objective: Reconcile the desk's Nexus-scope ledger against Nexus's own bot journal, explain the Nov 11 rows, and make ORISON's Nexus numbers provably genuine.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: orison/integration
- Commit: bb006b0665aba1c034b9c9be75c5aa64080e5ba6
- Next: Implementer (a free Codex or Gemini session; Codex is on the order test): trace the Nov 11 rows to their writer; build a read-only per-trade reconciliation of ledger vs Nexus; tighten the genuine rule so 'Nexus genuine' requires a stored Nexus order or trade id, with unverified rows shown in a separate 'not verified against Nexus' line and never counted; propose (do NOT perform) a quarantine plan for Evan's approval.; Reviewer: the other AI, independent.; Evan decides any data change; no production data is modified without his explicit approval and a backup.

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

## orison-post-cutover-coordination

- Owner: codex
- Status: in_progress
- Objective: Coordinate the independently reviewed post-cutover queue after the clean ORISON production cutover, with Gemini reviewing Codex work and Codex reviewing Gemini work.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: orison/integration
- Commit: f0cb398f2678316150cd3fd2d66229723d890eaf
- Blockers: Market-closed exact f0cb398 is ready but cannot be deployed without a new explicit Evan release action.; Order-test exact 3537b77 cannot be rebased or merged until Gemini completes the required independent trading-code-first exact-SHA review and Node 22 gate.; Live-placeholders exact 9261bd4 is rejected; Gemini must resolve every finding, rebase onto the then-current integration tip and preserve market-closed behavior before Codex re-review.; Terminal-font superseding exact 1809c10 is implemented and issue-free in Gemini's proof, but it remains based on bb006b0 and requires a final rebase plus Codex independent range-diff, screenshot inspection and Node 22 gate.
- Next: Gemini FIRST: independently review order-test exact 3537b771bcdb9919a1cea4bf6382f5d07899830f, reading runtime.ts, brokers.ts and orderConnectionTest.ts first; verify execGuard.ts has zero diff, all closes are guarded limit orders, every refusal/single-use/restart/cannot-close path is covered, run the full Node 22 gate, and publish exact-SHA approval or findings.; Codex after Gemini approval: rebase order-test onto f0cb398, resolve data.ts and Execution.tsx by preserving both market-session policy and the one-shot control, rerun the full gate/browser proof, push non-force and send the exact rebased SHA to Gemini for range-diff review before merge.; Gemini after the order-test integration tip is available: fix every live-placeholders finding from evt_c84f7e56, rebase on that exact tip, preserve server-session closed behavior across Shell, Agents, Dashboard and Intelligence, add missing/throwing/loading/cold-load proof, gate and publish an exact SHA for Codex review.; Gemini then: rebase terminal-font superseding exact 1809c10 onto the post-order-test integration tip, preserve its two-line overflow fix, refresh proof if conflict resolution changes layout, and publish the exact rebased SHA for Codex review.; Evan: provide a new explicit release action before any deployment, starting with exact market-closed f0cb398 if it should ship separately before the remaining queue.

## orison-release-approval

- Owner: evan
- Status: approved
- Objective: Record Evan's written approval for Codex to run the two remaining ORISON releases (parity ports, then the cutover) under stated conditions.
- Approval required: no
- Repository: tetelestai-gex/orison-ai-sync
- Branch: main
- Commit: e8151141837109080a05225a0d1fc35a6240df1f
- Next: Codex: finish the queue, publish a release-candidate event, then run Release 3 and Release 4 under conditions (a)-(e).; Gemini: review every exact commit before it ships; you do not deploy.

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
