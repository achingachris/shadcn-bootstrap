// Runs the built CLI (dist/bin) in throwaway projects.
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const root = join(dirname(fileURLToPath(import.meta.url)), "../../..");
export const cli = join(root, "dist/bin/cli.js");

export function write(dir, files) {
  for (const [path, contents] of Object.entries(files)) {
    const file = join(dir, path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, contents);
  }
}

export function run(cwd, args) {
  const res = spawnSync(process.execPath, [cli, ...args, "--cwd", cwd], { encoding: "utf8" });
  return { status: res.status, out: `${res.stdout}${res.stderr}` };
}

export const read = (dir, path) => readFileSync(join(dir, path), "utf8");
export const json = (dir, path) => JSON.parse(read(dir, path));
export const NEXT = {
  "package.json": `{ "name": "next-app", "private": true, "dependencies": { "next": "15.0.0", "react": "19.0.0" } }\n`,
  "tsconfig.json": `{ "compilerOptions": { "paths": { "@/*": ["./*"] } } }\n`,
  "app/layout.tsx": `export default function RootLayout({ children }) {\n  return (\n    <html lang="en">\n      <body>{children}</body>\n    </html>\n  );\n}\n`,
};
export const HTML = { "index.html": `<!doctype html>\n<html lang="en">\n<head>\n</head>\n<body>\n</body>\n</html>\n` };
export const VUE = {
  "package.json": `{ "name": "vue-app", "private": true, "dependencies": { "vue": "3.5.0" } }\n`,
  "src/main.ts": `import { createApp } from "vue";\n`,
};

export function project(files) {
  const dir = mkdtempSync(join(tmpdir(), "sb-cli-"));
  write(dir, files);
  return dir;
}
