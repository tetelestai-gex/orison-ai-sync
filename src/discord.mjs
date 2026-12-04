import { mkdir, open, readFile, rm } from "node:fs/promises";
import { rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { setTimeout as wait } from "node:timers/promises";
import { parseEnv } from "node:util";
import { pathExists, readJson, writeAtomic } from "./atomic.mjs";
import { stableJson } from "./canonical.mjs";
import { freshness, git } from "./git.mjs";
import { loadVerifiedSyncRef } from "./memory.mjs";

// Discord relay: posts every new event on the remote ledger branch to a Discord webhook.
// It reads only verified events (the same check memory-sync uses) and never writes to the ledger.
// Webhook URLs come only from the gitignored .env file and are never printed or stored.

export const FALLBACK_WEBHOOK = "DISCORD_WEBHOOK_AI_SYNC";
const AGENTS = {
  claude: { label: "Claude", key: "DISCORD_WEBHOOK_CLAUDE" },
  codex: { label: "Codex", key: "DISCORD_WEBHOOK_CODEX" },
  gemini: { label: "Gemini", key: "DISCORD_WEBHOOK_GEMINI" },
  chatgpt: { label: "ChatGPT", key: "DISCORD_WEBHOOK_CHATGPT" },
  evan: { label: "Evan", key: "DISCORD_WEBHOOK_EVAN" },
  other: { label: "AI Sync", key: null },
};
const WEBHOOK_URL = /^https:\/\/(?:(?:ptb|canary)\.)?discord(?:app)?\.com\/api(?:\/v\d{1,2})?\/webhooks\/\d{15,25}\/[A-Za-z0-9_-]{20,200}$/;
const COLORS = { handoff: 0x5865f2, task: 0x9b59b6, verification: 0x2ecc71, decision: 0xf1c40f, approval: 0x1abc9c, conflict: 0xe67e22, incident: 0xe74c3c };
const INVALID_FORM_BODY = 50035;
const REQUEST_TIMEOUT_MS = 15_000;
const MAX_TRIES = 5;

export function agentOf(actor) {
  if (actor.provider === "anthropic") return "claude";
  if (actor.provider === "google") return "gemini";
  if (actor.provider === "openai") return /chatgpt/i.test(actor.product) ? "chatgpt" : "codex";
  if (actor.provider === "human") return "evan";
  return "other";
}

/** The agent's own webhook if set, otherwise the shared one. Never returns the URL inside an error. */
export function webhookFor(env, agent) {
  const own = AGENTS[agent].key;
  for (const key of [own, FALLBACK_WEBHOOK]) {
    const value = key ? String(env[key] ?? "").trim() : "";
    if (!value) continue;
    if (!WEBHOOK_URL.test(value)) return { key, error: `${key} is not a Discord webhook URL (expected https://discord.com/api/webhooks/<id>/<token>)` };
    return { key, url: value, own: key !== FALLBACK_WEBHOOK };
  }
  return { key: null, error: `no webhook for ${AGENTS[agent].label}: paste ${FALLBACK_WEBHOOK}${own ? ` or ${own}` : ""} in .env` };
}

/** Event text is untrusted data: drop terminal escapes and control characters, keep line breaks. */
function clean(value) {
  return String(value)
    .replace(/\u001B(?:\[[0-?]*[ -/]*[@-~]|\][^\u0007]*(?:\u0007|\u001B\\))/g, "")
    .replace(/\r\n?/g, "\n")
    .replace(/\t/g, " ")
    .replace(/[\u0000-\u0008\u000B-\u001F\u007F-\u009F]/g, "")
    .trim();
}

function oneLine(value) {
  return clean(value).replace(/\s+/g, " ");
}

function cut(text, max) {
  return text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`;
}

function list(items, max) {
  const lines = items.map((item) => cut(`• ${oneLine(item)}`, 300));
  const kept = [];
  let length = 0;
  for (const line of lines) {
    if (length + line.length + 1 > max - 16) break;
    kept.push(line);
    length += line.length + 1;
  }
  if (kept.length < lines.length) kept.push(`… +${lines.length - kept.length} more`);
  return kept.join("\n");
}

function testCounts(tests) {
  const counts = {};
  for (const test of tests) counts[test.result] = (counts[test.result] ?? 0) + 1;
  return ["pass", "fail", "not_run", "reported"].filter((result) => counts[result]).map((result) => `${counts[result]} ${result.replace("_", " ")}`).join(" · ");
}

/** One Discord message per event: a short line for notifications plus a card. Mentions never ping. */
export function renderMessage({ event, event_path: eventPath }, { repo, commit, own }) {
  const agent = agentOf(event.actor);
  const heading = `${event.event_type[0].toUpperCase()}${event.event_type.slice(1)} · ${event.status} · ${event.task.id}`;
  const fields = [];
  if (event.approval_required) fields.push({ name: "Needs Evan's approval", value: "Yes" });
  if (event.blockers.length) fields.push({ name: "Blockers", value: list(event.blockers, 700) });
  if (event.next_steps.length) fields.push({ name: "Next steps", value: list(event.next_steps, 700) });
  if (event.tests.length) fields.push({ name: "Tests", value: testCounts(event.tests) });
  if (event.repository) {
    const { name, branch, current_commit: head, dirty } = event.repository;
    fields.push({ name: "Repository", value: cut(oneLine(`${name} · ${branch}${head ? ` @ ${head.slice(0, 7)}` : ""}${dirty ? " (uncommitted changes)" : ""}`), 200) });
  }
  const embed = {
    author: { name: cut(oneLine([event.actor.product, event.actor.model].filter(Boolean).join(" · ")), 100) || AGENTS[agent].label },
    title: cut(oneLine(event.task.objective), 256) || event.task.id,
    description: cut(clean(event.summary), 3000) || "(no summary)",
    color: COLORS[event.event_type],
    fields: fields.filter((field) => field.value),
    footer: { text: `AI Sync · ${event.event_id.slice(0, 16)} · ${commit.slice(0, 7)}` },
    timestamp: event.created_at,
  };
  if (repo) embed.url = `https://github.com/${repo}/blob/${commit}/${eventPath}`;
  const message = {
    content: cut(oneLine(`${heading}${event.approval_required ? " · needs your approval" : ""}`), 300),
    embeds: [embed],
    allowed_mentions: { parse: [] },
  };
  if (!own) message.username = AGENTS[agent].label;
  return message;
}

function retryAfterMs(response, body) {
  let seconds = Number(response.headers.get("retry-after"));
  try {
    const parsed = JSON.parse(body);
    if (Number.isFinite(parsed?.retry_after)) seconds = parsed.retry_after;
  } catch {
    // Keep the header value.
  }
  return Math.min(Math.max(Number.isFinite(seconds) ? seconds : 5, 0.5), 60) * 1000;
}

function discordFailure(status, body) {
  try {
    const parsed = JSON.parse(body);
    const detail = parsed?.errors ? ` ${JSON.stringify(parsed.errors).slice(0, 300)}` : "";
    if (parsed?.message) {
      const code = Number.isInteger(parsed.code) ? parsed.code : null;
      return { ok: false, status, code, reason: `Discord answered ${status}: ${String(parsed.message).slice(0, 200)}${code ? ` (code ${code})` : ""}${detail}` };
    }
  } catch {
    // Not JSON.
  }
  return { ok: false, status, code: null, reason: `Discord answered ${status}` };
}

/** Posts one message, waiting out Discord rate limits. The URL never appears in a result. */
export async function postMessage(url, message, { fetchImpl = fetch, sleep = wait } = {}) {
  for (let attempt = 1; attempt <= MAX_TRIES; attempt += 1) {
    let response;
    try {
      response = await fetchImpl(`${url}?wait=true`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(message),
        redirect: "error",
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
    } catch (error) {
      return { ok: false, reason: `request failed (${error?.cause?.code ?? error?.name ?? "error"})` };
    }
    const body = await response.text();
    if (response.status === 429) {
      await sleep(retryAfterMs(response, body));
      continue;
    }
    if (response.ok) {
      if (response.headers.get("x-ratelimit-remaining") === "0") {
        await sleep(Math.min(Number(response.headers.get("x-ratelimit-reset-after")) || 1, 60) * 1000);
      }
      let id = null;
      try {
        id = JSON.parse(body)?.id ?? null;
      } catch {
        // A 204 without wait=true has no body; keep null.
      }
      return { ok: true, id };
    }
    return discordFailure(response.status, body);
  }
  return { ok: false, reason: `still rate limited after ${MAX_TRIES} tries` };
}

export function relayPaths(repoRoot) {
  const dir = join(repoRoot, ".orison-sync", "discord-relay");
  return { state: join(dir, "state.json"), lock: join(dir, "relay.lock") };
}

async function githubRepo(repoRoot, remote) {
  const url = (await git(repoRoot, ["remote", "get-url", remote], { allowFailure: true })).stdout;
  return url.match(/github\.com[/:]([\w.-]+\/[\w.-]+?)(?:\.git)?\/?$/)?.[1] ?? null;
}

function byTime(a, b) {
  return Date.parse(a.event.created_at) - Date.parse(b.event.created_at) || a.event.event_id.localeCompare(b.event.event_id);
}

/**
 * One pass over a verified source. The first pass on a machine records every event already on the
 * branch as seen (nothing is posted); after that each unseen event is posted once, oldest first.
 * An event stays pending while its webhook is missing or failing and is posted on a later pass.
 */
export async function relayPass(source, { remote, branch, envFile, statePath, repo, log, fetchImpl, sleep, dryRun = false, eventId = null }) {
  const commit = source.provenance.commit;
  const records = [...source.records].sort(byTime);
  if (eventId) {
    const record = records.find(({ event }) => event.event_id === eventId);
    if (!record) throw new Error(`Event not found on ${remote}/${branch}: ${eventId}`);
    return { commit, previews: [{ event_id: eventId, message: renderMessage(record, { repo, commit, own: false }) }] };
  }
  let state = (await pathExists(statePath)) ? await readJson(statePath) : null;
  if (state && (state.remote !== remote || state.branch !== branch)) {
    throw new Error(`Relay state is for ${state.remote}/${state.branch}, not ${remote}/${branch}`);
  }
  if (!state) {
    const note = `the ${records.length} events at ${remote}/${branch} ${commit.slice(0, 7)} count as seen; every newer event goes to Discord`;
    if (dryRun) return { commit, pending: 0, problems: [], previews: [], note: `no relay state yet: on the first real run ${note}` };
    state = {
      version: 1,
      remote,
      branch,
      baseline: { commit, events: records.length, at: new Date().toISOString() },
      events: Object.fromEntries(records.map(({ event }) => [event.event_id, { status: "baseline" }])),
    };
    await writeAtomic(statePath, stableJson(state));
    log(`baseline: ${note}`);
    return { commit, pending: 0, problems: [] };
  }

  const env = (await pathExists(envFile)) ? parseEnv(await readFile(envFile, "utf8")) : {};
  const failing = new Map();
  const problems = new Set();
  const previews = [];
  let pending = 0;
  for (const record of records) {
    const { event } = record;
    if (state.events[event.event_id]) continue;
    const agent = agentOf(event.actor);
    const target = webhookFor(env, agent);
    if (dryRun) {
      previews.push({ event_id: event.event_id, webhook: target.key, problem: target.error ?? null, message: renderMessage(record, { repo, commit, own: Boolean(target.own) }) });
      continue;
    }
    const problem = target.error ?? failing.get(target.key);
    if (problem) {
      problems.add(problem);
      pending += 1;
      continue;
    }
    const result = await postMessage(target.url, renderMessage(record, { repo, commit, own: target.own }), { fetchImpl, sleep });
    const at = new Date().toISOString();
    if (result.ok) {
      state.events[event.event_id] = { status: "posted", webhook: target.key, message_id: result.id, at };
      log(`posted ${event.event_id.slice(0, 16)} (${AGENTS[agent].label} ${event.event_type}, ${event.task.id}) via ${target.key}`);
    } else if (result.status === 413 || result.code === INVALID_FORM_BODY) {
      // Discord refuses this event's payload; retrying cannot help, so record it and move on.
      // Any other refusal (a deleted webhook, a forum channel) is the webhook's problem: the event waits.
      state.events[event.event_id] = { status: "rejected", webhook: target.key, reason: result.reason, at };
      log(`skipped ${event.event_id.slice(0, 16)}: ${result.reason}`);
    } else {
      failing.set(target.key, `${target.key}: ${result.reason}`);
      problems.add(failing.get(target.key));
      pending += 1;
      continue;
    }
    await writeAtomic(statePath, stableJson(state));
  }
  return { commit, pending, problems: [...problems], previews };
}

function running(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    return error.code === "EPERM";
  }
}

/** One relay per checkout: a second one would post every event twice. */
export async function acquireRelayLock(lockPath) {
  await mkdir(dirname(lockPath), { recursive: true });
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const handle = await open(lockPath, "wx", 0o600);
      await handle.writeFile(`${process.pid}\n`);
      await handle.close();
      const releaseSync = () => rmSync(lockPath, { force: true });
      process.once("exit", releaseSync);
      return () => {
        process.removeListener("exit", releaseSync);
        releaseSync();
      };
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
      const pid = Number.parseInt(await readFile(lockPath, "utf8").catch(() => ""), 10);
      if (pid > 0 && running(pid)) throw new Error(`Another Discord relay is already running here (pid ${pid}); run only one`);
      await rm(lockPath, { force: true });
    }
  }
  throw new Error("Could not take the Discord relay lock");
}

