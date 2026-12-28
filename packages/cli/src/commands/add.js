// add <names…>: components (with their registryDependencies) and blocks. Copies each one's
// sources for the project's framework plus its CSS, @imports the CSS from
// <styles>/components/index.css, and records a hash per file in components.json.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { FRAMEWORKS, blockDirs, bootstrapMajor, fileTypes, readConfig, templatesDir, writeConfig } from "../project.js";
import { addCssImport, installPackages, report, rewriteImports } from "../files.js";
import { notePinned, openRegistry } from "../registry.js";
import { CliError, dim, info, joinPath, ok, readText, registryName, registryPackage, registryPath, sha256, warn, writeText } from "../util.js";

/**
 * Where a component's file goes: CSS to <styles>/components, sources to the components folder.
 * Django templates go to <templates>/ui, and a Python module beside manage.py, where it imports.
 */
export function componentTarget(config, name, file) {
  const base = registryPath(file.path, name).split("/").at(-1);
  if (file.type === "css") return `${config.paths.styles}/components/${base}`;
  if (file.type === "django") return base.endsWith(".py") ? base : `${templatesDir(config)}/ui/${base}`;
  return `${config.paths.components}/${base}`;
}

/**
 * Where a block's file goes: its target (app/login/page.tsx) under the project's source folder, or
 * the folder for block parts (components/). See blockDirs.
 */
export function blockTarget(config, file) {
  const { root, parts } = blockDirs(config);
  const base = registryPath(file.path, "a block file").split("/").at(-1);
  const target = file.target == null ? null : registryPath(file.target, "a block's target");
  if (file.framework === "html") return config.framework === "django" ? `${templatesDir(config)}/${target ?? base}` : (target ?? base);
  if (target) return joinPath(root, target);
  return joinPath(parts, base);
}

/** The npm packages a block's React files import. Its HTML page loads everything from the CDN. */
export const blockPackages = (manifest, source) => (source === "react" ? manifest.dependencies ?? [] : []);

/** Whether a block ships for the project's framework. */
const blockFits = (block, source) => (block.frameworks ?? []).includes(source);

/** The files of a component or block this project uses, each with its destination. */
export async function plan(registry, config, cwd, name) {
  registryName(name);
  const source = FRAMEWORKS[config.framework].source;
  const entry = registry.component(name);
  if (entry) {
    const manifest = await registry.json(`${name}/${name}.json`);
    const files = manifest.files.filter((f) => f.type === "css" || fileTypes(config.framework).includes(f.type));
    return { kind: "component", manifest, files: files.map((f) => ({ ...f, dest: componentTarget(config, name, f) })) };
  }
  const block = registry.block(name);
  if (block) {
    const manifest = await registry.json(`blocks/${name}/${name}.json`);
    const files = manifest.files.filter((f) => f.framework === source);
    if (!files.length) {
      throw new CliError(`${name} isn't available for ${FRAMEWORKS[config.framework].label} yet (it ships for ${block.frameworks.join(", ")}).`);
    }
    return { kind: "block", manifest, files: files.map((f) => ({ ...f, path: `blocks/${name}/${f.path}`, dest: blockTarget(config, f) })) };
  }
  return null;
}

/** Upstream contents as add writes them (imports pointed at the project's folders). */
export async function upstream(registry, config, cwd, file, name) {
  const path = file.path.startsWith("blocks/") ? file.path : `${name}/${file.path}`;
  const text = await registry.read(path, file.sha256);
  return /\.(tsx?|jsx?)$/.test(file.dest) ? rewriteImports(text, file.dest, cwd, config) : text;
}

/**
 * Who wrote each file, from components.json. Blocks share files (app/dashboard/page.tsx,
 * components/app-sidebar.tsx…), so a file can belong to another installed block.
 */
export function owners(config) {
  const map = new Map();
  for (const [name, entry] of Object.entries(config.installed)) {
    for (const [dest, hash] of Object.entries(entry.files ?? {})) map.set(dest, { name, hash });
  }
  return map;
}

/**
 * What writing `contents` to `dest` would do: "new", "same", "ours" (written for this item and
 * unedited), "edited" (written for this item, changed since), "other" (written for another
 * component or block) or "foreign" (there before, not written by the CLI).
 */
function fileState(cwd, dest, contents, recorded, owner) {
  const current = readText(join(cwd, dest));
  if (current == null) return { state: "new" };
  if (current === contents) return { state: "same" };
  const hash = sha256(current);
  if (recorded) return { state: hash === recorded ? "ours" : "edited" };
  if (owner) return { state: "other", owner: owner.name, edited: hash !== owner.hash };
  return { state: "foreign" };
}

function conflictLine(dest, s) {
  if (s.state === "edited") return `${dest} has local changes`;
  if (s.state === "other") return `${dest} belongs to ${s.owner}${s.edited ? ", and has local changes" : ""} (--overwrite gives it to this one)`;
  return `${dest} already exists and wasn't written by shadcn-bootstrap`;
}

/**
 * In a Bootstrap 5 project, stops at names that only exist for Bootstrap 6. Blocks aren't in the
 * Bootstrap 5 registry at all, so a name it doesn't know is looked up in the Bootstrap 6 one.
 */
