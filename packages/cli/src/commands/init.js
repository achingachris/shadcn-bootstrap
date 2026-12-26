// init: detect the framework, settle the Bootstrap version (6, or 5.3 with --bootstrap 5), write
// components.json, copy tokens.css, bridge.css, an empty components/index.css and (React)
// lib/utils.ts, install Bootstrap and wire it all into the app's entry file. In Django, print the
// tags for the base template: the CLI never edits a template.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { installPackages, placeFile, report, rewriteImports } from "../files.js";
import {
  CONFIG, FRAMEWORKS, OWN_CONFIG, RETIRED, aliasRoot, bootstrapMajor, checkFramework, configFile, defaultPaths, detectFramework, findBootstrap5, isDjango,
  lightDarkSetting, readConfig, usesTypeScript, writeConfig,
} from "../project.js";
import { notePinned, openRegistry, registryUrl } from "../registry.js";
import { CliError, ask, bold, dim, info, joinPath, ok, readJson, readText, relImport, sha256, warn } from "../util.js";
import { wire } from "../wire.js";

const INDEX_HEADER = "/* Component styles. shadcn-bootstrap add appends an @import here for each component. */\n";

// What Bootstrap 5's JavaScript needs besides bootstrap itself: Popper, and types (it ships none).
const POPPER = "@popperjs/core@^2.11.8";
const TYPES = "@types/bootstrap@^5.2.10";

/** The Bootstrap major version to set up: the flag, the one the project was set up with, or 6. */
function chooseBootstrap(cwd, framework, existing, flags) {
  const current = existing ? bootstrapMajor(existing) : null;
  const wanted = flags.bootstrap ? Number(flags.bootstrap) : current;
  if (!wanted) {
    const found = findBootstrap5(cwd, framework);
    if (!found) return 6;
    throw new CliError(
      `${found}. Say which version to set up:\n` +
        `  npx shadcn-bootstrap init --bootstrap 5   ${dim("components for Bootstrap 5.3")}\n` +
        `  npx shadcn-bootstrap init --bootstrap 6   ${dim("moves the project to Bootstrap 6")}\n` +
        `  Nothing was changed.`,
    );
  }
  if (current && wanted !== current && !flags.overwrite) {
    throw new CliError(
      `This project is set up for Bootstrap ${current}. Switching to Bootstrap ${wanted} replaces the files init copied, edited or not.\n` +
        `  Pass --overwrite to do it. Nothing was changed.`,
    );
  }
  return wanted;
}

/** After a switch: what to copy again, and what the other Bootstrap version doesn't have. */
function reportSwitch(cwd, registry, { installed, paths }) {
  const index = joinPath(paths.styles, "components/index.css");
  const names = Object.keys(installed);
  const again = names.filter((n) => registry.component(n) || registry.block(n));
  const gone = names.filter((n) => !again.includes(n));
  info();
  for (const name of gone) {
    const why = registry.major === 5 ? "is Bootstrap 6 only" : "isn't in the registry";
    warn(`${name} ${why}. ${registry.unsupported(name) ?? ""}`.trimEnd());
    const files = Object.keys(installed[name].files ?? {});
    info(dim(`    Its files are still there: ${files.join(", ")}`));
    const imports = files.filter((f) => f.endsWith(".css")).map((f) => `@import "${relImport(index, f)}";`);
    const stale = imports.filter((line) => readText(join(cwd, index))?.includes(line));
    if (stale.length) info(dim(`    If you delete them, take ${stale.join(" ")} out of ${index} too.`));
  }
  if (again.length) info(`Next: copy your components for Bootstrap ${registry.major}: ${bold(`npx shadcn-bootstrap add ${again.join(" ")} --overwrite`)}`);
}

