// What there is to test in a checkout, read from its built dist/registry.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../../..");
export const PACKAGE = join(ROOT, "packages/ui-tests");

const registry = (root, major) => join(root, "dist/registry", major === 5 ? "v5" : "");
const folders = (dir) => (existsSync(dir) ? readdirSync(dir, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name).sort() : []);

/** Every `*.example.html`, as `6/select/select`, `6/chart/radar`, `5/card/card`. */
export function componentPages(root = ROOT, majors = [6, 5]) {
  const pages = majors.flatMap((major) =>
    folders(registry(root, major)).flatMap((name) =>
      readdirSync(join(registry(root, major), name))
        .filter((file) => file.endsWith(".example.html"))
        .map((file) => `${major}/${name}/${file.replace(".example.html", "")}`),
    ),
  );
  if (!pages.length) throw new Error(`No components in ${root}/dist/registry. Run \`npm run build\` first.`);
  return pages;
}

/** Every plain HTML block page, as `blocks/login-01`. */
export function blockPages(root = ROOT) {
  const dir = join(registry(root, 6), "blocks");
  const pages = folders(dir).filter((name) => existsSync(join(dir, name, "html", `${name}.html`))).map((name) => `blocks/${name}`);
  if (!pages.length) throw new Error(`No blocks in ${dir}. Run \`npm run build\` first.`);
  return pages;
}

export function readExample(root, major, name, file) {
  return readFileSync(join(registry(root, major), name, `${file}.example.html`), "utf8");
}

export function readBlock(root, name) {
  return readFileSync(join(registry(root, 6), "blocks", name, "html", `${name}.html`), "utf8");
}

/** The sections of an example file, `<!-- example: Title -->` by title. */
export function splitExamples(html) {
  const parts = html.split(/<!-- example: (.*?) -->/);
  const sections = [];
  for (let i = 1; i < parts.length; i += 2) sections.push({ title: parts[i], html: parts[i + 1].trim() });
  return sections;
}
