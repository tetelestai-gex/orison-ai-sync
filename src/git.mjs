import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { assertValidEvent } from "./validate.mjs";
import { installEvent, listOutbox, recordReceipt, validateEventSet, eventRelativePath } from "./events.mjs";
import { buildState, writeState } from "./reduce.mjs";

const execFileAsync = promisify(execFile);

function redact(text = "") {
  return text.replace(/(https?:\/\/)[^/@\s]+@/g, "$1<redacted>@").trim();
}

export async function run(command, args, { cwd, allowFailure = false, env = {} } = {}) {
  try {
    const result = await execFileAsync(command, args, {
      cwd,
      encoding: "utf8",
      maxBuffer: 10 * 1024 * 1024,
      env: { ...process.env, GIT_TERMINAL_PROMPT: "0", ...env },
    });
    return { code: 0, stdout: result.stdout.trim(), stderr: result.stderr.trim() };
  } catch (error) {
    const result = {
      code: Number.isInteger(error.code) ? error.code : 1,
      stdout: String(error.stdout ?? "").trim(),
      stderr: redact(String(error.stderr ?? error.message ?? "command failed")),
    };
    if (allowFailure) return result;
    throw new Error(`${command} ${args[0] ?? ""} failed: ${result.stderr || `exit ${result.code}`}`);
  }
}

export async function git(repoRoot, args, options = {}) {
  return run("git", args, { cwd: repoRoot, ...options });
}

async function validateTransportOptions(repoRoot, remote, branch) {
  if (!/^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/.test(remote)) {
    throw new Error("Git remote name is invalid; use a configured remote name such as origin");
  }
  if (branch.startsWith("-")) throw new Error("Git branch name is invalid");
  const checked = await git(repoRoot, ["check-ref-format", `refs/heads/${branch}`], { allowFailure: true });
  if (checked.code !== 0) throw new Error("Git branch name is invalid");
}

export async function findGitRoot(cwd) {
  return (await git(cwd, ["rev-parse", "--show-toplevel"])).stdout;
}

async function revParse(repoRoot, ref) {
  const result = await git(repoRoot, ["rev-parse", "--verify", ref], { allowFailure: true });
  return result.code === 0 ? result.stdout : null;
}

export async function gitMetadata(repoRoot) {
  const [branch, commit, status, remote] = await Promise.all([
    git(repoRoot, ["branch", "--show-current"], { allowFailure: true }),
    git(repoRoot, ["rev-parse", "HEAD"], { allowFailure: true }),
    git(repoRoot, ["status", "--porcelain"], { allowFailure: true }),
    git(repoRoot, ["remote", "get-url", "origin"], { allowFailure: true }),
  ]);
  return {
    branch: branch.stdout || null,
    commit: commit.code === 0 ? commit.stdout : null,
    dirty: Boolean(status.stdout),
    remote: remote.code === 0 ? redact(remote.stdout) : null,
  };
}

export async function freshness(repoRoot, { remote = "origin", branch = "main" } = {}) {
  await validateTransportOptions(repoRoot, remote, branch);
  const outbox = await listOutbox(repoRoot);
  const trackingRef = `refs/remotes/${remote}/${branch}`;
  const localRemoteHead = await revParse(repoRoot, trackingRef);
  const lookup = await git(repoRoot, ["ls-remote", "--heads", remote, `refs/heads/${branch}`], { allowFailure: true });
  if (lookup.code !== 0) {
    return { state: outbox.length ? "unpublished" : "offline-unverified", remote_head: null, local_remote_head: localRemoteHead, unpublished: outbox.length, error: "remote freshness check failed" };
  }
  const remoteHead = lookup.stdout.split(/\s+/)[0] || null;
  if (!remoteHead) {
    return { state: "invalid", remote_head: null, local_remote_head: localRemoteHead, unpublished: outbox.length, error: `remote branch ${branch} does not exist` };
  }
  let state = "stale";
  if (localRemoteHead === remoteHead) state = "fresh";
  else if (localRemoteHead) {
    const remoteKnown = await git(repoRoot, ["cat-file", "-e", `${remoteHead}^{commit}`], { allowFailure: true });
    if (remoteKnown.code === 0) {
      const localBeforeRemote = await git(repoRoot, ["merge-base", "--is-ancestor", localRemoteHead, remoteHead], { allowFailure: true });
      const remoteBeforeLocal = await git(repoRoot, ["merge-base", "--is-ancestor", remoteHead, localRemoteHead], { allowFailure: true });
      if (localBeforeRemote.code === 0) state = "stale";
      else if (remoteBeforeLocal.code === 0) state = "diverged";
      else state = "diverged";
    }
  }
  if (outbox.length) state = "unpublished";
  return { state, remote_head: remoteHead, local_remote_head: localRemoteHead, unpublished: outbox.length, error: null };
}