export async function init(cwd, flags) {
  // Next to shadcn/ui's components.json, the settings go to shadcn-bootstrap.json instead:
  // shadcn/ui's CLI rejects a components.json with keys it doesn't know.
  const file = configFile(cwd);
  const raw = existsSync(join(cwd, file)) ? readJson(join(cwd, file)) : null;
  if (existsSync(join(cwd, file)) && !raw) throw new CliError(`${file} is not valid JSON.`);
  const existing = raw?.framework ? readConfig(cwd) : null;
  const framework = flags.framework ?? existing?.framework ?? detectFramework(cwd);
  // A Django project with a JavaScript frontend: package.json decides, and this is the way out.
  const django = !flags.framework && !existing && framework !== "django" && isDjango(cwd);
  const djangoHint = "There's a manage.py here too. For Django templates, run init with --framework django.";
  if (django && Object.hasOwn(RETIRED, framework)) warn(djangoHint);
  checkFramework(framework);
  if (!FRAMEWORKS[framework]) throw new CliError(`Unknown framework "${framework}". Use one of: ${Object.keys(FRAMEWORKS).join(", ")}.`);
  ok(`${flags.framework || existing ? "Framework" : "Detected"}: ${FRAMEWORKS[framework].label}`);
  if (django) warn(djangoHint);

  const major = chooseBootstrap(cwd, framework, existing, flags);
  const switching = existing != null && bootstrapMajor(existing) !== major;

  notePinned(existing, flags);
  const registry = await openRegistry(flags.registry ?? existing?.registry ?? registryUrl(), major);
  const { bootstrap } = registry.index;
  if (major === 5 || switching) ok(`Bootstrap: ${bootstrap.version}`);
  const themes = Object.keys(registry.index.styles?.themes ?? {});
  if (!themes.length) throw new CliError(`${registry.url} has no themes: it predates the CLI. Point --registry at a registry built for it.`);
  let theme = flags.base ?? existing?.theme;
  if (!theme) theme = flags.yes || !process.stdin.isTTY ? "zinc" : await ask("Base color:", themes, "zinc");
  if (!themes.includes(theme)) throw new CliError(`Unknown base color "${theme}". Use one of: ${themes.join(", ")}.`);
  // `theme` writes the user's own theme into tokens.css: it stays until --base asks for another.
  const customTheme = Boolean(existing?.customTheme) && !(flags.base && flags.overwrite);
  if (customTheme && flags.base) {
    throw new CliError(`${existing.paths.styles}/tokens.css holds a theme of your own (the theme command wrote it).\n  Pass --overwrite to replace it with the ${theme} tokens. Nothing was changed.`);
  }
  if (customTheme && !existsSync(join(cwd, `${existing.paths.styles}/tokens.css`))) {
    throw new CliError(`${existing.paths.styles}/tokens.css held a theme of your own and is gone.\n  Pass --base ${theme} --overwrite for the ${theme} tokens, then run "npx shadcn-bootstrap theme <file>" again. Nothing was changed.`);
  }
  if (existing && theme !== existing.theme && !flags.overwrite) {
    // Switching base colors rewrites tokens.css; keeping an edited one would leave
    // components.json naming a theme the file doesn't hold.
    const tokens = `${existing.paths.styles}/tokens.css`;
    const current = readText(join(cwd, tokens));
    const recorded = existing.files?.[tokens];
    if (current != null && (!recorded || sha256(current) !== recorded)) {
      throw new CliError(`${tokens} has local changes, so it can't switch from ${existing.theme} to ${theme}.\n  Pass --overwrite to replace it with the ${theme} tokens. Nothing was changed.`);
    }
  }

  // Every key already in the file stays (shadcn/ui's style, tailwind, aliases…), on every run.
  // So does a $schema that isn't ours (shadcn/ui's); ours follows the registry.
  const ownSchema = (s) => typeof s === "string" && s.endsWith("/schema.json#/$defs/config");
  const config = {
    ...raw,
    $schema: raw?.$schema && !ownSchema(raw.$schema) ? raw.$schema : `${registry.url}/schema.json#/$defs/config`,
    registry: registry.url,
    bootstrap: bootstrap.version,
    framework,
    theme,
    paths: existing?.paths ?? defaultPaths(cwd, framework),
    installed: existing?.installed ?? {},
    ...(existing?.files ? { files: existing.files } : {}),
  };
  config.files ??= {};
  if (!customTheme) delete config.customTheme;

  const styles = config.paths.styles;
  const put = (path, contents) => {
    const status = placeFile(cwd, path, contents, { recorded: config.files[path], overwrite: flags.overwrite, keepEdited: !flags.overwrite });
    if (status !== "kept" && status !== "foreign") config.files[path] = sha256(contents);
    report(path, status);
  };

  if (!customTheme) put(`${styles}/tokens.css`, await registry.read(registry.index.styles.themes[theme]));
  put(`${styles}/bridge.css`, await registry.read(registry.index.styles.bridge));
  if (!existsSync(join(cwd, `${styles}/components/index.css`))) put(`${styles}/components/index.css`, INDEX_HEADER);

  const source = FRAMEWORKS[framework].source;
  if (source === "react") {
    const lib = registry.index.lib.find((l) => l.frameworks.includes(source));
    const dest = `${config.paths.utils}.ts`;
    put(dest, rewriteImports(await registry.read(lib.path, lib.sha256), dest, cwd, config));
  }
  if (writeConfig(cwd, config, file)) ok(`${raw ? "Updated" : "Wrote"} ${file}${file === OWN_CONFIG && !raw ? dim(` (${CONFIG} is shadcn/ui's, left as it is)`) : ""}`);

  // Plain HTML and Django link Bootstrap from the CDN.
  if (source !== "html") {
    const skip = flags.install === false;
    installPackages(cwd, [`bootstrap@${bootstrap.version}`], { exact: true, skip });
    if (major === 5) {
      installPackages(cwd, [POPPER], { skip });
      if (usesTypeScript(cwd)) installPackages(cwd, [TYPES], { dev: true, skip });
    }
  }
  wire(cwd, config, { major, bootstrap });

  if (source === "react" && !aliasRoot(cwd, framework).alias) {
    info();
    info(dim(`No "@/*" path alias found in tsconfig.json, so components import each other through relative paths.`));
  }
  const keep = lightDarkSetting(cwd, framework);
  if (keep) {
    info();
    info(dim(`Light or dark on part of a page (a nested data-bs-theme) needs one more setting in production: ${keep.tool}'s build rewrites light-dark().`));
    info(dim(`Add to ${keep.file}: ${keep.setting}`));
  }
  if (switching && Object.keys(config.installed).length) return reportSwitch(cwd, registry, config);
  info();
  if (existing && existing.registry !== registry.url && Object.keys(config.installed).length) {
    return info(`Next: ${bold("npx shadcn-bootstrap diff")} lists the components that changed, and ${bold("add <name>")} updates one.`);
  }
  info(`Next: ${bold("npx shadcn-bootstrap add button card")}`);
}
