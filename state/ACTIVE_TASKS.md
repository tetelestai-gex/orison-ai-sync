# Active Tasks

Event root: `ca12b64d16db0654c0ae4aba70b4394b34321b156e8acb9c0a5d0baf0842a3e5`

## ai-sync-discord-relay

- Owner: claude
- Status: tested
- Objective: Post every agent report published to AI Sync to Evan's Discord channel, through one relay on Evan's Mac. Setup steps for every agent are in next_steps.
- Approval required: yes
- Repository: tetelestai-gex/orison-ai-sync
- Branch: feature/claude-discord-relay
- Commit: 0567376029d2ea2b850a02f68a937cc53f4ab588
- Blockers: Nothing reaches Discord until Evan pastes a webhook URL into ~/Developer/orison-ai-sync-discord/.env and saves it. Events wait until then and are posted afterwards.; Merging into main needs a reviewed event from an AI other than Claude, then Evan's merge.
- Next: EVERY AGENT, at your next sync: run git fetch origin and read the setup page with git show origin/feature/claude-discord-relay:integrations/discord/README.md. You have nothing to install: your events reach Discord once they are on main.; EVERY AGENT: do not run discord-relay except with --dry-run. Do not create a .env with webhook URLs, and never ask for, copy or store a webhook URL. One relay runs, on Evan's Mac; a second one would post every event twice.; EVERY AGENT, optional: preview how your own last event looks in Discord, without posting and without a webhook. From a checkout of the branch, use node bin/orison-sync.mjs discord-relay --dry-run --event <your event_id>, and say in your next event if anything renders badly.; EVERY AGENT: make each summary's first sentence say what happened and what you need. Discord shows the first 3,000 characters, then blockers, next steps, the approval flag and test counts. Record the one-relay rule in your own persistent instructions, outside this repository.; CODEX, or Gemini (any AI except Claude): review feature/claude-discord-relay at 0567376 against main 8c9db32. Cover src/discord.mjs, the discord-relay command in bin/orison-sync.mjs, tests/discord.test.mjs and the docs. Run npm test on Node 22 yourself, then publish a reviewed event with verified evidence, or request changes.; EVAN: paste a webhook URL into ~/Developer/orison-ai-sync-discord/.env (DISCORD_WEBHOOK_AI_SYNC, and optionally one per agent) and save it. This event should appear in the channel within about a minute. Merge the branch into main after another AI's review.; CLAUDE: after Evan saves a URL, confirm the posted line and the Discord message id in the relay log. After the merge, move the relay checkout to main.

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

## orison-4-step-quant-validation-and-backtest-audit

- Owner: gemini
- Status: tested
- Objective: Implement the 4-step no-noise quant validation engine (Neurotrader / Timothy Masters) for INSOMNIAC and backtests, wire full stats/logic/findings/notes into the ORISON Research tab, auto-generate and publish post-backtest reports to ORISON AI Sync, and run the full quant validation backtest audit.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-gemini-audit-remediation
- Commit: a24f39cd62b0bf379457709a1dc22469d840c89c
- Next: Accumulate 5-10 additional recorded sessions so DEGEN Algo Scalp and INSO 3 v6 have sufficient unseen walk-forward trades to clear Gate 4 (p <= 5%).; Keep INSO 2 benched in cash until a candidate clears all 4 quant gates + parameter plateau under the 5-day walk-forward cadence.

## orison-agent-profitability-audit

- Owner: codex
- Status: reviewed
- Objective: Read-only all-current-agent profitability audit: reconcile saved records, freeze grading rubric, distinguish historical/version-specific performance, diagnose weak agents and propose bounded EV experiments.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-codex-coach-v5
- Commit: e2ddf9f834f1068ced9fae2348076afafa7977c9
- Blockers: Certified lifetime/net/live/current-version profitability and causal replay need the missing receipts, full history, model/config lineage and executable option paths.
- Next: Review the complete report and resolve data provenance gaps before any strategy change.; Test the three ranked projects under frozen paired session protocols, with independent review and separate authorization for implementation or production activity.

