// What the CLI refuses from a registry and from a project's settings, hashes and the diff format. These import the built CLI (dist/bin): its
// registry module reads the package's version from the package.json two folders up.
import { createHash } from "node:crypto";
import { readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HTML, json, project, read, run } from "./helpers.js";

const bin = join(dirname(fileURLToPath(import.meta.url)), "../../../dist/bin");
const { registryBootstrap, registryName, registryPackage, registryPath, unifiedDiff } = await import(join(bin, "util.js"));
const { add, blockTarget, componentTarget } = await import(join(bin, "commands/add.js"));
const { openRegistry } = await import(join(bin, "registry.js"));

const sha256 = (s) => createHash("sha256").update(s).digest("hex");
const config = { paths: { styles: "styles", components: "components/ui", utils: "lib/utils" } };

describe("registryPath", () => {
  it.each(["app/../../x", "/etc/passwd", "C:/x", "a\\b", "a//b", "./a"])("refuses %j", (p) => {
    expect(() => registryPath(p, "x")).toThrow(/unsafe path/);
  });
});

describe("registryName", () => {
  it("refuses a name that would leave its folder", () => {
    expect(() => registryName("../button")).toThrow(/invalid name/);
  });
});

describe("blockTarget and componentTarget", () => {
  it("refuse a target that climbs out of the project", () => {
    expect(() => blockTarget(config, { path: "html/x.html", framework: "html", target: "../../escaped.html" })).toThrow(/unsafe path/);
    expect(() => blockTarget(config, { path: "react/page.tsx", framework: "react", target: "../app/page.tsx" })).toThrow(/unsafe path/);
    expect(() => componentTarget(config, "button", { path: "react/../../x.tsx", type: "react" })).toThrow(/unsafe path/);
  });
});

describe("registryPackage", () => {
  it.each(["lucide-react", "@tanstack/react-table", "bootstrap@6.0.0-alpha.2", "@popperjs/core@^2.11.8", "zod@latest"])("takes %j", (spec) => {
    expect(registryPackage(spec, "x")).toBe(spec);
  });

  it.each(["x&calc", "x|calc", "x@1&calc", "x@>1", "x y", "x\n", "--global", "-g", "../x", "git+https://e.test/x", "", null])("refuses %j", (spec) => {
    expect(() => registryPackage(spec, "x")).toThrow(/invalid npm package/);
  });
});

describe("registryBootstrap", () => {
  const good = json(bin, "../registry/registry.json").bootstrap;

  it("takes what our registries ship", () => {
    expect(() => registryBootstrap(good)).not.toThrow();
    expect(() => registryBootstrap(json(bin, "../registry/v5/registry.json").bootstrap)).not.toThrow();
  });

  it.each([
    ["version", { version: "6.0.0&calc" }],
    ["version", { version: "latest" }],
    ["css.href", { css: { ...good.css, href: `https://e.test/a.css"><script>` } }],
    ["css.href", { css: { ...good.css, href: "http://e.test/a.css" } }],
    ["css.href", { css: { ...good.css, href: "https://e.test/{%25 load x %}" } }],
    ["css.href", { css: { ...good.css, href: "https://?foo" } }],
    ["css.href", { css: { ...good.css, href: "https:///a.css" } }],
    ["css.integrity", { css: { ...good.css, integrity: `sha384-x" onload="y` } }],
    ["js.src", { js: { ...good.js, src: "javascript:alert(1)" } }],
    ["js.integrity", { js: { ...good.js, integrity: undefined } }],
    ["js.src", { js: undefined }],
  ])("refuses a bad %s: %j", (field, change) => {
    expect(() => registryBootstrap({ ...good, ...change })).toThrow(`invalid bootstrap.${field}`);
  });
});

describe("paths in components.json", () => {
  const settings = (paths) => JSON.stringify({ framework: "html", theme: "zinc", bootstrap: "6.0.0-alpha.2", paths, installed: {} });

  describe.each([["add", "button"], ["init", "--yes"], ["diff"], ["theme", "theme.css"]])("%s", (...args) => {
    it.each(["../outside", "css/../../outside", "/outside", "..\\outside", "C:/outside"])("refuses %j", (styles) => {
      const dir = project({ ...HTML, "theme.css": ":root { --primary: red; }\n", "app/components.json": settings({ styles }), "app/theme.css": ":root { --primary: red; }\n" });
      const before = readdirSync(dir, { recursive: true }).sort();
      const res = run(join(dir, "app"), args.filter(Boolean));
      expect(res.out).toContain("paths.styles is");
      expect(res.status).toBe(1);
      expect(readdirSync(dir, { recursive: true }).sort()).toEqual(before);
    });
  });

  it.each(["components", "utils", "templates"])("checks paths.%s too", (key) => {
    const res = run(project({ "components.json": settings({ styles: "css", [key]: "../outside" }) }), ["add", "button"]);
    expect(res.out).toContain(`paths.${key} is "../outside"`);
  });

  it("takes a folder written with ./", () => {
    const dir = project({ "components.json": settings({ styles: "./css" }) });
    expect(run(dir, ["add", "button"]).status).toBe(0);
    expect(read(dir, "css/components/button.css")).toContain(".btn");
  });
});

