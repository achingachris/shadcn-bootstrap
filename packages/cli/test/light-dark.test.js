// init's note on nested color modes: Vite 8 and Next.js 16 rewrite light-dark() in production
// builds, so it names the setting that keeps it, only where it's missing, and never edits the file.
import { describe, expect, it } from "vitest";
import { NEXT, project, read, run } from "./helpers.js";

const pkg = (dependencies, extra = {}) => `${JSON.stringify({ name: "app", private: true, dependencies: { react: "19.2.0", ...dependencies }, ...extra }, null, 2)}\n`;
const vite = (version, config = "export default {}\n") => ({ "package.json": pkg({ vite: version }), "vite.config.ts": config, "src/main.tsx": "" });
const next = (version, extra) => ({ ...NEXT, "package.json": pkg({ next: version }, extra) });
const init = (files, ...flags) => {
  const dir = project(files);
  const result = run(dir, ["init", "-y", "--no-install", ...flags]);
  expect(result.status, result.out).toBe(0);
  return { dir, out: result.out };
};
const NOTE = "a nested data-bs-theme";

describe("init and light-dark() in production builds", () => {
  it.each([[], ["--bootstrap", "5"]])("names cssTarget in a Vite 8 project %s", (...flags) => {
    const { dir, out } = init(vite("^8.0.0"), ...flags);
    expect(out).toContain(NOTE);
    expect(out).toContain(`Add to vite.config.ts: build: { cssTarget: ["chrome123", "firefox120", "safari17.5"] }`);
    expect(read(dir, "vite.config.ts")).toBe("export default {}\n");
  });

  it.each([[], ["--bootstrap", "5"]])("names browserslist in a Next.js 16 project %s", (...flags) => {
    const { dir, out } = init(next("16.0.0"), ...flags);
    expect(out).toContain(`Add to package.json: "browserslist": ["chrome 123", "firefox 120", "safari 17.5"]`);
    expect(read(dir, "package.json")).not.toContain("browserslist");
  });

  it("says it for a version it can't read, and for Turbopack builds on Next.js 15", () => {
    expect(init(vite("latest")).out).toContain(NOTE);
    expect(init(next("latest")).out).toContain(NOTE);
    expect(init(next("15.5.0", { scripts: { build: "next build --turbopack" } })).out).toContain(NOTE);
  });

  it.each([
    ["a project with cssTarget", vite("^8.0.0", `export default { build: { cssTarget: ["chrome123"] } }\n`)],
    ["Vite 7", vite("^7.1.0")],
    ["a project with browserslist", next("16.0.0", { browserslist: ["chrome 123"] })],
    ["a project with .browserslistrc", { ...next("16.0.0"), ".browserslistrc": "chrome 123\n" }],
    ["Next.js 15", next("15.0.0")],
    ["a webpack build", next("16.0.0", { scripts: { build: "next build --webpack" } })],
  ])("says nothing for %s", (_, files) => {
    expect(init(files).out).not.toContain(NOTE);
  });
});