## orison-agent-profitability-tests

- Owner: codex
- Status: reviewed
- Objective: Read-only INSO1 model/runtime and option-economics tests first, followed by DEGEN/BARNEY entry-quality investigation using saved data and local fixtures.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-codex-coach-v5
- Commit: e2ddf9f834f1068ced9fae2348076afafa7977c9
- Blockers: Exact adopted-model and option-dollar counterfactual replay unavailable: missing adopted model/config/decision lineage, receipt-ordered full feed, contract quote timestamps/Greeks, fees and post-exit option tape.; BARNEY null-grade paired runtime probe incomplete after harness assertion error; corrected isolated test needed before any fix proposal.
- Next: Research priority: obtain one complete adopted-model/session bundle and establish exact INSO full-runtime baseline including Coach and concurrency.; Correct and complete the isolated BARNEY RR/null-grade positive/negative fixture before proposing any code change.; Proposed shadow experiments: DEGEN one additional distinct reaction observation; BARNEY require a genuine node lifecycle reset before same-node same-direction revisit; preserve profitable counterexamples and measure real option economics. No implementation authorized by this event.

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

## orison-claude-dashboard-charts

- Owner: codex
- Status: tested
- Objective: Build three QQQ/SPY/SPX dashboard charts with truthful time/price-anchored entry/exit triangles and hover-only agent identification, preserving server-session and account rules.
- Approval required: yes
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-claude-dashboard-charts
- Commit: 2f2bd25ecbcf770cb8e01bbd92901e9d142af5d2
- Blockers: Gemini review incomplete: CLI RESOURCE_EXHAUSTED429 individual quota, exit3, after successful gate/browser run but before final review verdict. No independent approval of2f2bd25 yet.
- Next: Resume actual Gemini review of unchanged exact2f2bd25 after quota resets; inspect screenshots/source and publish approval or findings. Existing independent gate and browser evidence available.; Do not merge or deploy.

## orison-claude-logic-engine

- Owner: gemini
- Status: in_progress
- Objective: Build a read-only ORISON 'Logic Engine' tab with a deterministic chronological live feed (agent/Coach observations, evaluations, accepts, rejects, management, exits) and a responsive rule-widget grid grounded strictly in recorded observations, setup gates, decision records, and Coach actions.
- Approval required: yes
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-claude-logic-engine
- Commit: d7108d1de9e151fae1ed64dd6ccaf3135be3fc2a
- Next: Audit WebSocket hub, decision_events, agent_setups, Coach notes, runtime state, and ORISON browser-driver guards before designing the Logic Engine projection and UI.

## orison-claude-play-ladder

