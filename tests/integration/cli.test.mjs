import test from "node:test";
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { mkdtemp, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { validDraft } from "../helpers.mjs";

const exec = promisify(execFile);
const cli = new URL("../../bin/orison-sync.mjs", import.meta.url).pathname;

async function run(cwd, program, args) {
  return exec(program, args, { cwd, encoding: "utf8", maxBuffer: 10 * 1024 * 1024 });
}

test("CLI prepares a handoff and reports unpublished state", async (t) => {
  const root = await mkdtemp(join(tmpdir(), "orison-cli-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  await run(root, "git", ["init", "-b", "main"]);
  await run(root, "git", ["config", "user.name", "ORISON Test"]);
  await run(root, "git", ["config", "user.email", "orison-test@example.invalid"]);
  await writeFile(join(root, "README.md"), "# test\n", "utf8");
  await run(root, "git", ["add", "README.md"]);
  await run(root, "git", ["commit", "-m", "initial"]);
  const input = join(root, "handoff.json");
  await writeFile(input, JSON.stringify(await validDraft()), "utf8");

  const prepared = await run(root, process.execPath, [cli, "handoff", "--input", input]);
  const result = JSON.parse(prepared.stdout);
  assert.equal(result.status, "prepared");
  assert.match(result.event_id, /^evt_[a-f0-9]{64}$/);

  const status = await run(root, process.execPath, [cli, "status", "--json"]);
  const statusResult = JSON.parse(status.stdout);
  assert.equal(statusResult.sync.state, "unpublished");
  assert.deepEqual(statusResult.outbox, [result.event_id]);
});

