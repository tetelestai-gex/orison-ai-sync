import test from "node:test";
import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { finalizeEvent } from "../src/canonical.mjs";
import { acquireRelayLock, agentOf, postMessage, relayPaths, renderMessage, runDiscordRelay, webhookFor } from "../src/discord.mjs";
import { eventRelativePath, loadEvents } from "../src/events.mjs";
import { assertValidEvent } from "../src/validate.mjs";
import { validDraft } from "./helpers.mjs";

const HOOK = "https://discord.com/api/webhooks/123456789012345678/abcdefghijklmnopqrstuvwxyzABCDEFGHIJ0123456789_-abcdefghijklmnopqrs";
const CLAUDE_HOOK = "https://discord.com/api/webhooks/223456789012345678/zyxwvutsrqponmlkjihgfedcbaZYXWVUTSRQ0123456789_-zyxwvutsrqponmlkj";
const COMMIT = "0123456789abcdef0123456789abcdef01234567";
const CLAUDE = { provider: "anthropic", product: "Claude Code", environment: "cli", model: "claude-opus-5-5", client_version: null };

function recordFor(event) {
  return { event, event_path: eventRelativePath(event).split("\\").join("/") };
}

function limitProblems(message) {
  const embed = message.embeds[0];
  const problems = [];
  const check = (name, value, max) => {
    if (typeof value !== "string" || value.length < 1 || value.length > max) problems.push(`${name}: ${value?.length}`);
  };
  check("content", message.content, 2000);
  check("title", embed.title, 256);
  check("description", embed.description, 4096);
  check("author", embed.author.name, 256);
  check("footer", embed.footer.text, 2048);
  if (embed.fields.length > 25) problems.push("more than 25 fields");
  for (const field of embed.fields) {
    check(`${field.name} name`, field.name, 256);
    check(field.name, field.value, 1024);
  }
  const total = [embed.title, embed.description, embed.author.name, embed.footer.text, ...embed.fields.flatMap((field) => [field.name, field.value])].join("").length;
  if (total > 6000) problems.push(`embed total: ${total}`);
  if (message.username !== undefined) check("username", message.username, 80);
  return problems;
}

test("webhook choice: the agent's own webhook first, then the shared one; a bad value is named, never echoed", () => {
  assert.deepEqual(webhookFor({ DISCORD_WEBHOOK_AI_SYNC: HOOK }, "codex"), { key: "DISCORD_WEBHOOK_AI_SYNC", url: HOOK, own: false });
  assert.deepEqual(webhookFor({ DISCORD_WEBHOOK_AI_SYNC: HOOK, DISCORD_WEBHOOK_CLAUDE: CLAUDE_HOOK }, "claude"), { key: "DISCORD_WEBHOOK_CLAUDE", url: CLAUDE_HOOK, own: true });
  assert.equal(webhookFor({ DISCORD_WEBHOOK_AI_SYNC: `  ${HOOK}  ` }, "evan").url, HOOK);
  assert.match(webhookFor({}, "claude").error, /paste DISCORD_WEBHOOK_AI_SYNC or DISCORD_WEBHOOK_CLAUDE in \.env/);
  assert.match(webhookFor({}, "other").error, /paste DISCORD_WEBHOOK_AI_SYNC in \.env/);
  const tail = "123456789012345678/abcdefghijklmnopqrstuvwxyz";
  for (const bad of [
    `http://discord.com/api/webhooks/${tail}`,
    `${HOOK}?wait=true`,
    `https://discord.com.example.net/api/webhooks/${tail}`,
    `https://user:pass@discord.com/api/webhooks/${tail}`,
    "https://hooks.slack.com/services/T0000000/B0000000/XXXXXXXXXXXXXXXXXXXXXXXX",
  ]) {
    const result = webhookFor({ DISCORD_WEBHOOK_AI_SYNC: bad }, "gemini");
    assert.equal(result.url, undefined, bad);
    assert.ok(!result.error.includes(bad), bad);
  }
});

test("agents are named from the actor recorded in each event", () => {
  assert.equal(agentOf({ provider: "anthropic", product: "Claude Code" }), "claude");
  assert.equal(agentOf({ provider: "openai", product: "Codex" }), "codex");
  assert.equal(agentOf({ provider: "openai", product: "ChatGPT desktop" }), "chatgpt");
  for (const product of ["Antigravity", "Antigravity IDE", "Antigravity CLI", "Gemini"]) assert.equal(agentOf({ provider: "google", product }), "gemini");
  assert.equal(agentOf({ provider: "human", product: "Evan" }), "evan");
  assert.equal(agentOf({ provider: "automation", product: "ci" }), "other");
});