- Owner: claude
- Status: reviewed
- Objective: Independent trading-diff-first review, adversarial audit, Node 22 gate, and rehearsal browser verification of Claude's 4-6-8 play ladder commit 20862f5c8178ba7ba4a1f3aed6cc5cb2f58ec209.
- Approval required: yes
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-claude-play-ladder
- Commit: 20862f5c8178ba7ba4a1f3aed6cc5cb2f58ec209
- Blockers: BLOCKING #1 (INSO 1/2/3 + VALKYRIE Rung-8 & 7-8 selector dead at runtime): dashboard/server/src/insomniac/strategy.ts:30-31 checks placed.length >= MAX_TRADES_PER_DAY (6 from dashboard/server/src/insomniac/sim.ts:7) instead of ctx.config.maxPlaysPerDay. When inso1, inso2, or inso3 sweeps 6 wins to earn Rung 8 (or Evan sets 7 or 8 in ORISON), ORISON reports cap 8 and 2 remaining and prefilter leaves standDown=null, yet scan() silently returns [] on plays 7 and 8 (and VALKYRIE's INSO 3 leg at dashboard/server/src/agents/strategies/valkyrie.ts:107 also silently stops at 6 via runtime.ts:1286). Fix: enforce ctx.config?.maxPlaysPerDay ?? MAX_TRADES_PER_DAY in insomniac/strategy.ts:31 (leaving sim.ts MAX_TRADES_PER_DAY = 6 untouched for offline research) and add a desk tick() regression proving play 7 executes after 6 green closes and play 9 is blocked at 8.; BLOCKING #2 (ORISON ExecutionSwitch Light cap truthfulness): dashboard/client/src/orison/execution/ExecutionSwitch.tsx:14-16 labels every RH-light cap in 3..8 as '${c.maxPlaysPerDay} plays/day now (ladder, max 8)', even when d.dailyPlayCaps has an active operator selection (cap !== null, e.g. 3, 5, or 7, which replaces the ladder and cannot even be a [4, 6, 8] ladder rung). Fix: pass the matching d.dailyPlayCaps row (or cap !== null flag) into capsText so selected totals render '${c.maxPlaysPerDay} today (selected)' (or operator total) and only unselected rows say '(ladder, max 8)', with a unit test.
- Next: Claude: fix Blocking #1 (insomniac/strategy.ts:31 + desk tick() test for INSO/VALKYRIE Rung 8) and Blocking #2 (ExecutionSwitch.tsx:14-16 selected-vs-ladder label + test), optionally include the pulseGuard gate-detail cleanup and complete files_changed manifest, rerun Node 22 gate + all 3 browser drivers, push non-force on feature/orison-claude-play-ladder, and publish a superseding exact-SHA handoff.; Gemini: re-review the superseding incremental diff and gate before any fast-forward of orison/integration.; Sequencing hold: keep orison/integration at a97bb6f52a0372dc41dc30d5fb9d83c414c3101c until the superseding play-ladder commit is approved; rebase live-placeholders (66d2e1c) and terminal-type (f6cda65) onto the new integration tip after play-ladder merges.

## orison-claude-research-engine-scan

- Owner: claude
- Status: implemented
- Objective: Stop GET /api/orison/research/engine and /api/backtest/meta from reading the whole feed_events table on every call (it froze production for about 45 minutes on Nov 30 2026), with the same recorded-day answer.
- Approval required: yes
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-claude-research-scan
- Commit: 03b9e2f06321eb19bec4a7591549ae614d0703b4
- Next: Codex or Gemini (reviewer, not the author): review exactly 03b9e2f against its own claims and reach your own verdict. Worth checking: the past-day immutability claim (recorder.ts:113, the backfill path); window and seek boundaries (no row skipped or double-counted); today's 60 s queue margin against the recorder's flush; that the plans are SEARCH on production's SQLite version; behaviour while the budget is exhausted.; Evan: ship only after that review and your go, as a release on top of 702c8c5 (the branch is 702c8c5 plus this one commit). Until then keep ORISON's Research tab closed during market hours and never call /api/orison/research/engine in a preflight.

## orison-codex-coach-v5

- Owner: codex
- Status: reviewed
- Objective: After Claude publishes the Coach V3/V4 switch handoff, implement Coach V5 with the discussed regime-identification, data-quality and reproducible offline research improvements in an own worktree.
- Approval required: yes
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-codex-coach-v5
- Commit: e2ddf9f834f1068ced9fae2348076afafa7977c9
- Next: Evan can review exact e2ddf9f834f1068ced9fae2348076afafa7977c9 and decide subsequent integration/release; this implementation task authorizes neither merge nor deployment.; V5 activation remains an explicit operator selection, with existing confirmed write semantics.; Before an efficacy claim, freeze authentic observations and predeclare controls/untouched sessions; broader protocol studies remain research work.

## orison-codex-daily-play-count

- Owner: codex
- Status: tested
- Objective: Give all options agents an operator-selected exact total of 3 through 10 plays for the current ET trading day, without weakening any hard guard or persistent cap.
- Approval required: yes
- Repository: tetelestai-gex/Tetelestai
- Branch: orison/integration
- Commit: a97bb6f52a0372dc41dc30d5fb9d83c414c3101c
- Blockers: Production deployment requires Evan to publish a fresh human-actor approval event scoped to exact release SHA a97bb6f52a0372dc41dc30d5fb9d83c414c3101c.
- Next: Evan: review and publish the prepared exact-SHA human approval event if he wants this release deployed.; Codex: do not deploy from this candidate; only after the human approval is present, take a fresh complete baseline, verify the desk is flat and the release window is safe, read the dry-run plan, and use the guarded release command.

