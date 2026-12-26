// Copies the components of examples/django-dashboard again, with the CLI as a user would run it:
// init, then add. Run it (npm run example:sync) after a change to one of them, and commit the
// result; packages/cli/test/example.test.js fails while the copies are behind.
//
//   node scripts/sync-example.mjs [folder]
import { spawnSync } from "node:child_process";
import { rmSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const dir = process.argv[2] ?? join(root, "examples/django-dashboard");
const NAMES = ["button", "card", "dialog", "table", "django-forms", "badge", "chart", "pagination", "sidebar", "toast"];

// A fresh start, so a component dropped from the list doesn't stay behind.
for (const path of ["components.json", "bootstrap_forms.py", "templates/ui", "static/css/components", "static/css/tokens.css", "static/css/bridge.css"]) {
  rmSync(join(dir, path), { recursive: true, force: true });
}
for (const args of [["init", "-y", "--framework", "django"], ["add", ...NAMES]]) {
  const { status } = spawnSync(process.execPath, [join(root, "dist/bin/cli.js"), ...args, "--cwd", dir], { stdio: "inherit" });
  if (status !== 0) process.exit(status ?? 1);
}
