// diff [names…]: compares your copies with the registry. With names, prints a unified diff per
// file; without, lists the installed components (and init's files) whose copies differ.
// Exits 1 when anything differs, like `diff` and `git diff --exit-code`, so CI can check it.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { rewriteImports } from "../files.js";
import { FRAMEWORKS, bootstrapMajor, readConfig } from "../project.js";
import { notePinned, openRegistry } from "../registry.js";
import { CliError, dim, info, ok, readText, sha256, unifiedDiff, warn } from "../util.js";
import { owners, plan, upstream } from "./add.js";

/** The name `diff` uses for the files init copied: tokens.css, bridge.css, lib/utils.ts. */
const INIT = "init";

/**
 * One file against the registry. `recorded` is the hash the CLI wrote: when your copy still
 * has it, the difference is the registry's (a newer version); otherwise it's your edit, and
 * `moved` says whether the registry has changed the file since, too.
 */
function compare(cwd, dest, theirs, label, recorded, added = false) {
  const mine = readText(join(cwd, dest));
  if (mine == null) return { dest, missing: true, added };
  if (mine === theirs) return null;
  const upstream = recorded != null && sha256(mine) === recorded;
  const moved = recorded != null && sha256(theirs) !== recorded;
  return { dest, upstream, moved, added, diff: unifiedDiff(theirs, mine, label, `${dest} (yours)`) };
}

function why(f) {
  if (f.missing) return f.added ? "new in the registry" : "missing";
  if (f.upstream) return "changed in the registry";
  return f.moved ? "your edits, and changed in the registry" : "your edits";
}

async function changes(registry, config, cwd, name) {
  const p = await plan(registry, config, cwd, name);
  if (!p) return null;
  const out = [];
  const recorded = config.installed[name]?.files;
  const owned = owners(config);
  for (const f of p.files) {
    // A file another block took over (--overwrite) is that block's to compare now.
    const owner = owned.get(f.dest)?.name;
    if (owner && owner !== name) continue;
    // A file this entry never recorded is new in a later registry, which add would copy, or
    // one of yours that add kept: report the first, leave yours alone.
    const added = recorded != null && !(f.dest in recorded);
    if (added && existsSync(join(cwd, f.dest))) continue;
    const theirs = await upstream(registry, config, cwd, f, name);
    const c = compare(cwd, f.dest, theirs, `${f.path} (${registry.version})`, recorded?.[f.dest], added);
    if (c) out.push(c);
  }
  return out;
}

/** init's files that it recorded (a file it kept because it was already there isn't one). */
async function initChanges(registry, config, cwd) {
  const recorded = config.files ?? {};
  const styles = config.paths.styles;
  const out = [];
  const check = async (dest, path, sha, transform = (t) => t) => {
    if (!(dest in recorded) || !path) return;
    const theirs = transform(await registry.read(path, sha));
    const c = compare(cwd, dest, theirs, `${path} (${registry.version})`, recorded[dest]);
    if (c) out.push(c);
  };
  // A theme of the user's own (the theme command) has no copy in the registry to compare with.
  const tokens = `${styles}/tokens.css`;
  if (!config.customTheme) await check(tokens, registry.index.styles?.themes?.[config.theme]);
  else if (!existsSync(join(cwd, tokens))) out.push({ dest: tokens, missing: true });
  await check(`${styles}/bridge.css`, registry.index.styles?.bridge);
  const source = FRAMEWORKS[config.framework].source;
  const lib = (registry.index.lib ?? []).find((l) => l.frameworks.includes(source));
  if (lib && config.paths.utils) {
    const dest = `${config.paths.utils}.ts`;
    await check(dest, lib.path, lib.sha256, (t) => rewriteImports(t, dest, cwd, config));
  }
  return out;
}

const hasInitFiles = (config) => Object.keys(config.files ?? {}).length > 0;

export async function diff(cwd, names, flags) {
  const config = readConfig(cwd);
  notePinned(config, flags);
  const registry = await openRegistry(flags.registry ?? config.registry, bootstrapMajor(config));
  const installed = Object.keys(config.installed);
  // What an upgraded or downgraded project still records but this registry doesn't have.
  const gone = (name) => (registry.major === 5 ? `${name} is Bootstrap 6 only, and this project uses Bootstrap 5` : `${name} is no longer in the registry`);
  if (!installed.length && !hasInitFiles(config)) return info(`Nothing installed yet. Run "npx shadcn-bootstrap add button".`);

  if (!names.length) {
    let any = false;
    const list = (name, c) => {
      if (!c.length) return;
      any = true;
      info(`${name}`);
      for (const f of c) info(`  ${f.dest} ${dim(`(${why(f)})`)}`);
    };
    if (hasInitFiles(config)) list(`${INIT} ${dim("(tokens, bridge, utils)")}`, await initChanges(registry, config, cwd));
    for (const name of installed) {
      const c = await changes(registry, config, cwd, name);
      if (c === null) {
        any = true;
        warn(gone(name));
      } else list(name, c);
    }
    if (!any) return ok(`Every installed file matches the registry (${registry.version}).`);
    info(dim(`\nRun "npx shadcn-bootstrap diff <name>" for the changes.`));
    process.exitCode = 1;
    return;
  }

  let any = false;
  for (const name of names) {
    let c;
    if (name === INIT && !config.installed[INIT]) {
      if (!hasInitFiles(config)) throw new CliError(`Nothing from init to compare. Run "npx shadcn-bootstrap init".`);
      c = await initChanges(registry, config, cwd);
    } else {
      if (!config.installed[name]) throw new CliError(`${name} isn't installed. Run "npx shadcn-bootstrap add ${name}".`);
      c = await changes(registry, config, cwd, name);
      if (c === null) throw new CliError(`${gone(name)}.`);
    }
    if (!c.length) ok(`${name} matches the registry (${registry.version}).`);
    else any = true;
    for (const f of c) {
      if (f.missing) warn(f.added ? `${f.dest} is new in the registry: "npx shadcn-bootstrap add ${name}" copies it` : `${f.dest} is missing`);
      else info(`${dim(`${f.dest}: ${why(f)}`)}\n${f.diff}\n`);
    }
  }
  if (any) process.exitCode = 1;
}