export async function runDiscordRelay(repoRoot, {
  remote = "origin",
  branch = "main",
  envFile = join(repoRoot, ".env"),
  once = false,
  dryRun = false,
  eventId = null,
  intervalMs = 60_000,
  log = () => {},
  fetchImpl = fetch,
  sleep = wait,
  loadRef = loadVerifiedSyncRef,
  remoteHead = async (root, options) => (await freshness(root, options)).remote_head,
} = {}) {
  const paths = relayPaths(repoRoot);
  const context = { remote, branch, envFile, statePath: paths.state, repo: await githubRepo(repoRoot, remote), log, fetchImpl, sleep };
  if (dryRun || eventId) return relayPass(await loadRef(repoRoot, { remote, branch }), { ...context, dryRun: true, eventId });

  const release = await acquireRelayLock(paths.lock);
  let source = null;
  let relayed = null;
  let pending = 0;
  let lastNotice = "";
  const notice = (text) => {
    if (text && text !== lastNotice) log(text);
    lastNotice = text;
  };
  try {
    for (;;) {
      try {
        const head = await remoteHead(repoRoot, { remote, branch });
        if (!head) throw new Error(`cannot reach ${remote}/${branch}; will retry`);
        if (!source || source.provenance.commit !== head) source = await loadRef(repoRoot, { remote, branch });
        if (source.provenance.commit !== relayed || pending > 0) {
          const result = await relayPass(source, context);
          relayed = source.provenance.commit;
          pending = result.pending;
          notice(result.problems.length ? `waiting (${pending} pending): ${result.problems.join("; ")}` : "");
        }
      } catch (error) {
        notice(`error: ${error.message}`);
      }
      if (once) break;
      await sleep(intervalMs);
    }
  } finally {
    release();
  }
  return { pending };
}
