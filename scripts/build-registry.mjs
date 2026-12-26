// Validates registry manifests + catalog, compiles each component's CSS on its own,
// and writes dist/registry/ (index, manifests, CSS, examples, sha256 per file).
// Blocks (page layouts built from the components) live in registry/blocks/<name>/ and are
// validated and copied to dist/registry/blocks/<name>/ the same way.
// The Bootstrap 5.3 versions of the components live in registry/_v5/<name>/ and go to
// dist/registry/v5/, a registry of its own with the same shape.
// What Django projects get beyond a component's template (registry/_django/) goes along with them.
import { readFile, readdir, rm, access } from "node:fs/promises";
import { createHash } from "node:crypto";
import { join } from "node:path";
import Ajv2020 from "ajv/dist/2020.js";
import postcss from "postcss";
import { root, scssDir, dist, compileScss, compileV5Bridge, compileV5Component, write, banner, bannerV5, pkg, hoistCharset } from "./lib.mjs";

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
const validateDjango = ajv.getSchema("schema#/$defs/django");

const errors = [];
const fail = (msg) => errors.push(msg);

const catalog = await readJson(join(registryDir, "catalog.json"));
if (!validateCatalog(catalog)) fail(`catalog.json: ${ajv.errorsText(validateCatalog.errors)}`);
const catalogByName = new Map(catalog.components.map((c) => [c.name, c]));

// Where a component's sources are, for Bootstrap 6 and for 5.3. A v5 file marked `shared` is the
// Bootstrap 6 file, used as it is.
const sources = {
  6: { dir: registryDir, scss: join(scssDir, "components") },
  5: { dir: join(registryDir, "_v5"), scss: join(scssDir, "v5/components") },
};
const DJANGO = "django-forms";
const folderOf = (name) => (name === DJANGO ? "_django" : name);
const sourceOf = (major, name, f) => {
  const { dir, scss } = sources[f.shared ? 6 : major];
  return f.type === "css" ? join(scss, `_${name}.scss`) : join(dir, folderOf(name), f.path);
};

/** Reads and validates every manifest in a folder of components. */
async function readManifests(major) {
  const { dir } = sources[major];
  const where = major === 5 ? "_v5/" : "";
  // Folders starting with "_" hold shared files (e.g. _lib/utils.ts), not components; blocks/ holds blocks.
  const names = (await readdir(dir, { withFileTypes: true }))
    .filter((d) => d.isDirectory() && !d.name.startsWith("_") && d.name !== "blocks")
    .map((d) => d.name)
    .sort();
  const list = [];
  for (const name of [...names, DJANGO]) {
    const file = join(dir, folderOf(name), `${name}.json`);
    if (!(await exists(file))) { fail(`${where}${folderOf(name)}/: missing ${name}.json`); continue; }
    const m = await readJson(file);
    const validate = name === DJANGO ? validateDjango : validateManifest;
    if (!validate(m)) { fail(`${where}${folderOf(name)}/${name}.json: ${ajv.errorsText(validate.errors)}`); continue; }
    if (m.name !== name) fail(`${where}${folderOf(name)}/${name}.json: name "${m.name}" doesn't match its folder`);
    const entry = catalogByName.get(name);
    if (name === DJANGO) {
      if (entry) fail(`catalog.json: "${name}" is registry/_django's name, so a component can't have it`);
    } else if (!entry) fail(`${where}${name}: not in catalog.json`);
    else if (entry.status !== "built") fail(`${where}${name}: has a manifest but catalog.json status is "${entry.status}"`);
    for (const f of m.files) {
      if (f.shared && major === 6) fail(`${name}: file "${f.path}" is marked "shared", which only registry/_v5 manifests use`);
      const src = sourceOf(major, name, f);
      if (!(await exists(src))) fail(`${where}${name}: file "${f.path}" has no source (${src.replace(root + "/", "")})`);
    }
    list.push(m);
  }
  for (const m of list) {
    for (const dep of m.registryDependencies) {
      if (names.includes(dep)) continue;
      fail(`${where}${m.name}: ${major === 5 && dirs.includes(dep) ? `registryDependency "${dep}" has no Bootstrap 5 version (registry/_v5/${dep}/)` : `unknown registryDependency "${dep}"`}`);
    }
  }
  return { names, list };
}

const { names: dirs, list: manifests } = await readManifests(6);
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

/** A component's file as it ships: compiled CSS, or the source as it is. */
async function render(major, m, f) {
  if (f.type !== "css") return readFile(sourceOf(major, m.name, f), "utf8");
  const css = major === 5
    ? bannerV5 + compileV5Component(m.name, { shared: f.shared })
    : banner + compileScss(`@use "layers";\n@use "components/${m.name}";`).css;
  return hoistCharset(css + "\n");
}

const v5 = await checkV5();

if (errors.length) {
  console.error(`✗ Registry validation failed:\n  - ${errors.join("\n  - ")}`);
  process.exit(1);
}

