import test from "node:test";
import assert from "node:assert/strict";
import { canonicalize, eventHash, finalizeEvent } from "../src/canonical.mjs";
import { validDraft } from "./helpers.mjs";

test("canonical JSON is independent of object key insertion order", () => {
  assert.equal(canonicalize({ z: 1, a: { y: 2, x: 3 } }), canonicalize({ a: { x: 3, y: 2 }, z: 1 }));
});

test("event IDs are deterministic and content-addressed", async () => {
  const draft = await validDraft();
  const first = finalizeEvent(draft);
  const second = finalizeEvent(structuredClone(draft));
  assert.equal(first.event_id, second.event_id);
  assert.equal(first.content_hash, second.content_hash);
  assert.equal(first.content_hash, eventHash(first));
  assert.equal(first.event_id, `evt_${first.content_hash}`);

  const changed = finalizeEvent({ ...draft, summary: `${draft.summary} Changed.` });
  assert.notEqual(first.event_id, changed.event_id);
});

