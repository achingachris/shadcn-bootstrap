// Registry paths, hashes and the diff format. These import the built CLI (dist/bin): its
// registry module reads the package's version from the package.json two folders up.
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it, vi } from "vitest";

const bin = join(dirname(fileURLToPath(import.meta.url)), "../../../dist/bin");
const { registryName, registryPath, unifiedDiff } = await import(join(bin, "util.js"));
const { blockTarget, componentTarget } = await import(join(bin, "commands/add.js"));
const { openRegistry } = await import(join(bin, "registry.js"));

const sha256 = (s) => createHash("sha256").update(s).digest("hex");
const config = { paths: { styles: "styles", components: "components/ui", utils: "lib/utils" } };

describe("registryPath", () => {
  it("accepts relative paths", () => {
    expect(registryPath("blocks/login-01/react/page.tsx", "x")).toBe("blocks/login-01/react/page.tsx");
  });

  it.each(["../escaped.html", "app/../../x", "/etc/passwd", "C:/x", "a\\b", "a//b", "./a", ""])("refuses %j", (p) => {
    expect(() => registryPath(p, "x")).toThrow(/unsafe path/);
  });
});

describe("registryName", () => {
  it("refuses a name that would leave its folder", () => {
    expect(registryName("button-group")).toBe("button-group");
    expect(() => registryName("../button")).toThrow(/invalid name/);
  });
});

describe("blockTarget and componentTarget", () => {
  it("place files under the project", () => {
    expect(blockTarget(config, { path: "react/page.tsx", framework: "react", target: "app/login/page.tsx" })).toBe("app/login/page.tsx");
    expect(blockTarget(config, { path: "html/login-01.html", framework: "html", target: "login.html" })).toBe("login.html");
    expect(componentTarget(config, "button", { path: "vue/Button.vue", type: "vue" })).toBe("components/ui/button/Button.vue");
  });

  it("refuse a target that climbs out of the project", () => {
    expect(() => blockTarget(config, { path: "html/x.html", framework: "html", target: "../../escaped.html" })).toThrow(/unsafe path/);
    expect(() => blockTarget(config, { path: "react/page.tsx", framework: "react", target: "../app/page.tsx" })).toThrow(/unsafe path/);
    expect(() => componentTarget(config, "button", { path: "react/../../x.tsx", type: "react" })).toThrow(/unsafe path/);
  });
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

  it("refuses an unsafe path before fetching it", async () => {
    const fetch = vi.fn(async () => new Response(JSON.stringify({ version: "9.9.9", components: [] })));
    vi.stubGlobal("fetch", fetch);
    const registry = await openRegistry("https://registry.test/r");
    await expect(registry.read("../../secret")).rejects.toThrow(/unsafe path/);
    expect(fetch).toHaveBeenCalledTimes(1);
  });
});

describe("unifiedDiff", () => {
  it("prints removals before additions, as git does", () => {
    const out = unifiedDiff("a\nb\nc\n", "a\nB\nc\n", "theirs", "yours").split("\n");
    expect(out.indexOf("-b")).toBeLessThan(out.indexOf("+B"));
    expect(out).toContain("@@ -1,4 +1,4 @@");
  });

  it("is empty when the texts match", () => {
    expect(unifiedDiff("x", "x", "a", "b")).toBe("");
  });
});
