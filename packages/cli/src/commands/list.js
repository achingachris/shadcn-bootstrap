// list: the registry's components and blocks, marking what's installed.
import { FRAMEWORKS, bootstrapMajor, hasConfig, readConfig } from "../project.js";
import { notePinned, openRegistry, registryUrl } from "../registry.js";
import { bold, dim, green, info } from "../util.js";

export async function list(cwd, flags) {
  const config = hasConfig(cwd) ? readConfig(cwd) : null;
  notePinned(config, flags);
  const registry = await openRegistry(flags.registry ?? config?.registry ?? registryUrl(), bootstrapMajor(config));
  const installed = config?.installed ?? {};
  const source = config ? FRAMEWORKS[config.framework].source : null;
  const width = Math.max(...[...registry.index.components, ...(registry.index.blocks ?? [])].map((c) => c.name.length), ...Object.keys(registry.index.unsupported ?? {}).map((n) => n.length)) + 2;

  const row = (c, available) => {
    const mine = installed[c.name];
    const mark = mine ? green("✔") : " ";
    const note = mine ? (mine.dependency ? "installed (dependency)" : "installed") : available ? "" : dim(`not for ${FRAMEWORKS[config.framework].label} yet`);
    info(`  ${mark} ${c.name.padEnd(width)}${note}`.trimEnd());
  };

  info(bold(`Components${registry.major === 5 ? " for Bootstrap 5" : ""} (shadcn-bootstrap ${registry.version})`));
  for (const c of registry.index.components) row(c, true);
  if (config?.framework === "django") for (const c of registry.index.django ?? []) row(c, true);
  if (registry.major === 5) {
    info();
    info(bold("Bootstrap 6 only"));
    for (const [name, hint] of Object.entries(registry.index.unsupported ?? {})) info(`    ${name.padEnd(width)}${dim(hint)}`);
    info(dim("    Every block needs Bootstrap 6 too."));
  }
  if (registry.index.blocks?.length) {
    info();
    info(bold("Blocks"));
    const fits = (b) => !source || b.frameworks.includes(source) || installed[b.name];
    for (const b of registry.index.blocks.filter(fits)) row(b, true);
    // The rest in one line, not one "not for React yet" row per block.
    const rest = registry.index.blocks.filter((b) => !fits(b));
    if (rest.length) {
      const names = { react: "React", html: "plain HTML" };
      const ships = [...new Set(rest.flatMap((b) => b.frameworks))].map((f) => names[f] ?? f).join(" and ");
      const label = FRAMEWORKS[config.framework].label;
      info(dim(`  ${rest.length === registry.index.blocks.length ? "None" : `${rest.length} more`} for ${label} yet: ${rest.length === 1 ? "it ships" : "they ship"} for ${ships}.`));
    }
  }
  if (!config) info(dim(`\nRun "npx shadcn-bootstrap init" to start.`));
}
