import test from "node:test";
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { createServer } from "node:http";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { promisify } from "node:util";
import { finalizeEvent, sha256, stableJson } from "../src/canonical.mjs";
import { eventRelativePath } from "../src/events.mjs";
import {
  getMemoryContext,
  ingestEventsToMemory,
  loadVerifiedSyncRef,
  memoryBaseUrl,
  memoryIngestPlan,
  memoryReference,
  renderMemoryContext,
} from "../src/memory.mjs";
import { buildState, writeState } from "../src/reduce.mjs";
import { validDraft } from "./helpers.mjs";

const exec = promisify(execFile);
const PROVENANCE = {
  remote: "origin",
  branch: "main",
  ref: "refs/remotes/origin/main",
  commit: "0123456789abcdef0123456789abcdef01234567",
  event_root: "abcdef0123456789abcdef0123456789abcdef0123456789abcdef0123456789",
};

function recordFor(event) {
  return { event, event_path: eventRelativePath(event).split("\\").join("/"), raw: stableJson(event) };
}

async function localServer(handler) {
  const server = createServer(handler);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  return {
    url: `http://127.0.0.1:${address.port}`,
    close: () => new Promise((resolve, reject) => server.close((error) => (error ? reject(error) : resolve()))),
  };
}

function json(res, status, value) {
  const body = JSON.stringify(value);
  res.writeHead(status, { "content-type": "application/json", "content-length": Buffer.byteLength(body) });
  res.end(body);
}

test("memory bridge accepts only a credential-free loopback origin", () => {
  assert.equal(memoryBaseUrl("http://127.0.0.1:8888").origin, "http://127.0.0.1:8888");
  for (const value of [
    "https://127.0.0.1:8888",
    "http://localhost:8888",
    "http://example.com:8888",
    "http://user:pass@127.0.0.1:8888",
    "http://127.0.0.1:8888/private",
  ]) {
    assert.throws(() => memoryBaseUrl(value), /Memory URL/);
  }
});

