// The 5.3 bridge leaves out Bootstrap 6's variables that nothing on 5.3 reads (V6_ONLY).
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";
import { V6_ONLY } from "../../../scripts/lib.mjs";

const root = join(import.meta.dirname, "../../..");

test("no 5.3 CSS reads a variable its bridge leaves out", () => {
  const css = ["dist/css/v5/shadcn-bootstrap.css", "node_modules/bootstrap5/dist/css/bootstrap.css"].map((file) => readFileSync(join(root, file), "utf8")).join("\n");
  const read = [...css.matchAll(/var\((--[\w-]+)/g)].map(([, name]) => name);
  expect(read).toContain("--bs-btn-input-bg");
  expect([...new Set(read)].filter((name) => V6_ONLY.test(name))).toEqual([]);
});
