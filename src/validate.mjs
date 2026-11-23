import { readFile } from "node:fs/promises";
import { isAbsolute, win32 } from "node:path";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { eventHash } from "./canonical.mjs";
import { formatFindings, scanText } from "./security.mjs";

const schema = JSON.parse(await readFile(new URL("../schemas/event.v1.schema.json", import.meta.url), "utf8"));
const ajv = new Ajv2020({ allErrors: true, strict: true });
addFormats(ajv);
const validateSchema = ajv.compile(schema);

function schemaErrors() {
  return (validateSchema.errors ?? []).map((error) => {
    const location = error.instancePath || "/";
    return `schema ${location}: ${error.message}`;
  });
}

function unsafeRepoPath(value) {
  if (isAbsolute(value) || win32.isAbsolute(value)) return true;
  const normalized = value.replaceAll("\\", "/");
  return normalized.split("/").includes("..");
}

function lifecycleErrors(event) {
  const errors = [];
  const observedPass = event.tests?.some(
    (test) => test.result === "pass" && test.observed_by_cli === true && test.exit_code === 0,
  );
  const verifiedEvidence = event.evidence?.filter((item) => item.verified) ?? [];
  if (event.status === "tested" && !observedPass) {
    errors.push("status tested requires an observed passing test with exit code 0");
  }
  if (event.status === "reviewed" && verifiedEvidence.length === 0) {
    errors.push("status reviewed requires verified evidence");
  }
  if (event.status === "approved") {
    const approvedByUser =
      (event.event_type === "approval" && event.actor?.provider === "human") ||
      verifiedEvidence.some((item) => item.kind === "user_decision" && item.authority === "user_decision");
    if (!approvedByUser) errors.push("status approved requires verified user approval evidence");
  }
  if (event.status === "merged") {
    if (!verifiedEvidence.some((item) => item.kind === "repository")) {
      errors.push("status merged requires verified repository evidence");
    }
  }
  if (event.status === "deployed") {
    if (!verifiedEvidence.some((item) => item.kind === "repository" || item.kind === "ci")) {
      errors.push("status deployed requires verified repository or CI evidence");
    }
  }
  for (const test of event.tests ?? []) {
    if (test.observed_by_cli && test.result === "pass" && test.exit_code !== 0) {
      errors.push("an observed passing test must have exit code 0");
    }
  }
  return errors;
}

export function validateEvent(event) {
  const errors = [];
  const schemaOk = validateSchema(event);
  if (!schemaOk) errors.push(...schemaErrors());

  if (schemaOk) {
    const digest = eventHash(event);
    if (event.content_hash !== digest) errors.push("content_hash does not match canonical event payload");
    if (event.event_id !== `evt_${digest}`) errors.push("event_id does not match canonical event payload");
    if (!event.created_at.endsWith("Z")) errors.push("created_at must be expressed in UTC with a trailing Z");
    for (const item of event.evidence) {
      if (item.observed_at !== null && item.observed_at !== undefined && !item.observed_at.endsWith("Z")) {
        errors.push(`evidence ${item.id} observed_at must be expressed in UTC with a trailing Z`);
      }
    }
    for (const value of [...event.files_examined, ...event.files_changed]) {
      if (unsafeRepoPath(value)) errors.push(`repository path is not relative and contained: ${JSON.stringify(value)}`);
    }
    for (const test of event.tests) {
      if (unsafeRepoPath(test.cwd)) errors.push(`test cwd is not relative and contained: ${JSON.stringify(test.cwd)}`);
    }
    errors.push(...lifecycleErrors(event));
  }

  const scan = scanText(JSON.stringify(event));
  errors.push(...formatFindings(scan.errors).map((message) => `secret rejected: ${message}`));
  return { ok: errors.length === 0, errors, warnings: formatFindings(scan.warnings) };
}

export function assertValidEvent(event) {
  const result = validateEvent(event);
  if (!result.ok) {
    const error = new Error(`Invalid ORISON event:\n- ${result.errors.join("\n- ")}`);
    error.validation = result;
    throw error;
  }
  return result;
}

export function schemaInfo() {
  return { id: schema.$id, title: schema.title, version: "1.0.0" };
}

