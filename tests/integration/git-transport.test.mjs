import test from "node:test";
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { prepareEvent, listOutbox, validateEventSet } from "../../src/events.mjs";
import { publishEvent, freshness } from "../../src/git.mjs";
import { validDraft } from "../helpers.mjs";

const exec = promisify(execFile);

async function command(cwd, program, args) {
  return exec(program, args, { cwd, encoding: "utf8", maxBuffer: 10 * 1024 * 1024 });
}

async function configure(repo) {
  await command(repo, "git", ["config", "user.name", "ORISON Test"]);
  await command(repo, "git", ["config", "user.email", "orison-test@example.invalid"]);
}

async function clone(remote, path) {
  await command(process.cwd(), "git", ["clone", remote, path]);
  await configure(path);
  return path;
}

async function fixtureRemote(t) {
  const root = await mkdtemp(join(tmpdir(), "orison-git-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const remote = join(root, "remote.git");
  const seed = join(root, "seed");
  await command(root, "git", ["init", "--bare", remote]);
  await command(root, "git", ["init", "-b", "main", seed]);
  await configure(seed);
  await mkdir(join(seed, "events"), { recursive: true });
  await mkdir(join(seed, "state"), { recursive: true });
  await writeFile(join(seed, "PROJECT_MISSION.md"), "# Mission\n\nCoordinate verified work.\n", "utf8");
  await writeFile(join(seed, "events", "README.md"), "# Events\n", "utf8");
  await writeFile(join(seed, "state", "README.md"), "# Generated\n", "utf8");
  await command(seed, "git", ["add", "."]);
  await command(seed, "git", ["commit", "-m", "seed"]);
  await command(seed, "git", ["remote", "add", "origin", remote]);
  await command(seed, "git", ["push", "-u", "origin", "main"]);
  await command(root, "git", ["--git-dir", remote, "symbolic-ref", "HEAD", "refs/heads/main"]);
  return { root, remote };
}

test("concurrent publishers preserve both immutable events", async (t) => {
  const { root, remote } = await fixtureRemote(t);
  const a = await clone(remote, join(root, "a"));
  const b = await clone(remote, join(root, "b"));
  const staleClone = await clone(remote, join(root, "stale"));

  const preparedA = await prepareEvent(
    a,
    await validDraft({ created_at: "2026-11-23T03:00:00.000Z", summary: "Concurrent event A.", task: { id: "concurrency-a" } }),
  );
  const preparedB = await prepareEvent(
    b,
    await validDraft({ created_at: "2026-11-23T03:00:01.000Z", summary: "Concurrent event B.", task: { id: "concurrency-b" } }),
  );

  const [receiptA, receiptB] = await Promise.all([
    publishEvent(a, preparedA.event),
    publishEvent(b, preparedB.event),
  ]);
  assert.ok(receiptA.remote_commit);
  assert.ok(receiptB.remote_commit);
  assert.equal((await listOutbox(a)).length, 0);
  assert.equal((await listOutbox(b)).length, 0);

  const verify = await clone(remote, join(root, "verify"));
  const validated = await validateEventSet(verify);
  assert.equal(validated.ok, true, validated.errors.join("\n"));
  assert.deepEqual(
    validated.events.map((event) => event.event_id).sort(),
    [preparedA.event.event_id, preparedB.event.event_id].sort(),
  );
  const state = JSON.parse(await (await import("node:fs/promises")).readFile(join(verify, "state", "CURRENT_STATE.json"), "utf8"));
  assert.equal(state.source.event_count, 2);

  const stale = await freshness(staleClone);
  assert.equal(stale.state, "stale");
});

test("failed publication remains in the outbox and reports failure", async (t) => {
  const { root, remote } = await fixtureRemote(t);
  const repo = await clone(remote, join(root, "failure"));
  const prepared = await prepareEvent(
    repo,
    await validDraft({ created_at: "2026-11-23T04:00:00.000Z", summary: "This event must remain recoverable.", task: { id: "failure-case" } }),
  );
  await command(repo, "git", ["remote", "set-url", "origin", join(root, "missing.git")]);
  await assert.rejects(() => publishEvent(repo, prepared.event, { maxAttempts: 1 }), /event remains unpublished/);
  assert.deepEqual((await listOutbox(repo)).map((event) => event.event_id), [prepared.event.event_id]);
});

test("Git transport rejects option-like remote and invalid branch names", async () => {
  await assert.rejects(() => freshness(process.cwd(), { remote: "--upload-pack=malicious" }), /remote name is invalid/);
  await assert.rejects(() => freshness(process.cwd(), { branch: "--upload-pack=malicious" }), /branch name is invalid/);
  await assert.rejects(() => freshness(process.cwd(), { branch: "bad..branch" }), /branch name is invalid/);
});