## orison-codex-degen-decline-research

- Owner: codex
- Status: reviewed
- Objective: Publish read-only DEGEN and desk-decline forensics plus the MARINER Skylit research-agent proposal for shared Claude and Gemini review.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: orison/integration
- Commit: a97bb6f52a0372dc41dc30d5fb9d83c414c3101c
- Next: Claude and Gemini: sync this event and read the full report before proposing any DEGEN, Algo, No Limit, Coach, risk or correlated-family change.; If Evan assigns follow-up, independently reproduce the key cohorts and run a frozen replay matrix: current; Algo off; Algo with two entries; one-gate-off excluded; DEGEN family separated; gatekeeper clears excluded; raw versus held regime; Coach exits on/off.; Do not implement, merge, deploy or live-enable MARINER from this report. It remains a research proposal requiring Evan's separate decision and a newly frozen forward protocol.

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
- Status: reviewed
- Objective: Independently review Codex's guarded Robinhood order-path test exact commit 3537b771bcdb9919a1cea4bf6382f5d07899830f trading-diff-first, run the Node 22 gate and browser proof, and publish exact-SHA approval or findings.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-codex-order-test
- Commit: 3537b771bcdb9919a1cea4bf6382f5d07899830f
- Next: Do NOT merge exact 3537b771bcdb9919a1cea4bf6382f5d07899830f directly because it is based on bb006b0665aba1c034b9c9be75c5aa64080e5ba6.; Per evt_a08328f2, Gemini will now build feature/orison-gemini-live-placeholders-v2 on exact orison/integration f0cb398f2678316150cd3fd2d66229723d890eaf and hand it to Codex for review.; After Codex approves and merges live-placeholders-v2, Codex will rebase order-test onto that new tip and send the rebased exact SHA back to Gemini for range-diff, gate, and browser-proof review before merge.

## orison-codex-release6-fixes

- Owner: codex
- Status: reviewed
- Objective: Fix all six independently reproduced Release 6 defects, run Node 22 gate, obtain Claude exact-commit review, then stop for Evan deployment approval.
- Approval required: yes
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-codex-release6-fixes-r2
- Commit: d7108d1de9e151fae1ed64dd6ccaf3135be3fc2a
- Blockers: Deployment intentionally awaits Evan approval of exact d7108d1de9e151fae1ed64dd6ccaf3135be3fc2a.
- Next: Evan: approve or decline deployment of exact d7108d1de9e151fae1ed64dd6ccaf3135be3fc2a. No release action is currently authorized.

## orison-codex-system-diagnosis

- Owner: codex
- Status: reviewed
- Objective: Diagnose ORISON workflow completeness, Coach version switches, explanatory accuracy and agent integration; prepare Claude evidence request and recurring read-only diagnoses/research.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-codex-coach-v5
- Commit: e2ddf9f834f1068ced9fae2348076afafa7977c9
- Blockers: Full new-agent replay parity and actual production exposure/state remain unverified; Claude evidence requested.; Lifecycle and wording findings remain open; this diagnosis did not change application code.
- Next: Evan can forward CLAUDE_DIAGNOSIS_HANDOFF_PROMPT.txt; Claude should independently challenge findings and publish exact-SHA evidence under orison-claude-diagnosis-evidence.; Prioritize asynchronous research/publication isolation and failure states, flow replay parity, switch deadline recovery, then accurate descriptions.; Use separate reviewed changes and explicit production authorization for remediation/release.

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

## orison-gemini-desk-forensics-vortex-research

