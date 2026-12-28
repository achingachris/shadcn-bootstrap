// examples/django-dashboard holds copies made with the CLI; they shouldn't fall behind the sources.
import { readFileSync, readdirSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { join } from "node:path";
import { expect, it } from "vitest";
import { json, project, read, root } from "./helpers.js";

it("has the current components in examples/django-dashboard", () => {
  const example = join(root, "examples/django-dashboard");
  const dir = project({ "manage.py": "" });
  const { status, stdout, stderr } = spawnSync(process.execPath, [join(root, "scripts/sync-example.mjs"), dir], { encoding: "utf8" });
  expect(status, `${stdout}${stderr}`).toBe(0);

  const { installed, files } = json(dir, "components.json");
  const paths = [...Object.keys(files), ...Object.values(installed).flatMap((entry) => Object.keys(entry.files))];
  expect(paths).toContain("templates/ui/dialog.html");
  // A release changes the version in the banners; the next sync brings it along.
  const contents = (from, path) => readFileSync(join(from, path), "utf8").replace(/shadcn-bootstrap v?\d+\.\d+\.\d+\S*/g, "");
  const behind = paths.filter((path) => contents(example, path) !== contents(dir, path));
  expect(behind, "Run npm run build and npm run example:sync").toEqual([]);
  expect(readdirSync(join(example, "templates/ui")).sort()).toEqual(readdirSync(join(dir, "templates/ui")).sort());

  // The page loads the Bootstrap this registry was built with.
  const { bootstrap } = json(root, "dist/registry/registry.json");
  const base = read(example, "templates/base.html");
  for (const part of [bootstrap.css.href, bootstrap.css.integrity, bootstrap.js.src, bootstrap.js.integrity]) expect(base).toContain(part);
  rmSync(dir, { recursive: true, force: true });
}, 30_000);
