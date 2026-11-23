import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { walkFiles } from "../src/atomic.mjs";

test("runtime source has no trading-system dependency or credential environment names", async () => {
  const root = new URL("..", import.meta.url).pathname;
  const files = [
    ...(await walkFiles(join(root, "src"), (file) => file.endsWith(".mjs"))),
    ...(await walkFiles(join(root, "bin"), (file) => file.endsWith(".mjs"))),
  ];
  const forbidden = /(?:from|import\s*\()\s*["'][^"']*(?:tetelestai|robinhood|topstep|execGuard|market-data)[^"']*["']/i;
  const forbiddenEnvironment = /process\.env\.(?:ROBINHOOD|TOPSTEP|DEGEN|BROKER|SKYLIT|RAILWAY)/i;
  for (const file of files) {
    const source = await readFile(file, "utf8");
    assert.doesNotMatch(source, forbidden, file);
    assert.doesNotMatch(source, forbiddenEnvironment, file);
  }
});

test("runtime dependencies remain minimal and non-trading", async () => {
  const pkg = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
  assert.deepEqual(Object.keys(pkg.dependencies).sort(), ["ajv", "ajv-formats"]);
});