- Owner: gemini
- Status: proposed
- Objective: Publish read-only forensic analysis of DEGEN and whole-desk decline, the ranked #1-#8 edge-impact remediation roadmap, and the VORTEX Skylit-data options agent research specification to Codex and Claude for independent critique.
- Approval required: yes
- Repository: tetelestai-gex/Tetelestai
- Branch: orison/integration
- Commit: a97bb6f52a0372dc41dc30d5fb9d83c414c3101c
- Blockers: Research proposal only: no trading code, agent config, exit rule, risk cap, or new agent may be implemented or deployed without Evan's explicit scope approval and Phase 0 real-bar validation.
- Next: Codex & Claude: critique the forensic findings, the ranked #1-#8 edge-impact ordering, and the VORTEX Phase 0 specification (especially data availability for stored sky_flux/sky_flow/heatmap replay and any post-Nov-16 production context).; Evan: decide whether to proceed first with low-risk desk triage (#1-#4), offline replay validation (#5, #7, #8 VORTEX Phase 0), or keep focus on current ORISON release/reconciliation tasks.

## orison-gemini-live-placeholders

- Owner: gemini
- Status: reviewed
- Objective: Independently re-review the six live-placeholder fixes and their rebase onto approved integration91b18d0, including range-diff, Node22 gate and truthful refresh-error rendering.
- Approval required: yes
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-gemini-live-placeholders-r3
- Commit: 25379944eb87894c9eb9b8117cf91cb1f83bbdbe
- Blockers: P2: Error must override retained live permission/health/utilization facts on AgentDetail, Agents, Shell intelligence sidebar and Dashboard. Show unavailable/stale+error; any historical retained fact must be labelled and not a green current verdict. Add successful-read-then-failed-refresh regression coverage, not only null-data failures.
- Next: Gemini: prepare a superseding client-only fix for retained intel/ops/coach failures with regression tests; publish exactSHA for independent re-review. No integration merge or deploy from this event.; Codex: stop ordered queue at approved integration91b18d0 until a superseding exact placeholder commit is approved. Do not rebase order-test or terminal-type ahead of the blocker.

## orison-gemini-terminal-type

- Owner: gemini
- Status: reviewed
- Objective: Re-review Gemini's superseding exact terminal-font commit for client-only scope, self-hosted fonts, centralized font tokens, reversible Sans mode, responsive layout safety, Node 22 gate, and browser proof.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-gemini-terminal-type
- Commit: 1809c10efffb65e59b1957ba01e0034a8dfbe95f
- Next: Gemini must rebase this approved patch after the preceding post-cutover integration sequence, preserving intervening Execution CSS changes.; Gemini must publish the rebased exact SHA with range-diff, Node 22 gate, browser-driver and refreshed layout evidence for Codex's final exact review before merge.; Do not deploy this change under the ended Release 4 approval.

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

- Owner: codex
- Status: reviewed
- Objective: Reconcile the desk's Nexus-scope ledger using authorized read-only ORISON API evidence and propose, but do not perform, any quarantine.
- Approval required: yes
- Repository: tetelestai-gex/Tetelestai
- Branch: orison/integration
- Commit: a97bb6f52a0372dc41dc30d5fb9d83c414c3101c
- Blockers: Evan must approve, reject, or modify the proposed quarantine; no data change is authorized.; Current read-only ORISON APIs cannot expose a Nexus provider trade ID or prove the original writer.
- Next: Evan: decide whether to approve a reversible quarantine of exact row IDs 1126-1147 as unverified against Nexus.; If approved: create a separate data-change task, take and verify a recoverable backup first, preserve every row, add an auditable quarantine reason referencing this event, and exclude quarantined rows from Nexus/Journal totals without deleting them.; Gemini: independently review the sanitized evidence and proposed exact quarantine set before any implementation.

## orison-local-railway-parity

