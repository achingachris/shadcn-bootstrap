// Builds dist/css: the full bundle, tokens.css, bridge.css and one file per theme, then dist/css/v5,
// the bundle and bridge for Bootstrap 5.3 (tokens and themes are shared).
// `--v5` rebuilds only dist/css/v5.
import { join } from "node:path";
import { rm, writeFile } from "node:fs/promises";
import { compileScss, compileV5Bridge, compileV5Component, emitCss, dist, banner, bannerV5, v5CssNames } from "./lib.mjs";
import { renderTheme, baseColors, DEFAULT_THEME } from "../packages/css/themes/themes.mjs";

const out = join(dist, "css");
const outV5 = join(out, "v5");
const v5Only = process.argv.includes("--v5");
await rm(v5Only ? outV5 : out, { recursive: true, force: true });

const tokens = renderTheme(DEFAULT_THEME);

// `import "shadcn-bootstrap"` resolves to a CSS file. TypeScript needs a declaration for it when
// noUncheckedSideEffectImports is on (Vite's templates set it); package.json points "types" here.
const writeTypes = (dir) => writeFile(join(dir, "shadcn-bootstrap.d.ts"), "export {};\n");

if (!v5Only) {
  const bridge = compileScss('@use "entries/bridge";').css;
  const bundle = compileScss('@use "entries/shadcn-bootstrap";').css;

  await emitCss(join(out, "tokens.css"), banner + tokens);
  await emitCss(join(out, "bridge.css"), banner + bridge);
  await emitCss(join(out, "shadcn-bootstrap.css"), `${banner}${tokens}\n${bundle}\n`);
  await writeTypes(out);

  // Theme files: token values only. Load one after the bundle to switch base color.
  for (const base of Object.keys(baseColors)) {
    await emitCss(join(out, "themes", `${base}.css`), banner + renderTheme({ ...DEFAULT_THEME, base }));
  }

  console.log(`✓ dist/css: bundle, tokens, bridge, ${Object.keys(baseColors).length} themes`);
}

// The tokens keep their layer here too, so a theme file (the same one Bootstrap 6 uses) loaded after
// the bundle replaces them. Bootstrap 5 sets none of these names, so nothing competes with the layer.
const bridgeV5 = compileV5Bridge();
const components = v5CssNames();
const parts = components.map(({ name, shared }) => compileV5Component(name, { shared }));

await emitCss(join(outV5, "bridge.css"), bannerV5 + bridgeV5);
await emitCss(join(outV5, "shadcn-bootstrap.css"), `${bannerV5}${[tokens, bridgeV5, ...parts].join("\n")}\n`);
await writeTypes(outV5);

console.log(`✓ dist/css/v5: bundle, bridge, ${components.length} components`);
