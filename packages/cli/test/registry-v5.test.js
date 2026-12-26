// The Bootstrap 5.3 registry the build writes (dist/registry/v5), and the mistakes that fail the build.
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdtempSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { json, read, root, write } from "./helpers.js";

const registry = join(root, "dist/registry");
const v6 = json(registry, "registry.json");
const v5 = json(registry, "v5/registry.json");
const hash = (algorithm, text, encoding) => createHash(algorithm).update(text).digest(encoding);

describe("dist/registry/v5", () => {
  it("names Bootstrap 5.3 and its CDN files, with their hashes", () => {
    const dir = join(root, "node_modules/bootstrap5");
    const { version } = json(dir, "package.json");
    const { bootstrap } = v5;
    expect(bootstrap.version).toBe(version);
    expect(version).toMatch(/^5\.3\./);
    for (const [url, integrity] of [[bootstrap.css.href, bootstrap.css.integrity], [bootstrap.js.src, bootstrap.js.integrity]]) {
      const [, path] = url.split(`/bootstrap@${version}/`);
      expect(integrity).toBe(`sha384-${hash("sha384", read(dir, path), "base64")}`);
    }
  });

  it("holds every component exactly once, supported or not", () => {
    const names = v5.components.map((c) => c.name);
    expect([...names, ...Object.keys(v5.unsupported)].sort()).toEqual(v6.components.map((c) => c.name).sort());
    expect(Object.values(v5.unsupported).every((hint) => /^[A-Z].*\.$/.test(hint))).toBe(true);
    expect(v5.blocks).toEqual([]);
    for (const c of [...v5.components, ...v5.django]) for (const dep of c.registryDependencies) expect(names).toContain(dep);
  });

  it("ships each file with its hash, and CSS outside cascade layers", () => {
    for (const { name } of [...v5.components, ...v5.django]) {
      for (const file of json(registry, `v5/${name}/${name}.json`).files) {
        expect(file).not.toHaveProperty("shared");
        const text = read(registry, `v5/${name}/${file.path}`);
        expect(hash("sha256", text, "hex"), `${name}/${file.path}`).toBe(file.sha256);
        if (file.type === "css") expect(text, file.path).not.toContain("@layer");
      }
    }
    expect(read(registry, `v5/${v5.styles.bridge}`)).not.toContain("@layer");
    expect(Object.keys(v5.styles.themes)).toEqual(Object.keys(v6.styles.themes));
    expect(read(registry, "v5/lib/utils.ts")).toBe(read(registry, "lib/utils.ts"));
  });
});

describe("dist/css/v5", () => {
  it("reads only --bs-* variables that Bootstrap 5 or the bundle defines", () => {
    const bundle = read(root, "dist/css/v5/shadcn-bootstrap.css");
    const defined = new Set([...`${read(root, "node_modules/bootstrap5/dist/css/bootstrap.css")}${bundle}`.matchAll(/(--bs-[\w-]+)\s*:/g)].map((m) => m[1]));
    const used = [...bundle.matchAll(/var\((--bs-[\w-]+)\)/g)].map((m) => m[1]);
    // The shared Toast partial has a rule for Bootstrap 6's .theme-* classes, which match nothing here.
    expect([...new Set(used)].filter((name) => !defined.has(name) && !name.startsWith("--bs-theme-"))).toEqual([]);
  });
});

describe("build-registry", () => {
  it("reports what's wrong with a Bootstrap 5 component", () => {
    // A copy of the sources without the blocks, and one broken component in place of registry/_v5.
    const dir = mkdtempSync(join(tmpdir(), "sb-registry-"));
    for (const path of ["package.json", "scripts", "packages/css"]) cpSync(join(root, path), join(dir, path), { recursive: true });
    const skip = [join(root, "registry/blocks"), join(root, "registry/_v5")];
    cpSync(join(root, "registry"), join(dir, "registry"), { recursive: true, filter: (from) => !skip.includes(from) });
    symlinkSync(join(root, "node_modules"), join(dir, "node_modules"));
    const files = [
      { path: "alert.example.html", type: "example" },
      { path: "react/alert.tsx", type: "react" },
      { path: "react/alert-title.tsx", type: "react", shared: true },
    ];
    write(dir, {
      "registry/_v5/unsupported.json": JSON.stringify({ alert: "Use card.", nope: "Use alert." }),
      "registry/_v5/_django/django-forms.json": JSON.stringify({ ...json(root, "registry/_v5/_django/django-forms.json"), files: [{ path: "form.html", type: "django" }], registryDependencies: ["alert"] }),
      "registry/_v5/_django/form.html": `{% comment %} class="btn-solid" {% endcomment %}<div class="alert theme-danger">{{ errors }}</div>\n`,
      "registry/_v5/alert/alert.json": JSON.stringify({ ...json(root, "registry/alert/alert.json"), files, registryDependencies: ["select", "missing"], variants: [{ name: "x", classes: "alert theme-info" }] }),
      "registry/_v5/alert/alert.example.html": `<div class="alert md:d-flex d-md-flex" id="btn-outline">Text</div>\n`,
      "registry/_v5/alert/react/alert.tsx": `export const a = <a data-slot="menu-item" className={cn("alert", on ? "btn-solid" : "btn-primary")} />; // menu-divider\n`,
      "registry/alert/react/alert-title.tsx": `export const b = <b className="theme-danger" />;\n`,
      "registry/_v5/alert/react/alert-title.tsx": "export {};\n",
      "registry/_v5/alert/react/extra.ts": "export {};\n",
    });
    const { status, stderr } = spawnSync(process.execPath, [join(dir, "scripts/build-registry.mjs")], { encoding: "utf8" });
    expect(status).toBe(1);
    const errors = stderr.split("\n").filter((l) => l.includes("_v5/"));
    const expected = [
      `alert: registryDependency "select" has no Bootstrap 5 version`,
      `alert: unknown registryDependency "missing"`,
      `alert: "react/alert-title.tsx" is marked "shared" but has its own copy`,
      `alert: react/extra.ts isn't listed in alert.json`,
      `alert: alert.example.html uses .md:d-flex, which only Bootstrap 6 defines`,
      `alert: react/alert.tsx uses .btn-solid, which only Bootstrap 6 defines`,
      `alert: react/alert-title.tsx uses .theme-danger, which only Bootstrap 6 defines`,
      `alert: alert.json variants uses .theme-info, which only Bootstrap 6 defines`,
      `django-forms: form.html uses .theme-danger, which only Bootstrap 6 defines`,
      `unsupported.json: "alert" has a Bootstrap 5 version`,
      `unsupported.json: "nope" isn't a component`,
    ];
    expect(errors, errors.join("\n")).toHaveLength(expected.length);
    for (const message of expected) expect(errors.join("\n")).toContain(message);
    expect(existsSync(join(dir, "dist"))).toBe(false);
    // It compiles every v5 partial, which a busy machine doesn't do in Vitest's 5 seconds.
  }, 30_000);
});
