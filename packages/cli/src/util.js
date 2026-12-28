// Small helpers shared by the commands. No dependencies: Node 18+ built-ins only.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";
import { createInterface } from "node:readline/promises";

const color = process.stdout.isTTY && !process.env.NO_COLOR;
const paint = (code) => (s) => (color ? `\x1b[${code}m${s}\x1b[0m` : String(s));
export const green = paint(32);
export const red = paint(31);
export const yellow = paint(33);
export const dim = paint(2);
export const bold = paint(1);

export const ok = (msg) => console.log(`${green("✔")} ${msg}`);
export const warn = (msg) => console.log(`${yellow("!")} ${msg}`);
export const info = (msg = "") => console.log(msg);

/** An error the CLI reports as a message, without a stack trace. */
export class CliError extends Error {}

export const sha256 = (s) => createHash("sha256").update(s).digest("hex");

/** Forward slashes, so paths in components.json and in output read the same on Windows. */
export const posix = (p) => p.split(sep).join("/");

/**
 * A path the registry supplies (a file, a block's target), checked before it is read or
 * written: relative, forward slashes, no `..`. A registry is a URL anyone can point the CLI
 * at, so without this a block's target could write anywhere on disk.
 */
export function registryPath(p, what) {
  const bad =
    typeof p !== "string" ||
    p === "" ||
    p.includes("\\") ||
    p.includes("\0") ||
    p.startsWith("/") ||
    /^[a-zA-Z]:/.test(p) ||
    p.split("/").some((part) => part === ".." || part === "." || part === "");
  if (bad) throw new CliError(`The registry gave an unsafe path for ${what}: ${JSON.stringify(p)}. Nothing was written.`);
  return p;
}

/** A component or block name from the registry: it becomes a folder name too. */
export function registryName(name) {
  if (typeof name !== "string" || !/^[a-z0-9][a-z0-9-]*$/.test(name)) {
    throw new CliError(`The registry has an invalid name: ${JSON.stringify(name)}. Nothing was written.`);
  }
  return name;
}

/**
 * An npm package from a component's or block's `dependencies`: a name, with a version, range or
 * tag if it has one. Windows runs the install through a shell, where `&` or `|` would start another
 * command, and a leading `-` would be an option of the package manager's.
 */
export function registryPackage(spec, what) {
  if (typeof spec !== "string" || !/^(@[a-z0-9~][a-z0-9._~-]*\/)?[a-z0-9~][a-z0-9._~-]*(@[~^]?[a-zA-Z0-9][a-zA-Z0-9.+-]*)?$/.test(spec)) {
    throw new CliError(`The registry gave an invalid npm package for ${what}: ${JSON.stringify(spec)}. Nothing was written.`);
  }
  return spec;
}

/** The registry's Bootstrap version, which goes into an install command, and the CDN files, which go into HTML tags. */
export function registryBootstrap(bootstrap) {
  const check = (field, value, pattern) => {
    if (typeof value === "string" && pattern.test(value)) return;
    throw new CliError(`The registry gave an invalid bootstrap.${field}: ${JSON.stringify(value)}. Nothing was written.`);
  };
  // No quotes, angle brackets, spaces or braces: the tags are also printed for a Django template.
  const url = /^https:\/\/[a-zA-Z0-9][a-zA-Z0-9.-]*(:\d+)?\/[\w.~:/?#[\]@!$&()*+,;=%-]+$/;
  const integrity = /^sha(256|384|512)-[A-Za-z0-9+/]+={0,2}$/;
  check("version", bootstrap.version, /^\d+\.\d+\.\d+(-[a-zA-Z0-9.-]+)?$/);
  check("css.href", bootstrap.css?.href, url);
  check("css.integrity", bootstrap.css?.integrity, integrity);
  check("js.src", bootstrap.js?.src, url);
  check("js.integrity", bootstrap.js?.integrity, integrity);
}

/** Whether a path from the project's own settings stays in the project: relative, and no `..`. */
export const staysInside = (p) => typeof p === "string" && !p.includes("\0") && !/^([\\/]|[a-zA-Z]:)/.test(p) && !p.split(/[\\/]/).includes("..");

export const readText = (file) => (existsSync(file) ? readFileSync(file, "utf8") : null);

export function writeText(file, contents) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, contents);
}