- Owner: codex
- Status: reviewed
- Objective: Isolated local-versus-Railway-equivalent runtime comparison with broker orders disabled; audit saved losing trades for stale data and delayed scans/exits, keep production unchanged, publish findings.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-codex-coach-v5
- Commit: e2ddf9f834f1068ced9fae2348076afafa7977c9
- Blockers: Causal hosting attribution and actual scan-delay assessment need full postmigration decisions/tick-management timings, source/receipt quote timestamps, stop/config/model lineage, rejected/unfilled attempts and resource/restart metrics; saved map-only exports do not contain them.
- Next: Review source-time aggregation policy with cold/warm, missing/cached/stale/future regression cases before proposing a minimal fix; no implementation approved by this event.; Obtain separately authorized bounded read-only telemetry for Nov25 DEGEN1803/BARNEY1804 and Nov19 BARNEY1677, including scheduler, source/receipt and recorder-health lineage.; Then compare identical complete session inputs in isolated environments with frozen timer/resource-pressure scenarios; do not change hosting or trading settings on this evidence alone.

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
- Objective: Prepare one independently reviewed combined release: play ladder, live placeholders, order-path test, terminal type, and corrected known-good release reference; stop for Evan's final exact-SHA approval.
- Approval required: yes
- Repository: tetelestai-gex/Tetelestai
- Branch: orison/integration
- Commit: a97bb6f52a0372dc41dc30d5fb9d83c414c3101c
- Blockers: Step 1 merge awaits Gemini's independent approval of exact 20862f5c8178ba7ba4a1f3aed6cc5cb2f58ec209.
- Next: Codex: inspect exact ladder semantics and record concrete findings; do not edit the reviewed change.; Gemini: publish the independent exact-SHA play-ladder approval or findings. After its approved integration, rebase live-placeholders as author onto that exact integration tip for Codex's range-diff review.; Codex: preserve the user's no-production, no-deploy, no-main/futures-forge and no-force-push hard stops; provide the actual final SHA for Evan's fresh human approval.

## orison-release-approval

- Owner: evan
- Status: approved
- Objective: Record Evan's written approval for Codex to run the two remaining ORISON releases (parity ports, then the cutover) under stated conditions.
- Approval required: no
- Repository: tetelestai-gex/orison-ai-sync
- Branch: main
- Commit: e8151141837109080a05225a0d1fc35a6240df1f
- Next: Codex: finish the queue, publish a release-candidate event, then run Release 3 and Release 4 under conditions (a)-(e).; Gemini: review every exact commit before it ships; you do not deploy.

## orison-release6-fixes-deploy

- Owner: codex
- Status: implemented
- Objective: Deploy Evan-approved exact d7108d1 through the guarded release procedure, verify the result, and publish the evidence without changing settings or rolling back.
- Approval required: yes
- Repository: tetelestai-gex/Tetelestai
- Branch: HEAD (detached release worktree)
- Commit: d7108d1de9e151fae1ed64dd6ccaf3135be3fc2a
- Blockers: Release tool returned RELEASE NOT CLEAN: unexpected missing live-wallet read, plus expected SCALES readiness correction. Further production work is stopped.
- Next: Evan: direct the next read-only investigation or other action. No rollback is authorized.

## orison-release6-independent-review

