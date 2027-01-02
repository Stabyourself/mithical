// Merges approved PRs of mithical and mithical-data at a set time and deploys
// them. Lives on the server, see README.
//
//   node scripts/scheduleMerge.mjs           pick a PR, set a time, approve it
//   node scripts/scheduleMerge.mjs list
//   node scripts/scheduleMerge.mjs cancel mithical-data 7
//   node scripts/scheduleMerge.mjs run       merge what's due, started by at
//
// An approval is for one commit. If the PR gets another one it's revoked.

import {
  mkdirSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmSync,
  writeFileSync
} from "node:fs";
import { spawnSync } from "node:child_process";
import { homedir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { createInterface } from "node:readline/promises";

const OWNER = "Stabyourself";
// Data first, so that the deploy from merging mithical already includes it
const REPOS = ["mithical-data", "mithical"];
const API = process.env.GITHUB_API_URL || "https://api.github.com";
const DIR = process.env.MERGE_DIR || join(homedir(), ".mithical-merges");
const DEPLOY =
  process.env.DEPLOY_SCRIPT || join(homedir(), "deploymithical.sh");

const MINUTE = 60 * 1000;
const RETRY_FOR = 60 * MINUTE;
const KEEP_FOR = 14 * 24 * 60 * MINUTE;

// Entries, one file per PR

const fileOf = ({ repo, number }) => join(DIR, `${repo}-${number}.json`);

function readEntry(pr) {
  try {
    return JSON.parse(readFileSync(fileOf(pr), "utf8"));
  } catch (e) {
    if (e.code === "ENOENT") return null;
    throw e;
  }
}

function writeEntry(entry) {
  const file = fileOf(entry);
  writeFileSync(`${file}.tmp`, JSON.stringify(entry, null, 2));
  renameSync(`${file}.tmp`, file);
}

function allEntries() {
  return readdirSync(DIR)
    .filter((name) => name.endsWith(".json"))
    .map((name) => JSON.parse(readFileSync(join(DIR, name), "utf8")))
    .sort(
      (a, b) =>
        REPOS.indexOf(a.repo) - REPOS.indexOf(b.repo) || a.number - b.number
    );
}

// False if it was cancelled or approved again since we read it
function isCurrent(entry) {
  return readEntry(entry)?.approvedAt === entry.approvedAt;
}

function update(entry, status, note = "") {
  if (!isCurrent(entry)) return;
  Object.assign(entry, { status, note, updatedAt: Date.now() });
  writeEntry(entry);
  log(entry, `${status}${note && `: ${note}`}`);
}

// GitHub

function token() {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN;
  try {
    return readFileSync(join(DIR, "token"), "utf8").trim();
  } catch {
    throw new Error(`No GitHub token, put one in ${join(DIR, "token")}`);
  }
}

async function github(path, options = {}) {
  const res = await fetch(`${API}/repos/${OWNER}/${path}`, {
    ...options,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token()}`,
      "User-Agent": "mithical-merge"
    },
    signal: AbortSignal.timeout(30000)
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(`GitHub ${res.status}: ${body.message}`);
    error.status = res.status;
    throw error;
  }
  return body;
}

// run

async function check(entry, due) {
  const pr = await github(`${entry.repo}/pulls/${entry.number}`);

  if (pr.head.sha !== entry.sha) {
    return update(entry, "revoked", `new commit ${short(pr.head.sha)}`);
  }
  if (pr.merged) {
    // Could be our own merge if the response to it got lost
    return due
      ? update(entry, "merged")
      : update(entry, "closed", "merged by hand");
  }
  if (pr.state !== "open") return update(entry, "closed");
  if (pr.base.ref !== entry.base) {
    return update(entry, "revoked", `now targets ${clean(pr.base.ref)}`);
  }
  if (!due) return;
  if (Date.now() > entry.at + RETRY_FOR) {
    return update(entry, "failed", entry.note || "missed its time");
  }
  if (!isCurrent(entry)) return;

  try {
    // GitHub refuses if sha isn't the head of the PR anymore
    await github(`${entry.repo}/pulls/${entry.number}/merge`, {
      method: "PUT",
      body: JSON.stringify({ sha: entry.sha, merge_method: "merge" })
    });
  } catch (e) {
    if (e.status === 409) return update(entry, "revoked", e.message);
    throw e;
  }
  update(entry, "merged");
}

const isDue = (entry) => entry.status === "pending" && Date.now() >= entry.at;

// Revokes outdated approvals, only so that they show up in the list. Merging
// checks the commit again.
async function refresh() {
  for (const entry of allEntries()) {
    if (entry.status !== "pending" || isDue(entry)) continue;
    try {
      await check(entry, false);
    } catch (e) {
      log(entry, e.message);
    }
  }
}

async function run() {
  await mergeDue();
  while (allEntries().some(isDue)) {
    await new Promise((done) => setTimeout(done, MINUTE));
    await mergeDue();
  }
}

async function mergeDue() {
  for (const entry of allEntries()) {
    if (isDue(entry)) {
      try {
        await check(entry, true);
      } catch (e) {
        const late = Date.now() > entry.at + RETRY_FOR;
        update(entry, late ? "failed" : "pending", e.message);
      }
    } else if (
      !["pending", "merged"].includes(entry.status) &&
      Date.now() > entry.updatedAt + KEEP_FOR
    ) {
      rmSync(fileOf(entry), { force: true });
    }
  }

  const merged = allEntries().filter((entry) => entry.status === "merged");
  if (!merged.length) return;

  // Pushes to mithical get deployed by its workflow, mithical-data has none
  if (merged.some((entry) => entry.repo === "mithical")) {
    for (const entry of merged) update(entry, "done", "deployed by workflow");
    return;
  }

  const { status, error } = spawnSync("bash", [DEPLOY], { stdio: "inherit" });
  for (const entry of merged) {
    if (status === 0) update(entry, "done", "deployed");
    else {
      const reason = error?.message ?? `exit code ${status}`;
      update(entry, "failed", `merged, but deploy failed (${reason})`);
    }
  }
}

// Has at start a run at the given time
function startAt(time) {
  const d = new Date(time);
  const stamp = [
    d.getFullYear(),
    d.getMonth() + 1,
    d.getDate(),
    d.getHours(),
    d.getMinutes()
  ]
    .map((part) => String(part).padStart(2, "0"))
    .join("");
  const quote = (text) => `'${text.replaceAll("'", "'\\''")}'`;
  const lock = quote(join(DIR, "lock"));
  const node = quote(process.execPath);
  const script = quote(fileURLToPath(import.meta.url));
  const runLog = quote(join(DIR, "run.log"));

  const { status, error, stderr } = spawnSync("at", ["-t", stamp], {
    input: `flock ${lock} ${node} ${script} run >> ${runLog} 2>&1\n`,
    encoding: "utf8"
  });
  if (status !== 0) {
    throw new Error(`Couldn't schedule it: ${error?.message ?? stderr.trim()}`);
  }
}

// CLI

const short = (sha) => sha.slice(0, 7);
// PR titles and such come from contributors, keep escape codes out of the terminal
const clean = (text) => String(text).replace(/\p{C}/gu, "");

function log(entry, text) {
  const time = new Date().toISOString();
  console.log(`${time} ${entry.repo} #${entry.number} ${clean(text)}`);
}

function formatTime(time) {
  return new Date(time).toLocaleString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short"
  });
}