test("the largest event the schema allows fits Discord's limits, and its text cannot ping anyone", async () => {
  const event = finalizeEvent(
    await validDraft({
      summary: `@everyone ${"A".repeat(7990)}`,
      task: { objective: "O".repeat(2000) },
      blockers: Array.from({ length: 100 }, () => "B".repeat(3000)),
      next_steps: Array.from({ length: 100 }, () => "N".repeat(3000)),
      approval_required: true,
      tests: [
        { command: "npm test", cwd: ".", result: "pass", exit_code: 0, output_digest: null, observed_by_cli: true },
        { command: "npm run lint", cwd: ".", result: "fail", exit_code: 1, output_digest: null, observed_by_cli: true },
      ],
    }),
  );
  assertValidEvent(event);
  const shared = renderMessage(recordFor(event), { repo: "tetelestai-gex/orison-ai-sync", commit: COMMIT, own: false });
  assert.deepEqual(limitProblems(shared), []);
  assert.deepEqual(shared.allowed_mentions, { parse: [] });
  assert.equal(shared.username, "Codex");
  assert.equal(shared.content, "Handoff · implemented · orison-sync-synthetic · needs your approval");
  assert.equal(shared.embeds[0].url, `https://github.com/tetelestai-gex/orison-ai-sync/blob/${COMMIT}/${eventRelativePath(event)}`);
  assert.equal(shared.embeds[0].fields.find((field) => field.name === "Tests").value, "1 pass · 1 fail");
  assert.match(shared.embeds[0].fields.find((field) => field.name === "Next steps").value, /… \+\d+ more$/);
  const own = renderMessage(recordFor(event), { repo: null, commit: COMMIT, own: true });
  assert.equal(own.username, undefined, "an agent's own webhook keeps the name and avatar set in Discord");
  assert.equal(own.embeds[0].url, undefined);
});

test("every event in this repository renders within Discord's limits", async () => {
  const records = await loadEvents(fileURLToPath(new URL("..", import.meta.url)));
  assert.ok(records.length > 0);
  for (const { event, file } of records) {
    assert.deepEqual(limitProblems(renderMessage(recordFor(event), { repo: "tetelestai-gex/orison-ai-sync", commit: COMMIT, own: false })), [], file);
  }
});

test("posting waits out Discord rate limits and never puts the webhook URL in a result", async () => {
  const calls = [];
  const sleeps = [];
  const responses = [
    new Response(JSON.stringify({ message: "You are being rate limited.", retry_after: 1.5, global: false }), { status: 429, headers: { "retry-after": "2" } }),
    new Response(JSON.stringify({ id: "1300000000000000001" }), { status: 200, headers: { "x-ratelimit-remaining": "0", "x-ratelimit-reset-after": "0.75" } }),
  ];
  const fetchImpl = async (url, init) => {
    calls.push({ url, init });
    return responses.shift();
  };
  assert.deepEqual(await postMessage(HOOK, { content: "hi" }, { fetchImpl, sleep: async (ms) => sleeps.push(ms) }), { ok: true, id: "1300000000000000001" });
  assert.deepEqual(sleeps, [1500, 750]);
  assert.equal(calls[0].url, `${HOOK}?wait=true`);
  assert.equal(calls[0].init.redirect, "error");

  const gone = await postMessage(HOOK, {}, { fetchImpl: async () => new Response(JSON.stringify({ message: "Unknown Webhook", code: 10015 }), { status: 404 }) });
  assert.deepEqual(gone, { ok: false, status: 404, code: 10015, reason: "Discord answered 404: Unknown Webhook (code 10015)" });
  const offline = await postMessage(HOOK, {}, {
    fetchImpl: async () => {
      throw new TypeError("fetch failed", { cause: { code: "ENOTFOUND" } });
    },
  });
  assert.deepEqual(offline, { ok: false, reason: "request failed (ENOTFOUND)" });
});

