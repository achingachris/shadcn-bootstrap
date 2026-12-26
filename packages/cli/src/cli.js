#!/usr/bin/env node
// shadcn-bootstrap: copy shadcn-style components for Bootstrap 6 (or 5.3) into your project.
// Zero dependencies, Node 18+.
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { add } from "./commands/add.js";
import { diff } from "./commands/diff.js";
import { init } from "./commands/init.js";
import { list } from "./commands/list.js";
import { theme } from "./commands/theme.js";
import { VERSION } from "./registry.js";
import { CliError, bold, dim, red } from "./util.js";

const HELP = `${bold("shadcn-bootstrap")} ${VERSION}: shadcn-style components for Bootstrap 6 and 5.3

Usage: npx shadcn-bootstrap <command> [options]

Commands
  init                 Set up the project: components.json, tokens.css, bridge.css,
                       lib/utils.ts (React), Bootstrap (npm, or CDN links in
                       plain HTML), and the imports in your entry file. In Django
                       it prints the tags for your base template instead
  add <names…>         Copy components or blocks (and what they need) into the project
  diff [names…]        Compare your copies with the registry ("init" for the files
                       init copied); exits 1 when they differ
  list                 Show the components and blocks, and which are installed
  theme <file>         Convert a shadcn/ui theme (:root and .dark) and write it into
                       tokens.css

Options
  -y, --yes            Accept the defaults, ask nothing
  --bootstrap <5|6>    init: the Bootstrap version to set up (default 6). Every other command
                       follows the version init chose; 5 is Bootstrap 5.3
  --base <color>       init: base color (zinc, slate, gray, neutral, stone)
  --framework <name>   init: skip detection (next, react, html, django)
  --registry <url>     Use another registry (default: this version's on jsDelivr)
  --overwrite          Replace files even if you've changed them; with init --bootstrap,
                       switch a project that's already set up to the other version
  --stdout             theme: print the converted theme instead of writing tokens.css
  --no-install         Print the npm install command instead of running it
  --cwd <dir>          Run in another folder
  -h, --help           Show this help
  -v, --version        Show the version

Docs: https://shadcn-bootstrap.pages.dev/docs/cli/`;

function parse(argv) {
  const flags = {};
  const args = [];
  const takesValue = new Set(["bootstrap", "base", "framework", "registry", "cwd"]);
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "-y") flags.yes = true;
    else if (a === "-h") flags.help = true;
    else if (a === "-v") flags.version = true;
    else if (a === "--no-install") flags.install = false;
    else if (a.startsWith("--")) {
      const eq = a.indexOf("=");
      const key = a.slice(2, eq < 0 ? undefined : eq);
      const inline = eq < 0 ? undefined : a.slice(eq + 1);
      if (takesValue.has(key)) {
        const value = inline ?? argv[++i];
        if (!value || value.startsWith("-")) throw new CliError(`--${key} needs a value.`);
        flags[key] = value;
      } else if (["yes", "overwrite", "stdout", "help", "version"].includes(key)) {
        if (inline !== undefined) throw new CliError(`--${key} takes no value.`);
        flags[key] = true;
      } else throw new CliError(`Unknown option --${key}. Run "npx shadcn-bootstrap --help".`);
    } else if (a.startsWith("-")) throw new CliError(`Unknown option ${a}. Run "npx shadcn-bootstrap --help".`);
    else args.push(a);
  }
  const command = args[0];
  if (flags.bootstrap !== undefined) {
    if (!["5", "6"].includes(flags.bootstrap)) throw new CliError(`--bootstrap takes 5 or 6, not "${flags.bootstrap}".`);
    if (command && command !== "init") throw new CliError(`--bootstrap is for init. ${command} follows the version the project was set up with.`);
  }
  return { command, names: args.slice(1), flags };
}

try {
  const { command, names, flags } = parse(process.argv.slice(2));
  const cwd = resolve(flags.cwd ?? process.cwd());
  if (flags.cwd && !existsSync(cwd)) throw new CliError(`--cwd: there's no folder ${flags.cwd}.`);
  if (flags.version) console.log(VERSION);
  else if (flags.help || !command || command === "help") console.log(HELP);
  else if (command === "init") await init(cwd, flags);
  else if (command === "add") await add(cwd, names, flags);
  else if (command === "diff") await diff(cwd, names, flags);
  else if (command === "list" || command === "ls") await list(cwd, flags);
  else if (command === "theme") await theme(cwd, names, flags);
  else throw new CliError(`Unknown command "${command}". Run "npx shadcn-bootstrap --help".`);
} catch (err) {
  if (err instanceof CliError) {
    console.error(`${red("✖")} ${err.message}`);
    process.exitCode = 1;
  } else {
    console.error(err);
    console.error(dim("\nThat's a bug in shadcn-bootstrap. Please report it: https://github.com/achingachris/shadcn-bootstrap/issues"));
    process.exitCode = 1;
  }
}
