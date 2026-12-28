// Every variable we add is --sb-<component>-*, so a later Bootstrap can't define the same name.
// The rest are the theme's tokens, Bootstrap's --bs-* and a rule's own --_*.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import postcss from "postcss";
import { expect, test } from "vitest";
import { renderTheme } from "../themes/themes.mjs";

const root = join(import.meta.dirname, "../../..");
const NAME = /(?<![\w-])--[a-z_][\w-]*/gi;

const tokens = new Set();
postcss.parse(renderTheme()).walkDecls(/^--/, (decl) => tokens.add(decl.prop));

test.each(["shadcn-bootstrap.css", "v5/shadcn-bootstrap.css"])("%s: only our own variable names", (file) => {
  const names = new Set();
  postcss.parse(readFileSync(join(root, "dist/css", file), "utf8")).walk((node) => {
    const text = node.type === "decl" ? `${node.prop}: ${node.value}` : node.type === "atrule" ? node.params : "";
    for (const [name] of text.matchAll(NAME)) names.add(name);
  });
  expect(names).toContain("--sb-chart-series-color");
  expect([...names].filter((name) => !/^--(bs-|sb-|_)/.test(name) && !tokens.has(name))).toEqual([]);
});

// Up to 0.0.9 Chart and Code Block had names without the prefix. --chart-1…5 are theme tokens.
test("registry: no chart or code block variable without --sb-", () => {
  const files = readdirSync(join(root, "registry"), { recursive: true }).filter((file) => /\.(html|tsx|ts|css)$/.test(file));
  expect(files.length).toBeGreaterThan(0);
  expect(files.filter((file) => /--(chart-[a-z]|code-block-)/.test(readFileSync(join(root, "registry", file), "utf8")))).toEqual([]);
});
