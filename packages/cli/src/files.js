// Writing registry files into a project: import rewriting, edit detection, npm installs.
import { spawnSync } from "node:child_process";
import { join } from "node:path";
import { aliasRoot, blockDirs, dependencies, installCommand, packageManager } from "./project.js";
import { CliError, dim, joinPath, ok, readText, relImport, sha256, warn, writeText } from "./util.js";

/**
 * Registry sources import `@/components/ui/…`, `@/components/…` (a block's parts) and
 * `@/lib/utils`. Point those at the folders components.json names, through `@/` when the
 * project has that alias and the folder sits under it, otherwise as a relative path from the
 * file being written.
 */
export function rewriteImports(source, dest, cwd, config) {
  const { base, alias } = aliasRoot(cwd, config.framework);
  const ui = config.paths.components;
  const parts = ui ? blockDirs(config).parts : "";
  const targets = [
    ["@/components/ui/", `${ui}/`],
    ["@/components/", `${parts}/`],
    ["@/lib/utils", config.paths.utils ?? joinPath(base, "lib/utils")],
  ];
  return source.replace(/(["'])@\/([^"']+)\1/g, (match, quote, spec) => {
    const full = `@/${spec}`;
    const hit = targets.find(([from]) => full === from.replace(/\/$/, "") || full.startsWith(from));
    if (!hit) return match;
    const target = hit[1] + full.slice(hit[0].length);
    const underBase = base === "" || target === base || target.startsWith(`${base}/`);
    if (alias && underBase) return `${quote}@/${base ? target.slice(base.length + 1) : target}${quote}`;
    return `${quote}${relImport(dest, target)}${quote}`;
  });
}

/**
 * Writes one file unless that would lose the user's work. `recorded` is the hash written last
 * time (components.json). Returns "created" | "updated" | "unchanged" | "kept" (edited since
 * the CLI wrote it) | "foreign" (there before, and not written by the CLI).
 */
export function placeFile(cwd, path, contents, { recorded, overwrite, keepEdited }) {
  const file = join(cwd, path);
  const current = readText(file);
  if (current === contents) return "unchanged";
  if (current != null && !overwrite) {
    const edited = recorded ? sha256(current) !== recorded : true;
    if (edited) {
      if (keepEdited) return recorded ? "kept" : "foreign";
      throw new CliError(
        recorded
          ? `${path} has local changes.\n  Run "npx shadcn-bootstrap diff" to compare, or pass --overwrite to replace it.`
          : `${path} already exists and wasn't written by shadcn-bootstrap.\n  Pass --overwrite to replace it.`,
      );
    }
  }
  writeText(file, contents);
  return current == null ? "created" : "updated";
}

export function report(path, status) {
  if (status === "created") ok(`Created ${path}`);
  else if (status === "updated") ok(`Updated ${path}`);
  else if (status === "kept") warn(`Kept ${path}: it has local changes ${dim("(--overwrite replaces it)")}`);
  else if (status === "foreign") warn(`Kept ${path}: it was already there, not written by shadcn-bootstrap ${dim("(--overwrite replaces it)")}`);
}

/** Adds `@import "./name.css";` to the components index once. */
export function addCssImport(cwd, indexPath, cssPath) {
  const file = join(cwd, indexPath);
  const text = readText(file) ?? "";
  const spec = relImport(indexPath, cssPath);
  if (text.includes(`"${spec}"`)) return false;
  writeText(file, `${text}${text && !text.endsWith("\n") ? "\n" : ""}@import "${spec}";\n`);
  return true;
}

/** `bootstrap@6.0.0-alpha.2` -> ["bootstrap", "6.0.0-alpha.2"]; `@scope/pkg` -> ["@scope/pkg", null]. */
const splitSpec = (spec) => {
  const at = spec.indexOf("@", 1);
  return at < 0 ? [spec, null] : [spec.slice(0, at), spec.slice(at + 1)];
};

/**
 * Whether package.json's range for a package already gives the version the CLI needs. Only
 * plain versions and ^/~ ranges are compared; a workspace:, file: or npm: spec is the user's call.
 */
function declaredMatches(declared, wanted) {
  if (!/^[\^~=v]*\d/.test(declared)) return true;
  return declared.replace(/^[\^~=v\s]+/, "") === wanted;
}

/** Installs the packages the project doesn't list yet, or lists at another version. Returns false when it didn't run. */
export function installPackages(cwd, packages, { exact = false, skip = false } = {}) {
  const deps = dependencies(cwd);
  const missing = packages.filter((p) => {
    const [name, version] = splitSpec(p);
    const declared = deps[name];
    if (!declared) return true;
    if (!version || declaredMatches(declared, version)) return false;
    warn(`package.json has ${name} ${declared}, and shadcn-bootstrap needs ${name} ${version}.`);
    return true;
  });
  if (!missing.length) return true;
  const [cmd, args] = installCommand(packageManager(cwd), missing, exact);
  const line = `${cmd} ${args.join(" ")}`;
  if (skip || !readText(join(cwd, "package.json"))) {
    warn(`Install ${missing.length === 1 ? "this package" : "these packages"} yourself:\n    ${line}`);
    return false;
  }
  console.log(dim(`$ ${line}`));
  const res = spawnSync(cmd, args, { cwd, stdio: "inherit", shell: process.platform === "win32" });
  if (res.status !== 0) {
    warn(`"${line}" failed. Run it yourself, then carry on.`);
    return false;
  }
  ok(`Installed ${missing.join(", ")}`);
  return true;
}
