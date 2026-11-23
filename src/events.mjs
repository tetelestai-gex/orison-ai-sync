import { mkdir, readFile, rename } from "node:fs/promises";
import { basename, join, relative, sep } from "node:path";
import { stableJson } from "./canonical.mjs";
import { pathExists, readJson, walkFiles, writeAtomic } from "./atomic.mjs";
import { assertValidEvent, validateEvent } from "./validate.mjs";
import { finalizeEvent } from "./canonical.mjs";

export function eventRelativePath(event) {
  const date = new Date(event.created_at);
  if (Number.isNaN(date.getTime())) throw new Error("Event created_at is not a valid date");
  const [year, month, day] = date.toISOString().slice(0, 10).split("-");
  return join("events", year, month, day, `${event.event_id}.json`);
}

export function outboxPath(repoRoot, eventId) {
  return join(repoRoot, ".orison-sync", "outbox", `${eventId}.json`);
}

export async function prepareEvent(repoRoot, draft, options = {}) {
  const event = finalizeEvent(draft, options);
  const validation = assertValidEvent(event);
  const filePath = outboxPath(repoRoot, event.event_id);
  if (await pathExists(filePath)) {
    const existing = await readJson(filePath);
    if (existing.content_hash !== event.content_hash) throw new Error(`Outbox collision for ${event.event_id}`);
  } else {
    await writeAtomic(filePath, stableJson(event));
  }
  return { event, filePath, warnings: validation.warnings };
}

export async function readOutboxEvent(repoRoot, eventId) {
  const event = await readJson(outboxPath(repoRoot, eventId));
  assertValidEvent(event);
  return event;
}

export async function listOutbox(repoRoot) {
  const root = join(repoRoot, ".orison-sync", "outbox");
  const files = await walkFiles(root, (file) => file.endsWith(".json"));
  return Promise.all(files.map(readJson));
}

export async function loadEvents(repoRoot) {
  const root = join(repoRoot, "events");
  const files = await walkFiles(root, (file) => file.endsWith(".json"));
  const events = [];
  for (const file of files) {
    const event = await readJson(file);
    const expected = eventRelativePath(event).split(sep).join("/");
    const actual = relative(repoRoot, file).split(sep).join("/");
    events.push({ event, file, pathError: expected === actual ? null : `event path mismatch: expected ${expected}, found ${actual}` });
  }
  return events;
}

export async function validateEventSet(repoRoot) {
  const records = await loadEvents(repoRoot);
  const errors = [];
  const warnings = [];
  const ids = new Set();
  for (const record of records) {
    if (record.pathError) errors.push(record.pathError);
    const result = validateEvent(record.event);
    errors.push(...result.errors.map((message) => `${relative(repoRoot, record.file)}: ${message}`));
    warnings.push(...result.warnings.map((message) => `${relative(repoRoot, record.file)}: ${message}`));
    if (ids.has(record.event.event_id)) errors.push(`duplicate event ID: ${record.event.event_id}`);
    ids.add(record.event.event_id);
  }
  return { ok: errors.length === 0, errors, warnings, events: records.map((record) => record.event) };
}

export async function installEvent(repoRoot, event) {
  assertValidEvent(event);
  const relativePath = eventRelativePath(event);
  const filePath = join(repoRoot, relativePath);
  const content = stableJson(event);
  if (await pathExists(filePath)) {
    const existing = await readFile(filePath, "utf8");
    if (existing !== content) throw new Error(`Immutable event collision at ${relativePath}`);
    return { filePath, relativePath, created: false };
  }
  await writeAtomic(filePath, content);
  return { filePath, relativePath, created: true };
}

export async function recordReceipt(repoRoot, event, receipt) {
  const publishedDir = join(repoRoot, ".orison-sync", "published");
  const receiptsDir = join(repoRoot, ".orison-sync", "receipts");
  await mkdir(publishedDir, { recursive: true });
  await mkdir(receiptsDir, { recursive: true });
  const source = outboxPath(repoRoot, event.event_id);
  const destination = join(publishedDir, basename(source));
  if (await pathExists(source)) {
    if (await pathExists(destination)) {
      const existing = await readJson(destination);
      if (existing.content_hash !== event.content_hash) throw new Error(`Published archive collision for ${event.event_id}`);
    } else {
      await rename(source, destination);
    }
  }
  await writeAtomic(
    join(receiptsDir, `${event.event_id}.json`),
    stableJson({ event_id: event.event_id, content_hash: event.content_hash, ...receipt }),
  );
}

