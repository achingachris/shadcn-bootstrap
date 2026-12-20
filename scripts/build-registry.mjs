// Validates registry manifests + catalog, compiles each component's CSS on its own,
// and writes dist/registry/ (index, manifests, CSS, examples, sha256 per file).
// Blocks (page layouts built from the components) live in registry/blocks/<name>/ and are
// validated and copied to dist/registry/blocks/<name>/ the same way.
import { readFile, readdir, rm, access } from "node:fs/promises";
import { createHash } from "node:crypto";
import { join } from "node:path";
import Ajv2020 from "ajv/dist/2020.js";
import { root, scssDir, dist, compileScss, write, banner, pkg, hoistCharset } from "./lib.mjs";

const registryDir = join(root, "registry");
const out = join(dist, "registry");
const readJson = async (f) => JSON.parse(await readFile(f, "utf8"));
const sha256 = (s) => createHash("sha256").update(s).digest("hex");
const exists = (f) => access(f).then(() => true, () => false);

const schema = await readJson(join(registryDir, "schema.json"));
const ajv = new Ajv2020({ allErrors: true, strict: false });
ajv.addSchema(schema, "schema");
const validateManifest = ajv.getSchema("schema#/$defs/manifest");
const validateCatalog = ajv.getSchema("schema#/$defs/catalog");
const validateBlock = ajv.getSchema("schema#/$defs/block");

const errors = [];
const fail = (msg) => errors.push(msg);

const catalog = await readJson(join(registryDir, "catalog.json"));
if (!validateCatalog(catalog)) fail(`catalog.json: ${ajv.errorsText(validateCatalog.errors)}`);
const catalogByName = new Map(catalog.components.map((c) => [c.name, c]));

// Folders starting with "_" hold shared files (e.g. _lib/utils.ts), not components; blocks/ holds blocks.
const dirs = (await readdir(registryDir, { withFileTypes: true }))
  .filter((d) => d.isDirectory() && !d.name.startsWith("_") && d.name !== "blocks")
  .map((d) => d.name)
  .sort();
const manifests = [];
for (const name of dirs) {
  const file = join(registryDir, name, `${name}.json`);
  if (!(await exists(file))) { fail(`${name}/: missing ${name}.json`); continue; }
  const m = await readJson(file);
  if (!validateManifest(m)) { fail(`${name}/${name}.json: ${ajv.errorsText(validateManifest.errors)}`); continue; }
  if (m.name !== name) fail(`${name}/${name}.json: name "${m.name}" doesn't match its folder`);
  const entry = catalogByName.get(name);
  if (!entry) fail(`${name}: not in catalog.json`);
  else if (entry.status !== "built") fail(`${name}: has a manifest but catalog.json status is "${entry.status}"`);
  for (const f of m.files) {
    const src = f.type === "css" ? join(scssDir, "components", `_${name}.scss`) : join(registryDir, name, f.path);
    if (!(await exists(src))) fail(`${name}: file "${f.path}" has no source (${src.replace(root + "/", "")})`);
  }
  manifests.push(m);
}
for (const m of manifests) {
  for (const dep of m.registryDependencies) if (!dirs.includes(dep)) fail(`${m.name}: unknown registryDependency "${dep}"`);
}
for (const c of catalog.components) {
  if (c.status === "built" && !dirs.includes(c.name)) fail(`catalog.json: "${c.name}" is marked built but has no registry folder`);
}

