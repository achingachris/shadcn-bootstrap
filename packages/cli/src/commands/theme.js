// theme <file>: converts a shadcn/ui theme (light values in :root, dark ones in .dark) and writes
// it into the project's tokens.css, or prints it with --stdout and in a project without init.
import { existsSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { bootstrapMajor, configFile, hasConfig, readConfig, writeConfig } from "../project.js";
import { notePinned, openRegistry } from "../registry.js";
import { convertTheme, mergeTheme, renderTheme } from "../theme.js";
import { CliError, info, ok, readText, sha256, writeText, yellow } from "../util.js";

/** The file's text, or a CliError that says why there is none. */
function readTheme(file, name) {
  if (!existsSync(file)) throw new CliError(`There's no file ${name}.`);
  if (!statSync(file).isFile()) throw new CliError(`${name} isn't a file.`);
  const bytes = readFileSync(file);
  try {
    if (bytes.includes(0)) throw new TypeError("NUL byte");
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    throw new CliError(`${name} isn't a text file in UTF-8. Pass the CSS file that has your theme.`);
  }
}

export async function theme(cwd, names, flags) {
  if (names.length !== 1) throw new CliError(`Name one CSS file: "npx shadcn-bootstrap theme theme.css".`);
  const [name] = names;
  const source = readTheme(resolve(cwd, name), name);
  let converted;
  try {
    converted = convertTheme(source);
  } catch (err) {
    if (err instanceof CliError) throw new CliError(`Can't read a theme from ${name}: ${err.message}.`);
    throw err;
  }
  // On stderr, so the printed CSS can go to a file.
  for (const warning of converted.warnings) console.error(`${yellow("!")} ${warning}`);

  const config = hasConfig(cwd) ? readConfig(cwd) : null;
  const major = bootstrapMajor(config);
  if (flags.stdout || !config) {
    process.stdout.write(renderTheme(converted, major));
    if (!flags.stdout) console.error(`${yellow("!")} No ${configFile(cwd)} here, so the theme is printed only. After "npx shadcn-bootstrap init" this command writes it into tokens.css.`);
    return;
  }

  notePinned(config, flags);
  const tokens = `${config.paths.styles}/tokens.css`;
  const current = readText(join(cwd, tokens));
  if (current != null && sha256(current) !== config.files?.[tokens] && !flags.overwrite) {
    throw new CliError(`${tokens} has local changes.\n  Pass --overwrite to replace it, or --stdout to print the theme and merge it yourself. Nothing was changed.`);
  }
  const registry = await openRegistry(flags.registry ?? config.registry, major);
  const base = registry.index.styles?.themes?.[config.theme];
  if (!base) throw new CliError(`The registry has no "${config.theme}" base color to put the theme on (${registry.url}).`);
  const contents = mergeTheme(await registry.read(base), converted, major);
  if (current !== contents) writeText(join(cwd, tokens), contents);
  const count = new Set([...converted.tokens.keys(), ...converted.dark.keys()]).size;
  if (current === contents) ok(`${tokens} already has this theme`);
  else ok(`${current == null ? "Created" : "Updated"} ${tokens} (${count} ${count === 1 ? "token" : "tokens"} from ${name})`);
  // Read by init (which would replace the tokens) and diff (the registry has no copy to compare).
  config.customTheme = true;
  config.files = { ...config.files, [tokens]: sha256(contents) };
  writeConfig(cwd, config);
  info(`Tokens the theme doesn't set keep the ${config.theme} base color's values.`);
}