/** Parses JSON with comments and trailing commas (tsconfig.json), leaving strings alone. */
export function parseJsonc(text) {
  let out = "";
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"') {
      let j = i + 1;
      while (j < text.length && text[j] !== '"') j += text[j] === "\\" ? 2 : 1;
      out += text.slice(i, j + 1);
      i = j;
    } else if (c === "/" && text[i + 1] === "/") {
      while (i < text.length && text[i] !== "\n") i++;
      out += "\n";
    } else if (c === "/" && text[i + 1] === "*") {
      i = text.indexOf("*/", i + 2);
      if (i < 0) break;
      i++;
    } else out += c;
  }
  return JSON.parse(out.replace(/,(\s*[}\]])/g, "$1"));
}

export function readJson(file) {
  const text = readText(file);
  if (text == null) return null;
  try {
    return parseJsonc(text);
  } catch {
    return null;
  }
}

/** `./x` style path from one file's folder to another file, for imports and @import. */
export function relImport(fromFile, toFile) {
  const rel = posix(relative(dirname(fromFile), toFile));
  return rel.startsWith(".") ? rel : `./${rel}`;
}

export const joinPath = (...parts) => posix(join(...parts.filter((p) => p !== "")));

export async function ask(question, choices, fallback) {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  try {
    for (;;) {
      const answer = (await rl.question(`? ${question} ${dim(`(${choices.join(", ")})`)} ${dim(fallback)} `)).trim();
      if (!answer) return fallback;
      if (choices.includes(answer)) return answer;
      console.log(red(`  Pick one of: ${choices.join(", ")}`));
    }
  } finally {
    rl.close();
  }
}

/** Unified diff of two texts, three lines of context, or "" when they match. */
export function unifiedDiff(a, b, fromLabel, toLabel) {
  if (a === b) return "";
  const x = a.split("\n");
  const y = b.split("\n");
  const n = x.length;
  const m = y.length;
  // Longest common subsequence table, filled from the end.
  const w = m + 1;
  const lcs = new Int32Array((n + 1) * w);
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      lcs[i * w + j] = x[i] === y[j] ? lcs[(i + 1) * w + j + 1] + 1 : Math.max(lcs[(i + 1) * w + j], lcs[i * w + j + 1]);
    }
  }
  const ops = []; // [kind, text, lineA, lineB]
  let i = 0;
  let j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && x[i] === y[j]) ops.push([" ", x[i++], i, ++j]);
    // Removals before additions, as git prints them.
    else if (i < n && (j === m || lcs[(i + 1) * w + j] >= lcs[i * w + j + 1])) ops.push(["-", x[i++], i, j]);
    else ops.push(["+", y[j++], i, j]);
  }
  const CONTEXT = 3;
  const lines = [`--- ${fromLabel}`, `+++ ${toLabel}`];
  let k = 0;
  while (k < ops.length) {
    while (k < ops.length && ops[k][0] === " ") k++;
    if (k >= ops.length) break;
    let start = Math.max(0, k - CONTEXT);
    let end = k;
    // Extend the hunk while the next change is within 2 * CONTEXT unchanged lines.
    for (;;) {
      while (end < ops.length && ops[end][0] !== " ") end++;
      let next = end;
      while (next < ops.length && ops[next][0] === " ") next++;
      if (next < ops.length && next - end <= CONTEXT * 2) end = next;
      else {
        end = Math.min(ops.length, end + CONTEXT);
        break;
      }
    }
    const hunk = ops.slice(start, end);
    const aStart = hunk.find((o) => o[0] !== "+")?.[2] ?? hunk[0][2];
    const bStart = hunk.find((o) => o[0] !== "-")?.[3] ?? hunk[0][3];
    const aLen = hunk.filter((o) => o[0] !== "+").length;
    const bLen = hunk.filter((o) => o[0] !== "-").length;
    lines.push(dim(`@@ -${aStart},${aLen} +${bStart},${bLen} @@`));
    for (const [kind, text] of hunk) lines.push(kind === "+" ? green(`+${text}`) : kind === "-" ? red(`-${text}`) : ` ${text}`);
    k = end;
  }
  return lines.join("\n");
}
