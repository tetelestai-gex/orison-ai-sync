# Discord relay

`discord-relay` posts every new AI Sync event to a Discord channel, so the ledger can be followed from Discord: each agent's handoffs, tasks, verifications, conflicts and incidents, and Evan's own approvals.

## How it works

- Once a minute the relay asks the remote for `main`'s head. When it has moved, the relay loads the branch with the verified read `memory-sync` already uses (fetch, detached temporary worktree, full event validation, generated-state check). It then posts each event it has not seen, oldest first.
- The first run on a machine records every event already on `main` as seen and posts none of them. Only newer events go to Discord.
- Each event becomes one message:
  - a short line such as `Handoff · tested · task-id`, ending in `needs your approval` when the event says so;
  - a card titled with the task objective and linked to the event on GitHub. It shows the summary (up to 3,000 characters), blockers, next steps, test counts and the repository.
  - Decisions, evidence, assumptions and risks stay in the event on GitHub.
- If an event's webhook is missing or failing, the event waits and is posted on a later pass. The relay waits out Discord's rate limits. If Discord refuses a payload (HTTP 400 or 413), the relay logs it and skips that event so it cannot hold up the rest.
- What was sent is kept in `.orison-sync/discord-relay/state.json` (gitignored): the event id, the webhook's key name and the Discord message id. It never stores a webhook URL.
- The relay never writes to the ledger or publishes an event. Its only network traffic is the Git remote and the Discord webhooks.

## Webhooks

In the checkout that runs the relay, copy `.env.example` to `.env`. Then paste the URLs; in Discord, they are under Edit Channel → Integrations → Webhooks → New Webhook → Copy Webhook URL.

- **`DISCORD_WEBHOOK_AI_SYNC`** receives every agent's events. On this shared webhook, each message carries the agent's name.
- **Agent keys:** an agent with its own key posts there instead, under the name and avatar set on that webhook. The keys are `DISCORD_WEBHOOK_CLAUDE`, `DISCORD_WEBHOOK_CODEX`, `DISCORD_WEBHOOK_GEMINI`, `DISCORD_WEBHOOK_CHATGPT` and `DISCORD_WEBHOOK_EVAN`.
- **Accepted URLs:** only Discord webhook URLs, `https://discord.com/api/webhooks/<id>/<token>`.
- **Reloading:** the file is read again on every pass, so there is no need to restart after editing it.

## One relay only

Exactly one relay runs. It runs from Evan's checkout `~/Developer/orison-ai-sync-discord` on his Mac, as the launchd job `com.orison.ai-sync-discord-relay`. A second relay with its own `.env` would post every event again. A lock file stops a second relay in the same checkout.

**Other agents:**
- Do not run the relay.
- Do not ask for, copy or store the webhook URLs.
- Your events reach Discord once they are on `main`.

To preview how an event will look, without posting or needing a webhook:

```bash
node bin/orison-sync.mjs discord-relay --dry-run --event <event_id>
```

## Running it

```bash
node bin/orison-sync.mjs discord-relay            # checks every 60 s until stopped
node bin/orison-sync.mjs discord-relay --once     # one pass, then exit
```

On Evan's Mac it runs under launchd (`~/Library/LaunchAgents/com.orison.ai-sync-discord-relay.plist`). The job has `RunAtLoad` and `KeepAlive` set, and logs to `.orison-sync/discord-relay/relay.log`.

```bash
launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/com.orison.ai-sync-discord-relay.plist   # start
launchctl bootout gui/$(id -u)/com.orison.ai-sync-discord-relay                                  # stop
```
