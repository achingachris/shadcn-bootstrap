// Copies the CLI (packages/cli/src, plain ESM with no dependencies) to dist/bin, the package's
// `bin`. It reads the registry next to it in dist/registry and the version from package.json.
import { chmod, cp, rm } from "node:fs/promises";
import { join } from "node:path";
import { root, dist } from "./lib.mjs";

const out = join(dist, "bin");
await rm(out, { recursive: true, force: true });
await cp(join(root, "packages/cli/src"), out, { recursive: true });
await chmod(join(out, "cli.js"), 0o755);
console.log("✓ dist/bin: shadcn-bootstrap CLI");
