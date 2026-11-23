import { createHash } from "node:crypto";

export function sortDeep(value) {
  if (value === null || typeof value === "string" || typeof value === "boolean") return value;
  if (typeof value === "number") {
    if (!Number.isFinite(value)) throw new TypeError("Canonical JSON does not allow non-finite numbers");
    return value;
  }
  if (Array.isArray(value)) return value.map(sortDeep);
  if (typeof value === "object") {
    return Object.fromEntries(
      Object.keys(value)
        .sort()
        .filter((key) => value[key] !== undefined)
        .map((key) => [key, sortDeep(value[key])]),
    );
  }
  throw new TypeError(`Unsupported canonical JSON value: ${typeof value}`);
}

export function canonicalize(value) {
  return JSON.stringify(sortDeep(value));
}

export function stableJson(value) {
  return `${JSON.stringify(sortDeep(value), null, 2)}\n`;
}

export function sha256(value) {
  const input = typeof value === "string" || Buffer.isBuffer(value) ? value : canonicalize(value);
  return createHash("sha256").update(input).digest("hex");
}

export function identityPayload(event) {
  const payload = structuredClone(event);
  delete payload.event_id;
  delete payload.content_hash;
  delete payload.publication;
  return payload;
}

export function eventHash(event) {
  return sha256(identityPayload(event));
}

export function finalizeEvent(input, { now = () => new Date() } = {}) {
  const event = structuredClone(input);
  event.schema_version ??= "1.0.0";
  event.created_at ??= now().toISOString();
  delete event.event_id;
  delete event.content_hash;
  delete event.publication;
  const digest = eventHash(event);
  return sortDeep({ ...event, event_id: `evt_${digest}`, content_hash: digest });
}