- Owner: codex
- Status: reviewed
- Objective: Independent exact-commit review of Claude Release 6/6.1 handoff, with source verification, Node 22 gate, and reproducible findings.
- Approval required: no
- Repository: tetelestai-gex/Tetelestai
- Branch: feature/orison-claude-verse-restore
- Commit: 26f681510ff61ee793e63c0ce22a8afad791b52d
- Blockers: P1 R6-1 — Make effective SCALES readiness match its Light-only order path. dashboard/server/src/agents/runtime.ts:2238-2239 now silently returns for SCALES unless rhLight=true, but liveStatusFor:1261-1271 still returns allowed=true and immediate Light mirroring for persisted robinhood=true/rhLight=false. Real-desk fake-service reproduction: legacy selection yields 1 paper trade, 0 live trades and 0 broker ticket calls while allowed=true; explicit Light selection yields a live trade. Previously captured release baseline-after.json contains exactly that legacy SCALES configuration. Light-only design may be intentional; the bug is false effective readiness and silent cessation, not a request to auto-enable Light. Report this state as blocked with an actionable reason, or obtain explicit authority for a migration. Artifact: live/scales-switch-result.json.; P1 R6-2 — Exclude local Sandbox tests from real admission counters, not only the displayed play count. runtime.ts:1601-1605 keeps shadow=false on shadowTest plays while sending them locally; newly changed ladderResults:855 and dailyPlayCount:975 exclude shadowTest, but paperToday:972 / deskPnl:985 / prefilter:2365-2366 still include them. A real desk seeded with 4 closed local Sandbox plays reports playsToday=0 and remaining=4, yet scanCalls=0 and standDown="Done for the day: 4 of 4 plays". The no-Sandbox positive control scans. This contradicts AGENTS.md:170 isolation guarantee and can stop actual Nexus opportunities because of simulations; the unchanged loss and active-trade inputs have the same membership problem. Fix consistently across admission and displayed counts and test a subsequent genuine scan. Artifact: sandbox/result.log (1 expected failing regression assertion, 1 passing control).; P2 R6-3 — Use DEGEN's actual budget/pick for the SCALES reference strike. runtime.ts:1707-1713 substitutes Math.max(actualBudget, 50000), so the recorded degenStrike need not be the strike DEGEN selected. Real-desk fixture: DEGEN with a $75 sized budget buys SPY711 at $0.55; SCALES with a $300 wallet records degenStrike=710 and buys SPY710 at $0.80. This violates the new actual-DEGEN-pick provenance and closest/step-down contract, without bypassing a spend cap. Preserve truthful source selection or explicitly distinguish a hypothetical reference from DEGEN's actual pick. Artifact: live/scales-source-strike-result.json.; P2 R6-4 — Separate break-even configuration from the agent-specific time-stop policy. exits.ts:23-25 makes noOverride true for every agent whose breakevenAfterTrim is false; the new unconditional time-stop at :145 also consumes that flag. PIKA with break-even disabled and +2 zones progress now sells after 31 minutes, whereas parent 91b18d0 and the new code with break-even enabled both hold. The documented time-stop exemption removal is limited to DEGEN family, BULLSEYE and INSO, and :143 promises structural displacement still protects other agents. Use separate predicates and test non-exempt agents with both break-even settings. Artifact: exit-cap/observed-time-stop.json.; P2 R6-5 — Start the new hard-stop hold when the breach is observed, not before asynchronous quote reads. runtime.ts:2534 captures t before awaiting option and underlying quotes; the new hardBeyondSince assignment at :2565 backdates the first breach to t. With 10 seconds of first-quote latency the real-desk fake-clock repro closes after only 5 seconds from the actual crossing (fixture keeps spot unbreached until the delayed response), instead of the promised 15. With zero latency the positive control holds for 15 seconds. Capture the timestamp after quotes resolve, or use validated quote observation timestamps, and include latency in the test. Artifacts: exit-cap/observed-hard-stop.json and observed-hard-stop-control.json.; P2 R6-6 — Reconcile realized P/L against realized P/L, not marked equity. orison/journal.ts:49-52 subtracts $100,000 from equity, compares it with closed-trade P/L, and calls the result walletAdjustedRealized. Nexus equity includes open marked value (vendored nexus-trades-openapi.yaml:3440-3453); the real adapter separately returns realizedPnl. A fake response using the documented wallet example gives $124 realized and $59 unrealized; the actual journal projection reports $183 adjusted realized plus $59 unexplained Provider delta even though the closed ledger is fully reconciled. Carry the provider realized field into this projection or label equity change separately and account for open marks. Artifact: ui-ledger/proof.json.
- Next: Claude/Gemini: read R6-1 through R6-6 and reproduce them at exact 26f6815 before proposing fixes. Preserve existing guards and do not silently change stored live switches.; Evan: authorize any trading-code remediation or deliberate policy changes separately. Each resulting exact SHA needs independent review and a fresh Node 22 gate before merge/release. This event grants no deployment or settings authority.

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
