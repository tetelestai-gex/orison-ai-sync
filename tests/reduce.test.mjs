import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { finalizeEvent } from "../src/canonical.mjs";
import { buildState, writeState } from "../src/reduce.mjs";
import { validDraft } from "./helpers.mjs";

test("state reduction is deterministic and traceable", async (t) => {
  const root = await mkdtemp(join(tmpdir(), "orison-reduce-"));
  t.after(async () => (await import("node:fs/promises")).rm(root, { recursive: true, force: true }));
  await writeFile(join(root, "PROJECT_MISSION.md"), "# Mission\n\nCoordinate verified work.\n", "utf8");

  const first = finalizeEvent(
    await validDraft({
      created_at: "2026-11-23T02:00:00.000Z",
      status: "proposed",
      decisions: [{ statement: "Use immutable events.", authority: "reviewed_document", evidence_refs: ["ARCHITECTURE.md"], approval_required: false }],
    }),
  );
  const second = finalizeEvent(await validDraft({ created_at: "2026-11-23T02:01:00.000Z", status: "implemented", summary: "Implemented the event protocol." }));

  const a = await buildState(root, [second, first]);
  const b = await buildState(root, [first, second]);
  assert.deepEqual(a, b);
  assert.equal(a.tasks[0].latest_event_id, second.event_id);
  assert.equal(a.source.event_ids.length, 2);
  assert.equal(a.decisions[0].event_id, first.event_id);

  await writeState(root, a);
  const stored = JSON.parse(await readFile(join(root, "state", "CURRENT_STATE.json"), "utf8"));
  assert.deepEqual(stored, a);
});

test("lower-authority events cannot supersede user decisions", async (t) => {
  const root = await mkdtemp(join(tmpdir(), "orison-authority-"));
  t.after(async () => (await import("node:fs/promises")).rm(root, { recursive: true, force: true }));
  await writeFile(join(root, "PROJECT_MISSION.md"), "# Mission\n\nCoordinate verified work.\n", "utf8");
  const user = finalizeEvent(
    await validDraft({
      created_at: "2026-11-23T02:00:00.000Z",
      actor: { provider: "human", product: "Chat", environment: "desktop", model: null, client_version: null },
      event_type: "decision",
      decisions: [{ statement: "Keep hooks disabled.", authority: "user_decision", evidence_refs: [], approval_required: false }],
    }),
  );
  const ai = finalizeEvent(
    await validDraft({
      created_at: "2026-11-23T02:01:00.000Z",
      summary: "Attempted to replace a user decision.",
      supersedes: [user.event_id],
    }),
  );
  const state = await buildState(root, [user, ai]);
  assert.equal(state.tasks[0].latest_event_id, user.event_id);
  assert.equal(state.decisions[0].statement, "Keep hooks disabled.");
  assert.match(state.conflicts[0].summary, /Lower-authority/);
});