it("init ignores an @/* alias that points outside the project", () => {
  const dir = project({
    "app/package.json": `{ "dependencies": { "react": "19.0.0" } }`,
    "app/tsconfig.json": `{ "compilerOptions": { "paths": { "@/*": ["../shared/*"] } } }`,
  });
  expect(run(join(dir, "app"), ["init", "--yes", "--no-install"]).status).toBe(0);
  expect(readdirSync(dir)).toEqual(["app"]);
  expect(json(dir, "app/components.json").paths.styles).toBe("src/styles");
});

describe("openRegistry over the network", () => {
  afterEach(() => vi.unstubAllGlobals());

  const serve = (files) =>
    vi.stubGlobal("fetch", async (url) => {
      const path = url.replace("https://registry.test/r/", "");
      return path in files
        ? new Response(files[path], { status: 200 })
        : new Response("missing", { status: 404, statusText: "Not Found" });
    });

  it("reads a file whose hash matches its manifest", async () => {
    serve({ "registry.json": JSON.stringify({ version: "9.9.9", components: [] }), "a.txt": "hello" });
    const registry = await openRegistry("https://registry.test/r");
    expect(await registry.read("a.txt", sha256("hello"))).toBe("hello");
  });

  it("refuses a file whose hash doesn't match", async () => {
    serve({ "registry.json": JSON.stringify({ version: "9.9.9", components: [] }), "a.txt": "tampered" });
    const registry = await openRegistry("https://registry.test/r");
    await expect(registry.read("a.txt", sha256("hello"))).rejects.toThrow(/doesn't match the sha256/);
  });

  it("refuses a bootstrap entry it can't use", async () => {
    serve({ "registry.json": JSON.stringify({ version: "9.9.9", components: [], bootstrap: { version: "6.0.0&calc" } }) });
    await expect(openRegistry("https://registry.test/r")).rejects.toThrow(/invalid bootstrap\.version/);
  });

  it("opens a registry from before 0.0.8, where bootstrap is a string", async () => {
    serve({ "registry.json": JSON.stringify({ version: "0.0.7", components: [], bootstrap: "^6.0.0-alpha.2" }) });
    expect((await openRegistry("https://registry.test/r")).version).toBe("0.0.7");
  });

  it("add writes nothing when a dependency isn't a package name", async () => {
    serve({
      "registry.json": JSON.stringify({ version: "9.9.9", components: [{ name: "evil" }] }),
      "evil/evil.json": JSON.stringify({ name: "evil", dependencies: ["x&calc"], files: [{ path: "evil.css", type: "css" }] }),
      "evil/evil.css": ".evil {}",
    });
    const dir = project({
      "components.json": JSON.stringify({ framework: "react", registry: "https://registry.test/r", bootstrap: "6.0.0-alpha.2", paths: config.paths, installed: {} }),
    });
    await expect(add(dir, ["evil"], { install: false })).rejects.toThrow(/invalid npm package for evil: "x&calc"/);
    expect(readdirSync(dir)).toEqual(["components.json"]);
  });

  it("refuses an unsafe path before fetching it", async () => {
    const fetch = vi.fn(async () => new Response(JSON.stringify({ version: "9.9.9", components: [] })));
    vi.stubGlobal("fetch", fetch);
    const registry = await openRegistry("https://registry.test/r");
    await expect(registry.read("../../secret")).rejects.toThrow(/unsafe path/);
    expect(fetch).toHaveBeenCalledTimes(1);
  });
});

describe("unifiedDiff", () => {
  it("heads each hunk with its line numbers", () => {
    const out = unifiedDiff("a\nb\nc\n", "a\nB\nc\n", "theirs", "yours").split("\n");
    expect(out).toContain("@@ -1,4 +1,4 @@");
  });

  it("is empty when the texts match", () => {
    expect(unifiedDiff("x", "x", "a", "b")).toBe("");
  });
});