function formatDistance(ms) {
  const minutes = Math.round(ms / MINUTE);
  const d = Math.floor(minutes / 1440);
  const h = Math.floor((minutes % 1440) / 60);
  return [d && `${d}d`, h && `${h}h`, `${minutes % 60}m`]
    .filter(Boolean)
    .join(" ");
}

// "18:00" or "2027-01-31 18:00", with an optional timezone like MST or +0100
function parseTime(input) {
  const match = input
    .trim()
    .match(/^(?:(\d{4})-(\d\d)-(\d\d) )?(\d\d?):(\d\d)(?: (\S+))?$/);
  if (!match) return null;
  const [, year, month, day, hour, minute, zone] = match;
  if (hour > 23 || minute > 59) return null;

  if (!year) {
    if (zone) return null;
    const date = new Date();
    date.setHours(hour, minute, 0, 0);
    if (date <= new Date()) date.setDate(date.getDate() + 1);
    return date.getTime();
  }

  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCMonth() !== month - 1 || date.getUTCDate() !== Number(day)) {
    return null;
  }
  const time = Date.parse(
    `${year}/${month}/${day} ${hour}:${minute}${zone ? ` ${zone}` : ""}`
  );
  return Number.isNaN(time) ? null : time;
}

async function list() {
  await refresh();
  const entries = allEntries();
  if (!entries.length) console.log("Nothing scheduled.");
  for (const entry of entries) {
    console.log(
      `${entry.repo} #${entry.number} ${clean(entry.title)}\n` +
        `  ${entry.status}${entry.note && ` (${clean(entry.note)})`}, ` +
        `${short(entry.sha)} at ${formatTime(entry.at)}`
    );
  }
}