async function refuseBootstrap6Only(registry, names) {
  const absent = names.filter((n) => !registry.component(n) && !registry.block(n));
  if (!absent.length) return;
  const latest = await openRegistry(registry.url);
  const lines = absent.flatMap((n) => {
    if (registry.unsupported(n)) return `  ${n}: ${registry.unsupported(n)}`;
    return latest.block(n) ? `  ${n}: blocks are built with Bootstrap 6 markup.` : [];
  });
  if (!lines.length) return;
  throw new CliError(`Bootstrap 6 only, and this project uses Bootstrap 5:\n${lines.join("\n")}\n  Nothing was changed.`);
}

const isTemplate = (config) => (file) => file.startsWith(`${templatesDir(config)}/`);

/** What a Django project has to know about the files `add` wrote. */
function djangoNotes(config, work, hadTemplates) {
  const files = work.flatMap((w) => w.files);
  const notes = [];
  if (!hadTemplates && files.some((f) => isTemplate(config)(f.dest))) {
    notes.push(`Django finds these templates when DIRS in settings.py's TEMPLATES has BASE_DIR / "${templatesDir(config)}".`);
  }
  if (work.some((w) => w.name === "django-forms")) {
    notes.push("In a form: from bootstrap_forms import BootstrapFormMixin, then class ContactForm(BootstrapFormMixin, forms.Form).");
  }
  if (files.some((f) => f.type === "page")) {
    notes.push("A block's page is a whole document that links its CSS from the CDN. To use it in your site, move its markup into a template that extends yours.");
  }
  if (notes.length) info();
  for (const note of notes) info(dim(note));
}