/** Writes the components' files and manifests into `to`, and returns their index entries. */
async function writeComponents(list, to, contentsOf) {
  const entries = [];
  for (const m of list) {
    const files = [];
    for (const { shared, ...f } of m.files) {
      const contents = await contentsOf(m, { shared, ...f });
      await write(join(to, m.name, f.path), contents);
      files.push({ ...f, sha256: sha256(contents) });
    }
    const manifest = { ...m, files };
    delete manifest.$schema;
    await write(join(to, m.name, `${m.name}.json`), JSON.stringify(manifest, null, 2) + "\n");
    entries.push({
      name: m.name,
      title: m.title,
      description: m.description,
      tier: m.tier,
      ...(m.framework ? { framework: m.framework } : {}),
      frameworks: [...new Set(m.files.map((f) => f.type).filter((t) => t === "react" || t === "django"))],
      registryDependencies: m.registryDependencies,
    });
  }
  // The Django entry apart: every other framework's list is the components.
  return { components: entries.filter((e) => !e.framework), django: entries.filter((e) => e.framework === "django") };
}

await rm(out, { recursive: true, force: true });
const index = await writeComponents(manifests, out, (m, f) => render(6, m, f));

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

// Shared helpers the React components import from "@/lib/utils".
const libSource = await readFile(join(registryDir, "_lib/utils.ts"), "utf8");
const cssDir = join(dist, "css");
const stripMap = (css) => css.replace(/\n?\/\*# sourceMappingURL=[^*]+\*\/\s*$/, "\n");

/** Bootstrap's version and its CDN files with SRI, for plain HTML projects. */
async function bootstrapInfo(pkgName) {
  const dir = join(root, "node_modules", pkgName);
  const { version } = await readJson(join(dir, "package.json"));
  const cdn = (f) => `https://cdn.jsdelivr.net/npm/bootstrap@${version}/${f}`;
  const sri = async (f) => `sha384-${createHash("sha384").update(await readFile(join(dir, f))).digest("base64")}`;
  const [css, js] = ["dist/css/bootstrap.min.css", "dist/js/bootstrap.bundle.min.js"];
  return { version, css: { href: cdn(css), integrity: await sri(css) }, js: { src: cdn(js), integrity: await sri(js) } };
}

/**
 * Writes registry.json and what `init` copies: the tokens (one file per base color; zinc is
 * tokens.css) and the bridge, from dist/css (build-css runs first), and lib/utils.ts.
 */
async function writeRegistry(to, { bootstrap, bridge, header, ...contents }) {
  const styles = { bridge: "styles/bridge.css", themes: {} };
  await write(join(to, styles.bridge), bridge);
  for (const file of (await readdir(join(cssDir, "themes"))).filter((f) => /^[a-z]+\.css$/.test(f)).sort()) {
    const base = file.replace(/\.css$/, "");
    styles.themes[base] = `styles/themes/${file}`;
    await write(join(to, styles.themes[base]), stripMap(await readFile(join(cssDir, "themes", file), "utf8")).replace(banner, header));
  }
  await write(join(to, "lib/utils.ts"), libSource);
  const registry = {
    name: "shadcn-bootstrap",
    version: pkg.version,
    bootstrap: await bootstrapInfo(bootstrap),
    styles,
    lib: [{ path: "lib/utils.ts", sha256: sha256(libSource), frameworks: ["react"] }],
    ...contents,
  };
  await write(join(to, "registry.json"), JSON.stringify(registry, null, 2) + "\n");
}

await writeRegistry(out, {
  bootstrap: "bootstrap",
  bridge: stripMap(await readFile(join(cssDir, "bridge.css"), "utf8")),
  header: banner,
  ...index,
  blocks: blockIndex,
});
const outV5 = join(out, "v5");
await writeRegistry(outV5, {
  bootstrap: "bootstrap5",
  bridge: hoistCharset(`${bannerV5}${v5.bridge}\n`),
  header: bannerV5,
  ...(await writeComponents(v5.manifests, outV5, (m, f) => v5.contents.get(`${m.name}/${f.path}`))),
  blocks: [],
  unsupported: v5.unsupported,
});
await write(join(out, "catalog.json"), JSON.stringify(catalog, null, 2) + "\n");
await write(join(out, "schema.json"), JSON.stringify(schema, null, 2) + "\n");
console.log(`✓ dist/registry: ${index.components.length} components (catalog: ${catalog.components.length}), ${blockIndex.length} blocks (catalog: ${catalog.blocks?.length ?? 0})`);
console.log(`✓ dist/registry/v5: ${v5.manifests.length - 1} components, ${Object.keys(v5.unsupported).length} for Bootstrap 6 only`);

/**
 * Validates registry/_v5 and renders its files, so a mistake is reported before anything is
 * written. A class that only Bootstrap 6 defines does nothing in a Bootstrap 5 project, so
 * markup that uses one fails.
 */
async function checkV5() {
  const { names, list } = await readManifests(5);
  const contents = new Map();
  const styled = [compileV5Bridge()];
  for (const m of list) {
    const listed = new Set(m.files.map((f) => f.path));
    const onDisk = (await readdir(join(sources[5].dir, folderOf(m.name)), { recursive: true, withFileTypes: true }))
      .filter((e) => e.isFile())
      .map((e) => join(e.parentPath, e.name).slice(join(sources[5].dir, folderOf(m.name)).length + 1).split("\\").join("/"));
    for (const path of onDisk) {
      if (path === `${m.name}.json`) continue;
      if (!listed.has(path)) fail(`_v5/${m.name}: ${path} isn't listed in ${m.name}.json`);
      else if (m.files.find((f) => f.path === path).shared) fail(`_v5/${m.name}: "${path}" is marked "shared" but has its own copy in registry/_v5/${folderOf(m.name)}/`);
    }
    for (const f of m.files) {
      if (!(await exists(sourceOf(5, m.name, f)))) continue; // reported by readManifests
      try {
        const text = await render(5, m, f);
        contents.set(`${m.name}/${f.path}`, text);
        if (f.type === "css") styled.push(text);
      } catch (err) {
        fail(`_v5/${m.name}: ${f.path} doesn't compile: ${err.message}`);
      }
    }
  }

  const bootstrapCss = (pkgName) => readFile(join(root, "node_modules", pkgName, "dist/css/bootstrap.css"), "utf8");
  const works = classesIn([await bootstrapCss("bootstrap5"), ...styled]);
  const onlyV6 = new Set([...classesIn([await bootstrapCss("bootstrap")])].filter((c) => !works.has(c)));
  for (const m of list) {
    const markup = m.files.filter((f) => f.type !== "css").map((f) => [f.path, classNames(contents.get(`${m.name}/${f.path}`) ?? "")]);
    markup.push([`${m.name}.json variants`, (m.variants ?? []).flatMap((v) => v.classes.split(/\s+/))]);
    for (const [where, classes] of markup) {
      const bad = [...new Set(classes)].filter((c) => onlyV6.has(c));
      if (bad.length) {
        fail(`_v5/${m.name}: ${where} uses ${bad.map((c) => `.${c}`).join(", ")}, which only Bootstrap 6 defines. Use Bootstrap 5's class, or style ${bad.length === 1 ? "it" : "them"} in packages/css/scss/v5/components/`);
      }
    }
  }

  const hints = await readJson(join(sources[5].dir, "unsupported.json"));
  for (const name of Object.keys(hints)) {
    if (names.includes(name)) fail(`_v5/unsupported.json: "${name}" has a Bootstrap 5 version, so remove its hint`);
    else if (!dirs.includes(name)) fail(`_v5/unsupported.json: "${name}" isn't a component`);
  }
  const unsupported = Object.fromEntries(dirs.filter((n) => !names.includes(n)).map((n) => [n, hints[n] ?? "It has no Bootstrap 5 version yet."]));
  return { manifests: list, contents, bridge: styled[0], unsupported };
}

/** Every class name in the selectors of some stylesheets. */
function classesIn(sheets) {
  const found = new Set();
  for (const css of sheets) {
    postcss.parse(css).walkRules((rule) => {
      for (const [, name] of rule.selector.matchAll(/\.((?:\\.|[\w-])+)/g)) found.add(name.replace(/\\(.)/g, "$1"));
    });
  }
  return found;
}

/**
 * The class names a source writes out. In class="…", className="…" and cn("…") that is
 * every word. In any other JavaScript string (variant maps,
 * conditionals) only words with a "-" or ":" are taken, since "menu" may be a role. Other
 * attributes and data-* values, which often share a class's name, are skipped.
 */
function classNames(source) {
  const code = source.replace(/<!--[\s\S]*?-->|\{% comment %\}[\s\S]*?\{% endcomment %\}|\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, "");
  const found = [];
  for (const m of code.matchAll(/"([^"]*)"|'([^'\n]*)'|`([^`"'\n]*)`/g)) {
    const before = code.slice(Math.max(0, m.index - 60), m.index);
    const attribute = before.match(/([\w:.\][-]+)=\{?$/)?.[1] ?? before.match(/([\w-]+)["']?:\s*$/)?.[1];
    const isClass = /^(class|className)$/.test(attribute) || /\bcn\(\s*$/.test(before);
    if (!isClass && (/=\{?$/.test(before) || /^(data|aria|role|id|selector)\b/.test(attribute))) continue;
    const words = (m[1] ?? m[2] ?? m[3]).split(/\s+/).map((w) => w.replace(/^\W+|\W+$/g, ""));
    found.push(...words.filter((w) => w && (isClass || /[-:]/.test(w))));
  }
  return found;
}