function cancel(repo, number) {
  const entry = REPOS.includes(repo) && readEntry({ repo, number });
  if (!entry) throw new Error("That PR isn't scheduled");
  rmSync(fileOf(entry));
  console.log(
    entry.status === "pending" ? "Cancelled." : `Removed, was ${entry.status}.`
  );
}

async function schedule() {
  await list();

  const prs = [];
  for (const repo of REPOS) {
    for (const pr of await github(`${repo}/pulls?state=open&per_page=100`)) {
      prs.push({ repo, number: pr.number, title: pr.title, by: pr.user.login });
    }
  }
  if (!prs.length) return console.log("\nNo open PRs.");

  console.log("\nOpen PRs:");
  prs.forEach((pr, i) => {
    console.log(
      `  ${i + 1}) ${pr.repo} #${pr.number} ${clean(pr.title)} (${pr.by})`
    );
  });

  const rl = createInterface({ input: process.stdin, output: process.stdout });
  // Ctrl+D leaves the question hanging otherwise
  rl.on("close", () => process.exit());

  const choice = prs[(await rl.question("\nWhich one? ")) - 1];
  if (!choice) throw new Error("No such PR");

  const pr = await github(`${choice.repo}/pulls/${choice.number}`);
  const { commit } = await github(`${choice.repo}/commits/${pr.head.sha}`);
  console.log(
    `\n${choice.repo} #${pr.number} ${clean(pr.title)}\n` +
      `  ${pr.commits} commits, ${pr.changed_files} files, ` +
      `+${pr.additions} -${pr.deletions}, into ${clean(pr.base.ref)}\n` +
      `  Last commit ${short(pr.head.sha)} ${clean(commit.message.split("\n")[0])}\n` +
      `  https://github.com/${OWNER}/${choice.repo}/pull/${pr.number}/files`
  );
  if (pr.base.ref !== pr.base.repo.default_branch) {
    throw new Error(`Doesn't target ${pr.base.repo.default_branch}`);
  }
  if (pr.draft) console.log("  It's a draft, GitHub won't merge it like this");
  if (pr.mergeable === false) console.log("  It has conflicts");

  const { timeZone } = Intl.DateTimeFormat().resolvedOptions();
  console.log(
    `\nTimes are ${timeZone} unless you add another, ` +
      `e.g. 18:00, 2027-01-31 18:00 or 2027-01-31 18:00 MST`
  );
  let at;
  while (!at) {
    at = parseTime(await rl.question("When? "));
    if (!at) console.log("Can't read that");
    else if (at <= Date.now()) {
      console.log(`${formatTime(at)} is in the past`);
      at = null;
    }
  }

  const answer = await rl.question(
    `\nMerge and deploy ${short(pr.head.sha)} on ${formatTime(at)}, ` +
      `in ${formatDistance(at - Date.now())}? (y/n) `
  );
  if (answer.trim().toLowerCase() !== "y") return console.log("Not approved.");

  // Leftover jobs of cancelled or changed approvals just find nothing to do
  startAt(at);
  const now = Date.now();
  writeEntry({
    repo: choice.repo,
    number: pr.number,
    title: pr.title,
    sha: pr.head.sha,
    base: pr.base.ref,
    at,
    status: "pending",
    note: "",
    approvedAt: now,
    updatedAt: now
  });
  console.log("Approved.");
}

try {
  mkdirSync(DIR, { recursive: true, mode: 0o700 });
  const [command, ...args] = process.argv.slice(2);
  if (!command) await schedule();
  else if (command === "list") await list();
  else if (command === "cancel") cancel(...args);
  else if (command === "run") await run();
  else throw new Error(`Unknown command ${command}`);
  process.exit();
} catch (e) {
  console.error(e.message);
  process.exit(1);
}
