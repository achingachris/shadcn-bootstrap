// `npm run size`: fails when the minified CSS in dist/ is over its gzipped budget (1 KB = 1000
// bytes). Run it after a build. A plain byte count needs no bundler, so no size-limit either.
// Raise a budget only on purpose, in the commit that needs it.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import { dist } from "./lib.mjs";

const BUDGETS = [
  { name: "Bootstrap 6 bundle", kb: 35, files: ["shadcn-bootstrap.min.css"] },
  { name: "Bootstrap 5.3 bundle", kb: 42, files: ["v5/shadcn-bootstrap.min.css"] },
  { name: "Bootstrap 6 tokens + bridge", kb: 4, files: ["tokens.min.css", "bridge.min.css"] },
];

const gzipped = (file) => {
  const path = join(dist, "css", file);
  if (!existsSync(path)) {
    console.error(`✖ ${path} doesn't exist. Run "npm run build:css" first.`);
    process.exit(1);
  }
  return gzipSync(readFileSync(path), { level: 9 }).length;
};

for (const { name, kb, files } of BUDGETS) {
  const size = files.reduce((sum, file) => sum + gzipped(file), 0) / 1000;
  const over = size > kb;
  if (over) process.exitCode = 1;
  console.log(`${over ? "✖" : "✓"} ${name}: ${size.toFixed(1)} KB gzipped, budget ${kb} KB`);
}
