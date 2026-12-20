// init: detect the framework, write components.json, copy tokens.css, bridge.css, an empty
// components/index.css and (React, Vue) lib/utils.ts, install Bootstrap and wire it all into
// the app's entry file.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { installPackages, placeFile, report, rewriteImports } from "../files.js";
import { CONFIG, FRAMEWORKS, OWN_CONFIG, aliasRoot, configFile, defaultPaths, detectFramework, readConfig, writeConfig } from "../project.js";
import { openRegistry, registryUrl } from "../registry.js";
import { CliError, ask, bold, dim, info, ok, readJson, readText, sha256 } from "../util.js";
import { wire } from "../wire.js";

const INDEX_HEADER = "/* Component styles. shadcn-bootstrap add appends an @import here for each component. */\n";

export async function init(cwd, flags) {
  // Next to shadcn/ui's components.json, the settings go to shadcn-bootstrap.json instead:
  // shadcn/ui's CLI rejects a components.json with keys it doesn't know.
  const file = configFile(cwd);
  const raw = existsSync(join(cwd, file)) ? readJson(join(cwd, file)) : null;
  if (existsSync(join(cwd, file)) && !raw) throw new CliError(`${file} is not valid JSON.`);
  const existing = raw?.framework ? readConfig(cwd) : null;
  let framework = flags.framework ?? existing?.framework ?? detectFramework(cwd);
  if (!FRAMEWORKS[framework]) throw new CliError(`Unknown framework "${framework}". Use one of: ${Object.keys(FRAMEWORKS).join(", ")}.`);
  ok(`${flags.framework || existing ? "Framework" : "Detected"}: ${FRAMEWORKS[framework].label}`);

  const registry = await openRegistry(flags.registry ?? existing?.registry ?? registryUrl());
  const themes = Object.keys(registry.index.styles?.themes ?? {});
  if (!themes.length) throw new CliError(`${registry.url} has no themes: it predates the CLI. Point --registry at a registry built for it.`);
  let theme = flags.base ?? existing?.theme;
  if (!theme) theme = flags.yes || !process.stdin.isTTY ? "zinc" : await ask("Base color:", themes, "zinc");
  if (!themes.includes(theme)) throw new CliError(`Unknown base color "${theme}". Use one of: ${themes.join(", ")}.`);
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
    bootstrap: registry.index.bootstrap.version,
    framework,
    theme,
    paths: existing?.paths ?? defaultPaths(cwd, framework),
    installed: existing?.installed ?? {},
    ...(existing?.files ? { files: existing.files } : {}),
  };
  config.files ??= {};

  const styles = config.paths.styles;
  const put = (path, contents) => {
    const status = placeFile(cwd, path, contents, { recorded: config.files[path], overwrite: flags.overwrite, keepEdited: !flags.overwrite });
    if (status !== "kept" && status !== "foreign") config.files[path] = sha256(contents);
    report(path, status);
  };

  put(`${styles}/tokens.css`, await registry.read(registry.index.styles.themes[theme]));
  put(`${styles}/bridge.css`, await registry.read(registry.index.styles.bridge));
  if (!existsSync(join(cwd, `${styles}/components/index.css`))) put(`${styles}/components/index.css`, INDEX_HEADER);

  const source = FRAMEWORKS[framework].source;
  if (source === "react" || source === "vue") {
    const lib = registry.index.lib.find((l) => l.frameworks.includes(source));
    const dest = `${config.paths.utils}.ts`;
    put(dest, rewriteImports(await registry.read(lib.path, lib.sha256), dest, cwd, config));
  }
  if (writeConfig(cwd, config, file)) ok(`${raw ? "Updated" : "Wrote"} ${file}${file === OWN_CONFIG && !raw ? dim(` (${CONFIG} is shadcn/ui's, left as it is)`) : ""}`);

  if (framework !== "html") {
    installPackages(cwd, [`bootstrap@${registry.index.bootstrap.version}`], { exact: true, skip: flags.install === false });
  }
  wire(cwd, config, { bootstrap: registry.index.bootstrap });

  if ((source === "react" || source === "vue") && framework !== "nuxt" && !aliasRoot(cwd, framework).alias) {
    info();
    info(dim(`No "@/*" path alias found in tsconfig.json, so components import each other through relative paths.`));
  }
  info();
  info(`Next: ${bold("npx shadcn-bootstrap add button card")}`);
}