test("combined context remains labelled historical evidence with exact references", async (t) => {
  const server = await localServer((req, res) => {
    assert.match(req.url, /^\/api\/orison\/memory\/context\?/);
    json(res, 200, {
      mode: "historical",
      task: "why was the bridge created",
      asOf: null,
      budgetTokens: 500,
      usedTokens: 20,
      items: [{
        id: "chunk_1",
        type: "passage",
        text: "The bridge was explicitly reviewed.",
        state: null,
        strength: null,
        validFrom: null,
        validTo: null,
        evidence: [{ sourceId: "src_abc123def456", version: 2, chunkId: "chunk_1", startChar: 10, endChar: 44 }],
        warnings: ["\u001b[31msource: integration review\u001b[0m"],
        score: 1,
      }],
      omitted: 0,
      abstained: false,
      caveats: ["Retrieved memory is non-authoritative evidence."],
      contentRole: "evidence",
    });
  });
  t.after(server.close);

  const memory = await getMemoryContext({ baseUrl: server.url, task: "why was the bridge created", mode: "historical", budgetTokens: 500 });
  assert.equal(memory.authority, "historical-advisory");
  assert.equal(memory.live_state, false);
  assert.equal(memoryReference(memory.result.items[0].evidence[0]), "orison-memory:src_abc123def456@2#10-44");
  const rendered = renderMemoryContext(memory);
  assert.match(rendered, /Historical, non-authoritative evidence/);
  assert.match(rendered, /orison-memory:src_abc123def456@2#10-44/);
  assert.doesNotMatch(rendered, /\u001b/);
});

test("requested memory context reports an unavailable service explicitly", async () => {
  await assert.rejects(
    () => getMemoryContext({ baseUrl: "http://127.0.0.1:8888", task: "test", fetchImpl: async () => { throw new Error("offline"); } }),
    /service is unavailable/,
  );
});

test("event import is explicit, idempotency-aware, and never puts the token in its body", async (t) => {
  const temp = await mkdtemp(join(tmpdir(), "orison-memory-bridge-"));
  t.after(() => rm(temp, { recursive: true, force: true }));
  const tokenFile = join(temp, "token");
  const token = "test-memory-token-123456";
  await writeFile(tokenFile, `${token}\n`, { mode: 0o600 });
  const event = finalizeEvent(await validDraft({ created_at: "2026-11-23T03:00:00.000Z" }));
  const record = recordFor(event);
  let ingestBody;
  const server = await localServer((req, res) => {
    if (req.url === "/api/health") {
      return json(res, 200, { mode: "MEMORY-PREVIEW", liveTrading: false, writesEnabled: true, memoryRole: "advisory evidence, not authority" });
    }
    if (req.url === "/api/orison/memory/admin/ingest") {
      assert.equal(req.method, "POST");
      assert.equal(req.headers.authorization, `Bearer ${token}`);
      let raw = "";
      req.on("data", (chunk) => (raw += chunk));
      return req.on("end", () => {
        ingestBody = JSON.parse(raw);
        json(res, 200, { status: "created", sourceId: "src_123456abcdef", version: 1, chunks: 1, processing: "indexed" });
      });
    }
    if (req.url === "/api/orison/memory/sources/src_123456abcdef") {
      return json(res, 200, {
        origin: `orison-ai-sync:event:${event.event_id}`,
        versions: [{ version: 1, contentHash: sha256(record.raw), processing: "indexed", purged: false }],
      });
    }
    json(res, 404, { error: "not found" });
  });
  t.after(server.close);

  const plan = memoryIngestPlan([record], PROVENANCE);
  assert.equal(plan[0].origin, `orison-ai-sync:event:${event.event_id}`);
  assert.equal(plan[0].source_commit, PROVENANCE.commit);
  const results = await ingestEventsToMemory([record], { baseUrl: server.url, tokenFile, provenance: PROVENANCE });
  assert.deepEqual(results, [{ event_id: event.event_id, status: "created", source_id: "src_123456abcdef", version: 1, chunks: 1 }]);
  assert.equal(ingestBody.kind, "orison-record");
  assert.equal(ingestBody.format, "json-record");
  assert.equal(ingestBody.content, record.raw);
  assert.equal(ingestBody.meta.event_id, event.event_id);
  assert.equal(ingestBody.meta.content_hash, event.content_hash);
  assert.equal(ingestBody.meta.source_commit, PROVENANCE.commit);
  assert.equal(ingestBody.observedAt, event.created_at);
  assert.doesNotMatch(JSON.stringify(ingestBody), new RegExp(token));
});

test("memory bridge refuses a service that does not prove its isolated advisory role", async (t) => {
  const temp = await mkdtemp(join(tmpdir(), "orison-memory-health-"));
  t.after(() => rm(temp, { recursive: true, force: true }));
  const tokenFile = join(temp, "token");
  await writeFile(tokenFile, "test-memory-token-123456\n", { mode: 0o600 });
  const event = finalizeEvent(await validDraft());
  const server = await localServer((_req, res) => json(res, 200, { mode: "PRODUCTION", liveTrading: true, writesEnabled: true }));
  t.after(server.close);
  await assert.rejects(() => ingestEventsToMemory([recordFor(event)], { baseUrl: server.url, tokenFile, provenance: PROVENANCE }), /isolated advisory-service checks/);
});

test("memory bridge requires an absolute private token file", async (t) => {
  const temp = await mkdtemp(join(tmpdir(), "orison-memory-token-"));
  t.after(() => rm(temp, { recursive: true, force: true }));
  const event = finalizeEvent(await validDraft());
  await assert.rejects(() => ingestEventsToMemory([recordFor(event)], { tokenFile: "relative-token", provenance: PROVENANCE }), /must be absolute/);
  const exposed = join(temp, "exposed-token");
  await writeFile(exposed, "test-memory-token-123456\n", { mode: 0o644 });
  await assert.rejects(() => ingestEventsToMemory([recordFor(event)], { tokenFile: exposed, provenance: PROVENANCE }), /private regular file/);
});

test("invalid or secret-bearing events are rejected before a memory request", async (t) => {
  const temp = await mkdtemp(join(tmpdir(), "orison-memory-secret-"));
  t.after(() => rm(temp, { recursive: true, force: true }));
  const tokenFile = join(temp, "token");
  await writeFile(tokenFile, "test-memory-token-123456\n", { mode: 0o600 });
  const event = finalizeEvent(await validDraft({ summary: "credential sk-ant-abcdefghijklmnopqrstuvwxyz0123" }));
  let contacted = false;
  await assert.rejects(
    () => ingestEventsToMemory([recordFor(event)], { tokenFile, provenance: PROVENANCE, fetchImpl: async () => { contacted = true; throw new Error("should not run"); } }),
    /secret rejected/,
  );
  assert.equal(contacted, false);
});

test("memory requests refuse redirects away from the validated loopback origin", async (t) => {
  let requests = 0;
  const server = await localServer((_req, res) => {
    requests += 1;
    res.writeHead(307, { location: "http://127.0.0.1:9/should-not-be-contacted" });
    res.end();
  });
  t.after(server.close);
  await assert.rejects(() => getMemoryContext({ baseUrl: server.url, task: "test redirect" }), /service is unavailable/);
  assert.equal(requests, 1);
});

test("memory response limit is enforced while a chunked body is streaming", async (t) => {
  const server = await localServer((_req, res) => {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(`{"padding":"${"x".repeat(1024 * 1024 + 1)}"}`);
  });
  t.after(server.close);
  await assert.rejects(() => getMemoryContext({ baseUrl: server.url, task: "oversized" }), /exceeded the 1 MiB limit/);
});

test("memory context rejects malformed nested evidence references", async (t) => {
  const server = await localServer((_req, res) => json(res, 200, {
    contentRole: "evidence",
    abstained: false,
    caveats: [],
    items: [{ text: "bad reference", warnings: [], evidence: [{ sourceId: "../../private", version: 0, startChar: 5, endChar: 1 }] }],
  }));
  t.after(server.close);
  await assert.rejects(() => getMemoryContext({ baseUrl: server.url, task: "malformed" }), /invalid evidence reference/);
});

test("memory import requires exact canonical event bytes", async () => {
  const event = finalizeEvent(await validDraft());
  assert.throws(
    () => memoryIngestPlan([{ event, event_path: eventRelativePath(event).split("\\").join("/"), raw: JSON.stringify(event) }], PROVENANCE),
    /canonical stable JSON/,
  );
});

test("verified import source comes from fresh remote Git, not dirty working-tree events", async (t) => {
  const temp = await mkdtemp(join(tmpdir(), "orison-memory-ref-"));
  t.after(() => rm(temp, { recursive: true, force: true }));
  const repo = join(temp, "repo");
  const remote = join(temp, "remote.git");
  await mkdir(repo);
  await exec("git", ["init", "-b", "main"], { cwd: repo });
  await exec("git", ["config", "user.name", "ORISON Test"], { cwd: repo });
  await exec("git", ["config", "user.email", "orison-test@example.invalid"], { cwd: repo });
  await writeFile(join(repo, "PROJECT_MISSION.md"), "# Mission\n\nCoordinate verified work.\n", "utf8");
  const event = finalizeEvent(await validDraft({ created_at: "2026-11-23T04:00:00.000Z" }));
  const eventPath = join(repo, eventRelativePath(event));
  await mkdir(dirname(eventPath), { recursive: true });
  await writeFile(eventPath, stableJson(event), "utf8");
  await writeState(repo, await buildState(repo, [event]));
  await exec("git", ["add", "."], { cwd: repo });
  await exec("git", ["commit", "-m", "verified ledger"], { cwd: repo });
  await exec("git", ["init", "--bare", remote], { cwd: temp });
  await exec("git", ["remote", "add", "origin", remote], { cwd: repo });
  await exec("git", ["push", "-u", "origin", "main"], { cwd: repo });
  const commit = (await exec("git", ["rev-parse", "HEAD"], { cwd: repo })).stdout.trim();

  const dirty = finalizeEvent(await validDraft({ created_at: "2026-11-23T04:01:00.000Z", summary: "Uncommitted event must not be imported." }));
  const dirtyPath = join(repo, eventRelativePath(dirty));
  await mkdir(dirname(dirtyPath), { recursive: true });
  await writeFile(dirtyPath, stableJson(dirty), "utf8");

  const source = await loadVerifiedSyncRef(repo);
  assert.equal(source.provenance.commit, commit);
  assert.equal(source.provenance.ref, "refs/remotes/origin/main");
  assert.deepEqual(source.records.map((item) => item.event.event_id), [event.event_id]);
  assert.equal(source.records[0].raw, stableJson(event));
});

test("created sources with failed indexing are not reported as applied", async (t) => {
  const temp = await mkdtemp(join(tmpdir(), "orison-memory-index-"));
  t.after(() => rm(temp, { recursive: true, force: true }));
  const tokenFile = join(temp, "token");
  await writeFile(tokenFile, "test-memory-token-123456\n", { mode: 0o600 });
  const event = finalizeEvent(await validDraft());
  const server = await localServer((req, res) => {
    if (req.url === "/api/health") return json(res, 200, { mode: "MEMORY-PREVIEW", liveTrading: false, writesEnabled: true, memoryRole: "advisory evidence, not authority" });
    return json(res, 200, { status: "created", sourceId: "src_123456abcdef", version: 1, chunks: 0, processing: "failed" });
  });
  t.after(server.close);
  await assert.rejects(
    () => ingestEventsToMemory([recordFor(event)], { baseUrl: server.url, tokenFile, provenance: PROVENANCE }),
    /indexing is failed/,
  );
});

test("batch failures report prior committed writes and hide authenticated response text", async (t) => {
  const temp = await mkdtemp(join(tmpdir(), "orison-memory-partial-"));
  t.after(() => rm(temp, { recursive: true, force: true }));
  const tokenFile = join(temp, "token");
  const token = "test-memory-token-123456";
  await writeFile(tokenFile, `${token}\n`, { mode: 0o600 });
  const first = finalizeEvent(await validDraft({ created_at: "2026-11-23T05:00:00.000Z" }));
  const second = finalizeEvent(await validDraft({ created_at: "2026-11-23T05:01:00.000Z", summary: "Second event." }));
  let posts = 0;
  const server = await localServer((req, res) => {
    if (req.url === "/api/health") return json(res, 200, { mode: "MEMORY-PREVIEW", liveTrading: false, writesEnabled: true, memoryRole: "advisory evidence, not authority" });
    if (req.url === "/api/orison/memory/admin/ingest") {
      posts += 1;
      if (posts === 1) return json(res, 200, { status: "created", sourceId: "src_111111111111", version: 1, chunks: 1, processing: "indexed" });
      return json(res, 500, { error: `reflected ${token}` });
    }
    if (req.url === "/api/orison/memory/sources/src_111111111111") {
      return json(res, 200, {
        origin: `orison-ai-sync:event:${first.event_id}`,
        versions: [{ version: 1, contentHash: sha256(stableJson(first)), processing: "indexed", purged: false }],
      });
    }
    return json(res, 404, { error: "not found" });
  });
  t.after(server.close);

  const error = await ingestEventsToMemory([recordFor(first), recordFor(second)], {
    baseUrl: server.url,
    tokenFile,
    provenance: PROVENANCE,
  }).then(() => null, (caught) => caught);
  assert.ok(error instanceof Error);
  assert.match(error.message, /Prior writes remain stored; rerunning is idempotent/);
  assert.doesNotMatch(error.message, new RegExp(token));
  assert.deepEqual(error.partial.completed, [first.event_id]);
  assert.equal(error.partial.failed_event_id, second.event_id);
});