test("relay: the first run posts nothing; then each new event is posted once, oldest first, and waits while its webhook is missing or failing", async () => {
  const root = await mkdtemp(join(tmpdir(), "orison-discord-"));
  try {
    const envFile = join(root, ".env");
    const old = finalizeEvent(await validDraft({ created_at: "2026-11-23T02:00:00.000Z", summary: "Old event." }));
    const first = finalizeEvent(await validDraft({ created_at: "2026-11-23T03:00:00.000Z", summary: "First new event." }));
    const second = finalizeEvent(await validDraft({ created_at: "2026-11-23T04:00:00.000Z", summary: "Second new event.", actor: CLAUDE }));
    let records = [recordFor(old)];
    let head = "a".repeat(40);
    const posts = [];
    const logs = [];
    let answer = () => new Response(JSON.stringify({ id: `m${posts.length}` }), { status: 200 });
    const options = {
      envFile,
      once: true,
      log: (line) => logs.push(line),
      sleep: async () => {},
      remoteHead: async () => head,
      loadRef: async () => ({ provenance: { commit: head }, records }),
      fetchImpl: async (url, init) => {
        posts.push({ url, body: JSON.parse(init.body) });
        return answer();
      },
    };

    const preview = await runDiscordRelay(root, { ...options, dryRun: true });
    assert.match(preview.note, /no relay state yet/);

    await runDiscordRelay(root, options);
    assert.equal(posts.length, 0);
    assert.deepEqual(JSON.parse(await readFile(relayPaths(root).state, "utf8")).events, { [old.event_id]: { status: "baseline" } });

    records = [recordFor(old), recordFor(second), recordFor(first)];
    head = "b".repeat(40);
    assert.deepEqual(await runDiscordRelay(root, options), { pending: 2 });
    assert.equal(posts.length, 0);
    assert.match(logs.at(-1), /no webhook for Codex: paste DISCORD_WEBHOOK_AI_SYNC or DISCORD_WEBHOOK_CODEX in \.env/);

    await writeFile(envFile, `# comment\nDISCORD_WEBHOOK_AI_SYNC=${HOOK}\n`);
    answer = () => new Response(JSON.stringify({ message: "Unknown Webhook", code: 10015 }), { status: 404 });
    assert.deepEqual(await runDiscordRelay(root, options), { pending: 2 });
    assert.equal(posts.length, 1, "after a failure the same webhook is not tried again in that pass");
    assert.match(logs.at(-1), /DISCORD_WEBHOOK_AI_SYNC: Discord answered 404: Unknown Webhook/);

    answer = () => new Response(JSON.stringify({ message: "Webhooks posted to forum channels must have a thread_name or thread_id", code: 220001 }), { status: 400 });
    assert.deepEqual(await runDiscordRelay(root, options), { pending: 2 }, "a refusal that is about the webhook keeps events waiting");

    await writeFile(envFile, `DISCORD_WEBHOOK_AI_SYNC=${HOOK}\nDISCORD_WEBHOOK_CLAUDE="${CLAUDE_HOOK}"\n`);
    posts.length = 0;
    answer = () => new Response(JSON.stringify({ id: `m${posts.length}` }), { status: 200 });
    assert.deepEqual(await runDiscordRelay(root, options), { pending: 0 });
    assert.deepEqual(
      posts.map((post) => [post.url, post.body.username, post.body.embeds[0].description]),
      [
        [`${HOOK}?wait=true`, "Codex", "First new event."],
        [`${CLAUDE_HOOK}?wait=true`, undefined, "Second new event."],
      ],
    );

    posts.length = 0;
    await runDiscordRelay(root, options);
    assert.equal(posts.length, 0, "nothing is posted twice");

    const third = finalizeEvent(await validDraft({ created_at: "2026-11-23T05:00:00.000Z", summary: "Discord refuses this one." }));
    const fourth = finalizeEvent(await validDraft({ created_at: "2026-11-23T06:00:00.000Z", summary: "Fourth new event." }));
    records = [...records, recordFor(third), recordFor(fourth)];
    head = "c".repeat(40);
    answer = () =>
      posts.at(-1).body.embeds[0].description === "Discord refuses this one."
        ? new Response(JSON.stringify({ message: "Invalid Form Body", code: 50035, errors: { embeds: { _errors: [] } } }), { status: 400 })
        : new Response(JSON.stringify({ id: "m4" }), { status: 200 });
    assert.deepEqual(await runDiscordRelay(root, options), { pending: 0 }, "an event Discord refuses is skipped so it cannot block later ones");
    assert.equal(posts.length, 2);
    const state = JSON.parse(await readFile(relayPaths(root).state, "utf8"));
    assert.deepEqual(state.events[first.event_id], { status: "posted", webhook: "DISCORD_WEBHOOK_AI_SYNC", message_id: "m1", at: state.events[first.event_id].at });
    assert.equal(state.events[second.event_id].webhook, "DISCORD_WEBHOOK_CLAUDE");
    assert.equal(state.events[third.event_id].status, "rejected");
    assert.match(state.events[third.event_id].reason, /Invalid Form Body \(code 50035\)/);
    assert.equal(state.events[fourth.event_id].message_id, "m4");
    const secrets = [HOOK, CLAUDE_HOOK].map((url) => url.split("/").at(-1));
    for (const text of [JSON.stringify(state), ...logs]) for (const secret of secrets) assert.ok(!text.includes(secret));
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("only one relay runs per checkout; a lock left by a stopped relay is taken over", async () => {
  const root = await mkdtemp(join(tmpdir(), "orison-discord-lock-"));
  try {
    const { lock } = relayPaths(root);
    const release = await acquireRelayLock(lock);
    await assert.rejects(acquireRelayLock(lock), /already running here \(pid \d+\); run only one/);
    release();
    (await acquireRelayLock(lock))();
    await mkdir(dirname(lock), { recursive: true });
    await writeFile(lock, "99999999\n");
    (await acquireRelayLock(lock))();
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
