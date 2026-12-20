// Reads the registry: the copy inside this package when components.json points at this
// version's jsDelivr URL (no network), otherwise the URL itself, cached on disk.
import { existsSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { CliError, registryPath, sha256, writeText } from "./util.js";

const here = fileURLToPath(new URL(".", import.meta.url));
const pkg = JSON.parse(readFileSync(join(here, "../../package.json"), "utf8"));

export const VERSION = pkg.version;
export const registryUrl = (version = VERSION) => `https://cdn.jsdelivr.net/npm/shadcn-bootstrap@${version}/dist/registry`;

const localDir = join(here, "../registry");
const TIMEOUT = 30_000;
const cacheRoot = join(process.env.XDG_CACHE_HOME || join(homedir(), ".cache"), "shadcn-bootstrap");

export async function openRegistry(url = registryUrl()) {
  url = url.replace(/\/+$/, "");
  const local = url === registryUrl() && existsSync(join(localDir, "registry.json"));
  // A registry pinned to a version (jsDelivr's npm URLs) never changes, so cache it for good.
  const pinned = /@\d+\.\d+\.\d+[^/]*\/dist\/registry$/.test(url);
  const cacheDir = join(cacheRoot, sha256(url).slice(0, 16));

  /** Fails unless `text` hashes to `sha` (the manifest's sha256), when the registry gives one. */
  const matches = (text, sha) => !sha || sha256(text) === sha;

  async function read(path, sha) {
    registryPath(path, "a registry file");
    if (local) {
      const file = join(localDir, path);
      if (!existsSync(file)) throw new CliError(`The registry has no ${path}.`);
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
    if (res.status === 404) throw new CliError(`The registry has no ${path} (${url}).`);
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
  return {
    url,
    index,
    version: index.version,
    read,
    json: async (path) => JSON.parse(await read(path)),
    component: (name) => index.components.find((c) => c.name === name),
    block: (name) => (index.blocks ?? []).find((b) => b.name === name),
  };
}
