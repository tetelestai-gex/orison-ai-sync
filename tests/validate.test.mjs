import test from "node:test";
import assert from "node:assert/strict";
import { finalizeEvent } from "../src/canonical.mjs";
import { validateEvent } from "../src/validate.mjs";
import { validDraft } from "./helpers.mjs";

test("a valid implemented handoff passes schema and integrity validation", async () => {
  const event = finalizeEvent(await validDraft());
  assert.deepEqual(validateEvent(event).errors, []);
});

test("tested status requires observed passing evidence", async () => {
  const event = finalizeEvent(await validDraft({ status: "tested" }));
  assert.match(validateEvent(event).errors.join("\n"), /requires an observed passing test/);
});

test("tested status accepts an observed passing command", async () => {
  const event = finalizeEvent(
    await validDraft({
      status: "tested",
      tests: [{ command: "node --test", cwd: ".", result: "pass", exit_code: 0, output_digest: null, observed_by_cli: true }],
    }),
  );
  assert.deepEqual(validateEvent(event).errors, []);
});

test("absolute and parent-traversal file paths are rejected", async () => {
  const absolute = finalizeEvent(await validDraft({ files_changed: ["/tmp/file"] }));
  assert.match(validateEvent(absolute).errors.join("\n"), /repository path/);
  const traversal = finalizeEvent(await validDraft({ files_changed: ["../outside"] }));
  assert.match(validateEvent(traversal).errors.join("\n"), /repository path/);
});

test("timestamps must be explicitly UTC", async () => {
  const event = finalizeEvent(await validDraft({ created_at: "2026-11-22T18:00:00-08:00" }));
  assert.match(validateEvent(event).errors.join("\n"), /trailing Z/);
});

test("approved and merged states require their own authority evidence", async () => {
  const approved = finalizeEvent(await validDraft({ status: "approved" }));
  assert.match(validateEvent(approved).errors.join("\n"), /user approval evidence/);
  const merged = finalizeEvent(await validDraft({ status: "merged" }));
  assert.match(validateEvent(merged).errors.join("\n"), /repository evidence/);
});