export async function add(cwd, names, flags) {
  if (!names.length) throw new CliError(`Name at least one component or block: "npx shadcn-bootstrap add button card".`);
  const config = readConfig(cwd);
  notePinned(config, flags);
  const registry = await openRegistry(flags.registry ?? config.registry, bootstrapMajor(config));
  const source = FRAMEWORKS[config.framework].source;
  const label = FRAMEWORKS[config.framework].label;

  if (registry.major === 5) await refuseBootstrap6Only(registry, names);
  const unknown = names.filter((n) => !registry.component(n) && !registry.block(n));
  if (unknown.length) {
    const all = [...registry.index.components, ...(registry.index.blocks ?? [])].map((c) => c.name);
    const hints = unknown.map((n) => {
      const near = all.filter((a) => a.includes(n) || n.includes(a)).slice(0, 3);
      return `  ${n}${near.length ? dim(` (did you mean ${near.join(", ")}?)`) : ""}`;
    });
    throw new CliError(`Not in the registry:\n${hints.join("\n")}\nRun "npx shadcn-bootstrap list" to see what's there.`);
  }
  const elsewhere = names.map((n) => registry.component(n)).find((c) => c?.framework && c.framework !== config.framework);
  if (elsewhere) throw new CliError(`${elsewhere.name} is for ${FRAMEWORKS[elsewhere.framework]?.label ?? elsewhere.framework} projects, and this one is ${label}.`);
  // Say so before resolving anything, rather than after a "Resolved" line.
  const unfit = names.filter((n) => registry.block(n) && !blockFits(registry.block(n), source));
  if (unfit.length) {
    const lines = unfit.map((n) => `  ${n} ${dim(`(ships for ${registry.block(n).frameworks.join(", ")})`)}`);
    throw new CliError(`Not available for ${label} yet:\n${lines.join("\n")}`);
  }

  // Components in dependency order: each one's registryDependencies before it; blocks last.
  const order = [];
  const visiting = new Set();
  const visit = (n, from) => {
    if (order.includes(n)) return;
    if (visiting.has(n)) throw new CliError(`The registry has a dependency loop at ${n}.`);
    const block = registry.block(n);
    const entry = block ?? registry.component(n);
    if (!entry && registry.unsupported(n)) throw new CliError(`${from} depends on ${n}, which is Bootstrap 6 only. ${registry.unsupported(n)}\n  Nothing was changed.`);
    if (!entry) throw new CliError(`${from} depends on ${n}, which isn't in the registry.`);
    visiting.add(n);
    // A block's HTML page links the whole bundle from the CDN, so it needs no component files.
    (block && source === "html" ? [] : entry.registryDependencies ?? []).forEach((d) => visit(d, n));
    visiting.delete(n);
    order.push(n);
  };
  names.forEach((n) => visit(n));
  const extra = order.filter((n) => !names.includes(n));
  ok(`Resolved ${names.join(", ")}${extra.length ? dim(` (+ ${extra.join(", ")})`) : ""}`);

  // What the project had before: Django's notes are for the first template only.
  const hadTemplates = Object.values(config.installed).some((e) => Object.keys(e.files ?? {}).some(isTemplate(config)));
  const packages = new Set();
  const imported = [];
  const leftOver = [];
  const indexCss = `${config.paths.styles}/components/index.css`;
  const owned = owners(config);
  // Read everything first, so a refusal leaves the project untouched.
  const work = [];
  const conflicts = [];
  for (const name of order) {
    const p = await plan(registry, config, cwd, name);
    const requested = names.includes(name);
    const recorded = { ...config.installed[name]?.files };
    const files = [];
    for (const f of p.files) {
      const contents = await upstream(registry, config, cwd, f, name);
      const owner = owned.get(f.dest);
      const s = fileState(cwd, f.dest, contents, recorded[f.dest], owner?.name === name ? null : owner);
      if (requested && !flags.overwrite && ["edited", "other", "foreign"].includes(s.state)) conflicts.push({ dest: f.dest, s });
      files.push({ ...f, contents, s });
    }
    const deps = p.kind === "block" ? blockPackages(p.manifest, source) : p.manifest.dependencies ?? [];
    for (const dep of deps) registryPackage(dep, name);
    work.push({ name, p, requested, recorded, files, deps });
  }
  if (conflicts.length) {
    const edited = conflicts.some((c) => c.s.state === "edited");
    const hint = edited
      ? `Run "npx shadcn-bootstrap diff" to see your changes, or pass --overwrite to replace ${conflicts.length === 1 ? "it" : "them"}.`
      : `Pass --overwrite to replace ${conflicts.length === 1 ? "it" : "them"}.`;
    throw new CliError(`${conflicts.map((c) => conflictLine(c.dest, c.s)).join(".\n  ")}.\n  ${hint}`);
  }

  for (const { name, p, requested, recorded, files: planned, deps } of work) {
    const previous = config.installed[name];
    if (!planned.length) {
      // Grid in plain HTML: no CSS of its own, and no source for this framework.
      if (requested) info(dim(`  ${name} has nothing to copy for ${label}: Bootstrap's own classes cover it.`));
      continue;
    }
    const files = {};
    let foreign = false;
    for (const f of planned) {
      const { state } = f.s;
      let status;
      if (state === "same") status = "unchanged";
      else if (!flags.overwrite && ["edited", "other", "foreign"].includes(state)) {
        // Only a dependency gets here (a named item would have stopped above): yours stays yours.
        status = state === "edited" ? "kept" : "foreign";
      } else {
        writeText(join(cwd, f.dest), f.contents);
        status = state === "new" ? "created" : "updated";
      }
      report(f.dest, status);
      if (status === "foreign") foreign = true;
      else if (status === "kept") files[f.dest] = recorded[f.dest];
      else files[f.dest] = sha256(f.contents);
      // A file this item now holds is no longer another item's.
      if (f.s.state === "other" && status !== "foreign") {
        const other = config.installed[f.s.owner];
        if (other?.files) delete other.files[f.dest];
        // One that has nothing left here (login-01 after add login-02 --overwrite) isn't installed anymore.
        if (other && !Object.keys(other.files ?? {}).length) {
          delete config.installed[f.s.owner];
          info(dim(`  ${f.s.owner} has no files left here, so it's no longer recorded as installed.`));
        }
      }
      if (f.type === "css" && status !== "foreign" && addCssImport(cwd, indexCss, f.dest)) imported.push(f.dest.split("/").at(-1));
    }
    // Files the item had here and no longer has: another release or Bootstrap version split it differently.
    leftOver.push(...Object.keys(recorded).filter((dest) => !planned.some((f) => f.dest === dest) && existsSync(join(cwd, dest))).map((dest) => ({ name, dest })));
    for (const dep of deps) packages.add(dep);
    // A component whose files were already there from elsewhere (shadcn/ui's button.tsx) isn't ours to record.
    if (foreign && !previous) {
      warn(`${name} isn't recorded as installed. Run "npx shadcn-bootstrap add ${name} --overwrite" to replace the file you have.`);
      continue;
    }
    config.installed[name] = {
      version: registry.version,
      ...(p.kind === "block" ? { type: "block" } : {}),
      // Only components you never named yourself count as dependencies.
      ...(!requested && (!previous || previous.dependency) ? { dependency: true } : {}),
      files: { ...(foreign ? previous.files : {}), ...files },
    };
  }
  writeConfig(cwd, config);
  if (imported.length) ok(`Imported ${imported.join(", ")} from ${indexCss}`);

  for (const { name, dest } of leftOver) warn(`${dest} isn't part of ${name} anymore. Delete it if nothing of yours uses it.`);

  // Bootstrap is pinned to the version the registry was built against; a bare "bootstrap" in a
  // block's dependencies would otherwise install npm's latest, which is Bootstrap 5.
  const pinned = packages.delete("bootstrap") ? [`bootstrap@${registry.index.bootstrap.version}`] : [];
  if (packages.size || pinned.length) {
    info();
    if (pinned.length) installPackages(cwd, pinned, { exact: true, skip: flags.install === false });
    if (packages.size) installPackages(cwd, [...packages], { skip: flags.install === false });
  }
  if (config.framework === "django") return djangoNotes(config, work, hadTemplates);
  const pages = work.flatMap((w) => (w.p.kind === "block" ? w.files.filter((f) => f.type === "page") : []));
  if (!pages.length) return;
  if (config.framework === "react") {
    info();
    info(dim("Blocks are written as Next.js App Router pages. In a Vite app, render the page's default export from your router."));
  }
}