async function cleanupWorktree(repoRoot, tempPath) {
  if (!tempPath) return;
  const removed = await git(repoRoot, ["worktree", "remove", tempPath], { allowFailure: true });
  if (removed.code !== 0) {
    await rm(tempPath, { recursive: true, force: true });
    await git(repoRoot, ["worktree", "prune"], { allowFailure: true });
  }
}

async function verifyRemoteEvent(repoRoot, event, { remote, branch }) {
  await git(repoRoot, ["fetch", "--no-tags", remote, branch]);
  const remoteRef = `refs/remotes/${remote}/${branch}`;
  const relativePath = eventRelativePath(event).split("\\").join("/");
  const shown = await git(repoRoot, ["show", `${remoteRef}:${relativePath}`], { allowFailure: true });
  if (shown.code !== 0) throw new Error(`Remote verification could not read ${relativePath}`);
  const remoteEvent = JSON.parse(shown.stdout);
  if (remoteEvent.event_id !== event.event_id || remoteEvent.content_hash !== event.content_hash) {
    throw new Error(`Remote verification hash mismatch for ${event.event_id}`);
  }
  return { commit: await revParse(repoRoot, remoteRef), relativePath };
}

function retryablePushFailure(result) {
  return /non-fast-forward|fetch first|failed to push some refs|rejected/i.test(`${result.stdout}\n${result.stderr}`);
}

export async function publishEvent(repoRoot, event, { remote = "origin", branch = "main", maxAttempts = 5 } = {}) {
  assertValidEvent(event);
  await validateTransportOptions(repoRoot, remote, branch);
  await mkdir(join(repoRoot, ".orison-sync", "tmp"), { recursive: true });
  let lastError = null;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    let tempPath = null;
    try {
      await git(repoRoot, ["fetch", "--no-tags", remote, branch]);
      const remoteRef = `refs/remotes/${remote}/${branch}`;
      if (!(await revParse(repoRoot, remoteRef))) throw new Error(`Remote branch ${remote}/${branch} is unavailable`);

      tempPath = await mkdtemp(join(repoRoot, ".orison-sync", "tmp", "publish-"));
      await git(repoRoot, ["worktree", "add", "--detach", tempPath, remoteRef]);
      await installEvent(tempPath, event);
      const validation = await validateEventSet(tempPath);
      if (!validation.ok) throw new Error(`Event set invalid:\n- ${validation.errors.join("\n- ")}`);
      const state = await buildState(tempPath, validation.events);
      await writeState(tempPath, state);
      await git(tempPath, ["add", "--", "events", "state"]);

      const changed = await git(tempPath, ["diff", "--cached", "--quiet"], { allowFailure: true });
      if (changed.code === 0) {
        await cleanupWorktree(repoRoot, tempPath);
        tempPath = null;
        const verified = await verifyRemoteEvent(repoRoot, event, { remote, branch });
        const receipt = { remote, branch, remote_commit: verified.commit, event_path: verified.relativePath, verified_at: new Date().toISOString(), attempt, idempotent: true };
        await recordReceipt(repoRoot, event, receipt);
        return receipt;
      }

      await git(tempPath, ["commit", "-m", `sync: publish ${event.event_id}`]);
      const pushed = await git(tempPath, ["push", remote, `HEAD:refs/heads/${branch}`], { allowFailure: true });
      await cleanupWorktree(repoRoot, tempPath);
      tempPath = null;
      if (pushed.code !== 0) {
        lastError = new Error(`Push attempt ${attempt} failed: ${pushed.stderr || "remote rejected update"}`);
        if (retryablePushFailure(pushed) && attempt < maxAttempts) continue;
        throw lastError;
      }

      const verified = await verifyRemoteEvent(repoRoot, event, { remote, branch });
      const receipt = { remote, branch, remote_commit: verified.commit, event_path: verified.relativePath, verified_at: new Date().toISOString(), attempt, idempotent: false };
      await recordReceipt(repoRoot, event, receipt);
      return receipt;
    } catch (error) {
      lastError = error;
      await cleanupWorktree(repoRoot, tempPath);
      if (attempt === maxAttempts) break;
    }
  }
  throw new Error(`Publication failed after ${maxAttempts} attempts; event remains unpublished. ${lastError?.message ?? "Unknown error"}`);
}
