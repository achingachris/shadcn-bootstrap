// npm run test:visual -- [--base <git ref>] [--base-dir <built checkout>] [vitest arguments]
//
// Builds the base (origin/dev by default, or VISUAL_BASE) in a worktree of its own under .visual/base,
// with the dependencies its own lockfile names, then runs the screenshots of both builds.
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { PACKAGE, ROOT } from "../src/pages.mjs";

const { values, tokens } = parseArgs({
  options: { base: { type: "string" }, "base-dir": { type: "string" } },
  allowPositionals: true,
  strict: false,
  tokens: true,
});
// Everything that isn't ours goes to Vitest (`-t 6/button`).
const own = new Set();
for (const t of tokens) if (t.kind === "option" && ["base", "base-dir"].includes(t.name)) own.add(t.index).add(t.inlineValue ? t.index : t.index + 1);
const rest = process.argv.slice(2).filter((_, i) => !own.has(i));

const git = (...args) => execFileSync("git", args, { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
const run = (command, args, cwd) => {
  const { status, error } = spawnSync(command, args, { cwd, stdio: "inherit" });
  if (status !== 0) throw new Error(`${command} ${args.join(" ")} failed in ${cwd}${error ? `: ${error.message}` : ""}`);
};

/** The commit a ref names, fetched when a shallow CI checkout doesn't have it. */
function commitOf(ref) {
  try {
    return git("rev-parse", "--verify", `${ref}^{commit}`);
  } catch {
    git("fetch", "--depth=1", "origin", ref.replace(/^origin\//, ""));
    return git("rev-parse", "FETCH_HEAD");
  }
}

/** Whether this checkout's node_modules has every package the base's lockfile asks for, at its version. */
function sameDependencies(dir) {
  const packages = (path) => JSON.parse(readFileSync(join(path, "package-lock.json"), "utf8")).packages;
  const ours = packages(ROOT);
  return Object.entries(packages(dir)).every(([path, { version, optional, link }]) => !path.startsWith("node_modules/") || link || optional || ours[path]?.version === version);
}

function buildBase(ref) {
  const commit = commitOf(ref);
  const dir = join(PACKAGE, ".visual/base");
  const stamp = join(dir, "dist/.visual-base");
  if (existsSync(stamp) && readFileSync(stamp, "utf8") === commit) return { dir, commit };
  spawnSync("git", ["worktree", "remove", "--force", dir], { cwd: ROOT, stdio: "ignore" });
  rmSync(dir, { recursive: true, force: true });
  git("worktree", "prune");
  mkdirSync(join(dir, ".."), { recursive: true });
  git("worktree", "add", "--detach", dir, commit);
  if (sameDependencies(dir)) symlinkSync(join(ROOT, "node_modules"), join(dir, "node_modules"), "dir");
  else run("npm", ["ci", "--ignore-scripts", "--no-audit", "--no-fund"], dir);
  run("npm", ["run", "build:css"], dir);
  run("npm", ["run", "build:registry"], dir);
  writeFileSync(stamp, commit);
  return { dir, commit };
}

const ref = values.base || process.env.VISUAL_BASE || "origin/dev";
const given = values["base-dir"] || process.env.VISUAL_BASE_DIR;
const base = given ? { dir: resolve(given), commit: "" } : buildBase(ref);
const { status } = spawnSync(process.execPath, [join(ROOT, "node_modules/vitest/vitest.mjs"), "run", "--config", join(PACKAGE, "vitest.visual.config.js"), ...rest], {
  cwd: ROOT,
  stdio: "inherit",
  env: { ...process.env, VISUAL_BASE_DIR: base.dir, VISUAL_BASE_NAME: given ? base.dir : `${ref} (${base.commit.slice(0, 7)})` },
});
console.log(`\nReport: ${join(PACKAGE, ".visual/report/index.html")}`);
process.exitCode = status ?? 1;
