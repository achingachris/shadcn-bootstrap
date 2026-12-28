// Reads the registry: the copy inside this package when components.json points at this
// version's jsDelivr URL (no network), otherwise the URL itself, cached on disk. The components
// for Bootstrap 5.3 are a registry of their own in its v5/ folder.
import { existsSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { CliError, info, registryBootstrap, registryPath, sha256, warn, writeText } from "./util.js";

const here = fileURLToPath(new URL(".", import.meta.url));
const pkg = JSON.parse(readFileSync(join(here, "../../package.json"), "utf8"));

export const VERSION = pkg.version;
export const registryUrl = (version = VERSION) => `https://cdn.jsdelivr.net/npm/shadcn-bootstrap@${version}/dist/registry`;

/** The release a jsDelivr registry URL of ours names, such as "0.0.9". Null for any other registry. */
const pinnedRelease = (url) => url?.match(/\/npm\/shadcn-bootstrap@(\d+\.\d+\.\d+[^/]*)\/dist\/registry\/*$/)?.[1] ?? null;

/** Whether release `a` comes before `b`. A pre-release (0.3.0-beta.1) comes before its release. */
export function isOlder(a, b) {
  const parse = (v) => [...v.split("-")[0].split(".").map(Number), v.includes("-") ? 0 : 1];
  const [x, y] = [parse(a), parse(b)];
  const at = x.findIndex((n, i) => n !== y[i]);
  return at >= 0 ? x[at] < y[at] : a.localeCompare(b, "en", { numeric: true }) < 0;
}

/**
 * A project keeps reading the release it was set up with, whichever version of the CLI runs. Says so
 * when that release is older than this one, with the command that moves the project. Never moves it.
 */
export function notePinned(config, flags) {
  const release = pinnedRelease(config?.registry);
  if (flags.registry || !release || !isOlder(release, VERSION)) return;
  warn(`This project reads shadcn-bootstrap ${release}, the release in its settings. This is ${VERSION}. To move it here:`);
  info(`    npx shadcn-bootstrap@${VERSION} init --registry ${registryUrl()}`);
}

const localDir = join(here, "../registry");
const TIMEOUT = 30_000;
const cacheRoot = join(process.env.XDG_CACHE_HOME || join(homedir(), ".cache"), "shadcn-bootstrap");

/** Opens the registry at `url` for a Bootstrap major version (5 or 6). */
export async function openRegistry(url = registryUrl(), major = 6) {
  url = url.replace(/\/+$/, "");
  const local = url === registryUrl() && existsSync(join(localDir, "registry.json"));
  // A registry pinned to a version (jsDelivr's npm URLs) never changes, so cache it for good.
  const pinned = /@\d+\.\d+\.\d+[^/]*\/dist\/registry$/.test(url);
  const cacheDir = join(cacheRoot, sha256(url).slice(0, 16));
  const folder = major === 5 ? "v5/" : "";
  const missing = (path) =>
    new CliError(
      path === "v5/registry.json"
        ? `The registry at ${url} has no components for Bootstrap 5.${url === registryUrl() ? "" : `\n  This version's does: pass --registry ${registryUrl()}`}`
        : `The registry has no ${path} (${url}).`,
    );

  /** Fails unless `text` hashes to `sha` (the manifest's sha256), when the registry gives one. */
  const matches = (text, sha) => !sha || sha256(text) === sha;

  async function read(path, sha) {
    registryPath(path, "a registry file");
    path = folder + path;
    if (local) {
      const file = join(localDir, path);
      if (!existsSync(file)) throw missing(path);
      return readFileSync(file, "utf8");
    }
    const cached = join(cacheDir, path);
    if (pinned && existsSync(cached)) {
      const text = readFileSync(cached, "utf8");
      if (matches(text, sha)) return text;
      // A cached copy that no longer matches is dropped and fetched again.
    }
    let res;
    try {
      res = await fetch(`${url}/${path}`, { signal: AbortSignal.timeout(TIMEOUT) });
    } catch (err) {
      const why = err.name === "TimeoutError" ? `no answer in ${TIMEOUT / 1000}s` : (err.cause?.code ?? err.message);
      throw new CliError(`Could not reach ${url}/${path} (${why}).`);
    }
    if (res.status === 404) throw missing(path);
    if (!res.ok) throw new CliError(`${url}/${path} answered ${res.status} ${res.statusText}.`);
    const text = await res.text();
    if (!matches(text, sha)) throw new CliError(`${url}/${path} doesn't match the sha256 in its manifest. Nothing was written.`);
    if (pinned) {
      try {
        writeText(cached, text);
      } catch {
        // A read-only home folder only costs the cache.
      }
    }
    return text;
  }

  const index = JSON.parse(await read("registry.json"));
  // Before 0.0.8 it was the version alone. init stops at those registries, and list reads them.
  if (index.bootstrap && typeof index.bootstrap === "object") registryBootstrap(index.bootstrap);
  return {
    url,
    major,
    index,
    version: index.version,
    read,
    json: async (path) => JSON.parse(await read(path)),
    /** A component, or what Django projects alone get (django-forms, with a `framework`). */
    component: (name) => [...index.components, ...(index.django ?? [])].find((c) => c.name === name),
    block: (name) => (index.blocks ?? []).find((b) => b.name === name),
    /** For a component only Bootstrap 6 has: what to use instead. */
    unsupported: (name) => index.unsupported?.[name],
  };
}