// Blocks: registry/blocks/<name>/<name>.json, listed in catalog.json `blocks`.
const blocksDir = join(registryDir, "blocks");
const blockDirs = (await exists(blocksDir))
  ? (await readdir(blocksDir, { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name).sort()
  : [];
const blockCatalog = new Map((catalog.blocks ?? []).map((b) => [b.name, b]));
const blocks = [];
for (const name of blockDirs) {
  const file = join(blocksDir, name, `${name}.json`);
  if (!(await exists(file))) { fail(`blocks/${name}/: missing ${name}.json`); continue; }
  const b = await readJson(file);
  if (!validateBlock(b)) { fail(`blocks/${name}/${name}.json: ${ajv.errorsText(validateBlock.errors)}`); continue; }
  if (b.name !== name) fail(`blocks/${name}/${name}.json: name "${b.name}" doesn't match its folder`);
  const entry = blockCatalog.get(name);
  if (!entry) fail(`blocks/${name}: not in catalog.json blocks`);
  for (const f of b.files) {
    if (!(await exists(join(blocksDir, name, f.path)))) fail(`blocks/${name}: file "${f.path}" is missing`);
    if (entry && entry.frameworks[f.framework] !== "built") fail(`blocks/${name}: has ${f.framework} files but catalog.json says ${f.framework} is "${entry.frameworks[f.framework]}"`);
  }
  for (const dep of b.registryDependencies) if (!dirs.includes(dep)) fail(`blocks/${name}: unknown registryDependency "${dep}"`);
  blocks.push(b);
}
for (const b of catalog.blocks ?? []) {
  const built = Object.entries(b.frameworks).filter(([, s]) => s === "built").map(([f]) => f);
  if (built.length && !blockDirs.includes(b.name)) fail(`catalog.json: block "${b.name}" is marked built for ${built.join(", ")} but has no folder`);
}

if (errors.length) {
  console.error(`✗ Registry validation failed:\n  - ${errors.join("\n  - ")}`);
  process.exit(1);
}

await rm(out, { recursive: true, force: true });
const index = [];
for (const m of manifests) {
  const files = [];
  for (const f of m.files) {
    let contents;
    if (f.type === "css") {
      contents = hoistCharset(banner + compileScss(`@use "layers";\n@use "components/${m.name}";`).css + "\n");
    } else {
      contents = await readFile(join(registryDir, m.name, f.path), "utf8");
    }
    await write(join(out, m.name, f.path), contents);
    files.push({ ...f, sha256: sha256(contents) });
  }
  const manifest = { ...m, files };
  delete manifest.$schema;
  await write(join(out, m.name, `${m.name}.json`), JSON.stringify(manifest, null, 2) + "\n");
  index.push({
    name: m.name,
    title: m.title,
    description: m.description,
    tier: m.tier,
    frameworks: [...new Set(m.files.map((f) => f.type).filter((t) => ["react", "vue", "angular"].includes(t)))],
    registryDependencies: m.registryDependencies,
  });
}

const blockIndex = [];
for (const b of blocks) {
  const files = [];
  for (const f of b.files) {
    let contents = await readFile(join(blocksDir, b.name, f.path), "utf8");
    // An HTML page links shadcn-bootstrap from the CDN: pin it to the version it ships in.
    if (f.framework === "html") contents = contents.replace(/shadcn-bootstrap@\d+\.\d+\.\d+/g, `shadcn-bootstrap@${pkg.version}`);
    await write(join(out, "blocks", b.name, f.path), contents);
    files.push({ ...f, sha256: sha256(contents) });
  }
  const manifest = { ...b, files };
  delete manifest.$schema;
  await write(join(out, "blocks", b.name, `${b.name}.json`), JSON.stringify(manifest, null, 2) + "\n");
  blockIndex.push({
    name: b.name,
    title: b.title,
    description: b.description,
    categories: b.categories,
    frameworks: [...new Set(b.files.map((f) => f.framework))],
    registryDependencies: b.registryDependencies,
  });
}

// What `init` copies: tokens (one file per base color; zinc is tokens.css) and the bridge, from
// dist/css (build-css runs first). Plus Bootstrap's CDN files with SRI, for plain HTML projects.
const cssDir = join(dist, "css");
const stripMap = (css) => css.replace(/\n?\/\*# sourceMappingURL=[^*]+\*\/\s*$/, "\n");
const styles = { bridge: "styles/bridge.css", themes: {} };
await write(join(out, styles.bridge), stripMap(await readFile(join(cssDir, "bridge.css"), "utf8")));
for (const file of (await readdir(join(cssDir, "themes"))).filter((f) => /^[a-z]+\.css$/.test(f)).sort()) {
  const base = file.replace(/\.css$/, "");
  styles.themes[base] = `styles/themes/${file}`;
  await write(join(out, styles.themes[base]), stripMap(await readFile(join(cssDir, "themes", file), "utf8")));
}
const bootstrapDir = join(root, "node_modules/bootstrap");
const bootstrapVersion = (await readJson(join(bootstrapDir, "package.json"))).version;
const sri = async (f) => `sha384-${createHash("sha384").update(await readFile(join(bootstrapDir, f))).digest("base64")}`;
const bsCdn = (f) => `https://cdn.jsdelivr.net/npm/bootstrap@${bootstrapVersion}/${f}`;
const bootstrapInfo = {
  version: bootstrapVersion,
  css: { href: bsCdn("dist/css/bootstrap.min.css"), integrity: await sri("dist/css/bootstrap.min.css") },
  js: { src: bsCdn("dist/js/bootstrap.bundle.min.js"), integrity: await sri("dist/js/bootstrap.bundle.min.js") },
};

// Shared helpers the React and Vue components import from "@/lib/utils".
const libSource = await readFile(join(registryDir, "_lib/utils.ts"), "utf8");
await write(join(out, "lib/utils.ts"), libSource);

await write(
  join(out, "registry.json"),
  JSON.stringify(
    {
      name: "shadcn-bootstrap",
      version: pkg.version,
      bootstrap: bootstrapInfo,
      styles,
      lib: [{ path: "lib/utils.ts", sha256: sha256(libSource), frameworks: ["react", "vue"] }],
      components: index,
      blocks: blockIndex,
    },
    null,
    2,
  ) + "\n",
);
await write(join(out, "catalog.json"), JSON.stringify(catalog, null, 2) + "\n");
await write(join(out, "schema.json"), JSON.stringify(schema, null, 2) + "\n");
console.log(`✓ dist/registry: ${index.length} components (catalog: ${catalog.components.length}), ${blockIndex.length} blocks (catalog: ${catalog.blocks?.length ?? 0})`);
