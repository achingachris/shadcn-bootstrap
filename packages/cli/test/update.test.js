// A project keeps reading the release in components.json. The CLI names the newer release it is and
// the command that moves the project, and that command and the ones after it update the copies.
import { createHash } from "node:crypto";
import { appendFileSync, cpSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { HTML, json, project, read, root, run } from "./helpers.js";

const { isOlder, registryUrl, VERSION } = await import(join(root, "dist/bin/registry.js"));
const OLD = "0.0.1";
const sha256 = (s) => createHash("sha256").update(s).digest("hex");
const NOTE = "This project reads shadcn-bootstrap";
const MOVE = ["init", "--registry", registryUrl()];

// An older release's registry, where the CLI caches the ones it fetched: this one, with other CSS.
const cache = mkdtempSync(join(tmpdir(), "sb-cache-"));
const before = process.env.XDG_CACHE_HOME;
beforeAll(() => {
  process.env.XDG_CACHE_HOME = cache;
  const dir = join(cache, "shadcn-bootstrap", sha256(registryUrl(OLD)).slice(0, 16));
  cpSync(join(root, "dist/registry"), dir, { recursive: true });
  for (const base of ["", "v5/"]) {
    const edit = (path, change) => writeFileSync(join(dir, base, path), change(readFileSync(join(dir, base, path), "utf8")));
    edit("registry.json", (s) => JSON.stringify({ ...JSON.parse(s), version: OLD }));
    for (const name of ["button", "card"]) {
      edit(`${name}/${name}.css`, (s) => `${s}/* old */\n`);
      const css = readFileSync(join(dir, base, `${name}/${name}.css`), "utf8");
      edit(`${name}/${name}.json`, (s) => {
        const manifest = JSON.parse(s);
        manifest.files.find((f) => f.type === "css").sha256 = sha256(css);
        return JSON.stringify(manifest);
      });
    }
  }
});
afterAll(() => {
  if (before === undefined) delete process.env.XDG_CACHE_HOME;
  else process.env.XDG_CACHE_HOME = before;
});

const oldProject = (major) => {
  const dir = project(HTML);
  const args = ["-y", "--registry", registryUrl(OLD), ...(major === 5 ? ["--bootstrap", "5"] : [])];
  expect(run(dir, ["init", ...args]).status).toBe(0);
  const add = run(dir, ["add", "button", "card"]);
  expect(add.status, add.out).toBe(0);
  return dir;
};

describe("a project on an older release", () => {
  it.each([6, 5])("is told so, moves with the printed command, and gets the changes (Bootstrap %s)", (major) => {
    const dir = oldProject(major);
    expect(read(dir, "css/components/button.css")).toContain("/* old */");
    appendFileSync(join(dir, "css/components/card.css"), "/* mine */\n");

    for (const args of [["diff", "button"], ["add", "button"], ["list"], ["init", "-y"]]) {
      const { out } = run(dir, args);
      expect(out, args[0]).toContain(`${NOTE} ${OLD}`);
      expect(out, args[0]).toContain(`npx shadcn-bootstrap@${VERSION} ${MOVE.join(" ")}`);
    }
    writeFileSync(join(dir, "theme.css"), ":root { --radius: 1rem; }\n");
    expect(run(dir, ["theme", "theme.css", "--stdout"]).out).not.toContain(NOTE);
    expect(run(dir, ["theme", "theme.css"]).out).toContain(`${NOTE} ${OLD}`);
    // Only told: it still reads the old release.
    expect(json(dir, "components.json").registry).toBe(registryUrl(OLD));
    expect(run(dir, ["diff", "button"]).out).toContain(`button matches the registry (${OLD})`);

    const move = run(dir, MOVE);
    expect(move.status, move.out).toBe(0);
    expect(move.out).not.toContain(NOTE);
    expect(move.out).toContain("lists the components that changed");
    expect(json(dir, "components.json").registry).toBe(registryUrl());

    const { out } = run(dir, ["diff"]);
    expect(out).toContain("css/components/button.css (changed in the registry)");
    expect(out).toContain("css/components/card.css (your edits, and changed in the registry)");

    expect(run(dir, ["add", "button"]).status).toBe(0);
    expect(read(dir, "css/components/button.css")).not.toContain("/* old */");
    const refused = run(dir, ["add", "card"]);
    expect(refused.status).toBe(1);
    expect(refused.out).toContain("card.css has local changes");
    expect(run(dir, ["add", "card", "--overwrite"]).status).toBe(0);
    expect(run(dir, ["diff"]).out).toContain("Every installed file matches the registry");
  });

  it("isn't told when --registry names another registry, or when it's on this release", () => {
    const dir = oldProject(6);
    expect(run(dir, ["diff", "--registry", registryUrl()]).out).not.toContain(NOTE);
    const current = project(HTML);
    expect(run(current, ["init", "-y"]).out).not.toContain(NOTE);
    expect(run(current, ["list"]).out).not.toContain(NOTE);
  });
});

describe("isOlder", () => {
  it.each([["0.0.9", "0.2.0"], ["0.2.9", "0.2.10"], ["0.1.0", "0.2.0"], ["0.3.0-beta.1", "0.3.0"], ["0.3.0-beta.2", "0.3.0-beta.10"]])("%s is older than %s", (a, b) => {
    expect(isOlder(a, b)).toBe(true);
    expect(isOlder(b, a)).toBe(false);
    expect(isOlder(a, a)).toBe(false);
  });
});
