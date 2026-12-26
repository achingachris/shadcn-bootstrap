// `theme <file>`: shadcn/ui themes (:root and .dark) turned into light-dark() tokens.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { HTML, cli, json, project, read, root, run } from "./helpers.js";

const { convertTheme, parseCss, renderTheme } = await import(join(root, "dist/bin/theme.js"));

/** The converted tokens as an object, and the rest. */
const convert = (css) => {
  const { tokens, dark, warnings } = convertTheme(css);
  return { tokens: Object.fromEntries(tokens), dark: Object.fromEntries(dark), warnings };
};

// What `shadcn init` writes for Tailwind 4: OKLCH, with @theme inline and @layer base around it.
const OKLCH = `@import "tailwindcss";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

@theme inline {
  --color-background: var(--background);
  --radius-lg: var(--radius);
}

:root {
  --radius: 0.65rem;
  --background: oklch(1 0 0);
  --primary: oklch(0.606 0.25 292.717);
  --border: oklch(0.92 0.004 286.32);
}

.dark {
  --background: oklch(0.141 0.005 285.823);
  --primary: oklch(0.541 0.281 293.009);
  --border: oklch(1 0 0 / 10%);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground;
  }
}
`;

const HSL_FUNCTION = `:root {
  --background: hsl(0 0% 100%);
  --primary: hsl(221.2 83.2% 53.3%);
}
.dark {
  --background: hsl(222.2 84% 4.9%);
  --primary: hsl(217.2 91.2% 59.8%);
}`;

// What shadcn/ui wrote for Tailwind 3: bare channels, inside @layer base.
const HSL_CHANNELS = `@tailwind base;
@layer base {
  :root {
    --background: 0 0% 100%;
    --primary: 221.2 83.2% 53.3%;
    --ring: 221.2 83.2% 53.3% / 0.5;
    --radius: 0.5rem;
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --primary: 217.2 91.2% 59.8%;
    --ring: 224.3 76.3% 48%;
  }
}
`;

describe("convertTheme", () => {
  it("merges an OKLCH theme and leaves Tailwind's parts out", () => {
    expect(convert(OKLCH)).toEqual({
      tokens: {
        "--radius": "0.65rem",
        "--background": "light-dark(oklch(1 0 0), oklch(0.141 0.005 285.823))",
        "--primary": "light-dark(oklch(0.606 0.25 292.717), oklch(0.541 0.281 293.009))",
        "--border": "light-dark(oklch(0.92 0.004 286.32), oklch(1 0 0 / 10%))",
      },
      dark: {},
      warnings: [],
    });
  });

  it("merges a theme in hsl()", () => {
    expect(convert(HSL_FUNCTION).tokens).toEqual({
      "--background": "light-dark(hsl(0 0% 100%), hsl(222.2 84% 4.9%))",
      "--primary": "light-dark(hsl(221.2 83.2% 53.3%), hsl(217.2 91.2% 59.8%))",
    });
  });

  it("wraps bare HSL channels in hsl()", () => {
    const { tokens, warnings } = convert(HSL_CHANNELS);
    expect(tokens).toEqual({
      "--background": "light-dark(hsl(0 0% 100%), hsl(222.2 84% 4.9%))",
      "--primary": "light-dark(hsl(221.2 83.2% 53.3%), hsl(217.2 91.2% 59.8%))",
      "--ring": "light-dark(hsl(221.2 83.2% 53.3% / 0.5), hsl(224.3 76.3% 48%))",
      "--radius": "0.5rem",
    });
    expect(warnings).toEqual([]);
  });

  it("rewrites hsl(var(--x)) once --x is a color of its own", () => {
    const { tokens } = convert(`:root { --primary: 221 83% 53%; --brand: #123456; --sidebar-ring: hsl(var(--primary)); --glow: 0 0 8px hsl(var(--primary) / 0.35); --odd: hsl(var(--brand)); }`);
    expect(tokens["--sidebar-ring"]).toBe("var(--primary)");
    expect(tokens["--glow"]).toBe("0 0 8px color-mix(in oklab, var(--primary) 35%, transparent)");
    expect(tokens["--odd"]).toBe("hsl(var(--brand))");
  });

  it("takes hex, named colors, and var() that leads to a color", () => {
    const { tokens, dark, warnings } = convert(`
      :root { --card: #fff; --accent: white; --sidebar: var(--card); --popover: rgb(255 255 255); }
      .dark { --card: #0a0a0a; --accent: rebeccapurple; --sidebar: #111; --popover: var(--card); }`);
    expect(tokens).toEqual({
      "--card": "light-dark(#fff, #0a0a0a)",
      "--accent": "light-dark(white, rebeccapurple)",
      "--sidebar": "light-dark(var(--card), #111)",
      "--popover": "light-dark(rgb(255 255 255), var(--card))",
    });
    expect(dark).toEqual({});
    expect(warnings).toEqual([]);
  });

  it("keeps dark values that aren't colors, and dark-only tokens, in a rule of their own", () => {
    const { tokens, dark, warnings } = convert(`
      :root { --radius: 1rem; --shadow: 0 1px 2px rgb(0 0 0 / 0.05); --ring: var(--unknown); --muted: #eee; }
      .dark { --shadow: 0 1px 2px rgb(0 0 0 / 0.5); --ring: #333; --glow: 0 0 1rem red; }`);
    expect(tokens).toEqual({ "--radius": "1rem", "--shadow": "0 1px 2px rgb(0 0 0 / 0.05)", "--ring": "var(--unknown)", "--muted": "#eee" });
    expect(dark).toEqual({ "--shadow": "0 1px 2px rgb(0 0 0 / 0.5)", "--ring": "#333", "--glow": "0 0 1rem red" });
    expect(warnings.map((w) => w.split(" ")[0])).toEqual(["--shadow", "--ring", "--glow"]);
  });

  it("writes the dark rule for data-bs-theme, and for the system on Bootstrap 6 only", () => {
    const theme = convertTheme(`:root { --shadow: none } .dark { --shadow: 0 0 1px red }`);
    expect(renderTheme(theme, 5)).toBe(`:root {\n  --shadow: none;\n}\n\n[data-bs-theme="dark"] {\n  --shadow: 0 0 1px red;\n}\n`);
    expect(renderTheme(theme, 6)).toContain(`@media (prefers-color-scheme: dark) {\n  :root:not([data-bs-theme]) {\n    --shadow: 0 0 1px red;\n  }\n}\n`);
  });

  it.each([
    [`:root, .light { --a: red } .dark, [data-theme="dark"] { --a: blue }`],
    [`html { --a: red } html.dark { --a: blue }`],
    [`:root { --a: red; &.dark { --a: blue } }`],
    [`:root { --a: red; .dark & { --a: blue } }`],
    [`:root { --a: red } @media (prefers-color-scheme: dark) { :root { --a: blue } }`],
    [`:root{--a:green;--a:red}.dark{--a:blue!important}`],
    [`:root { --a: red } [data-bs-theme=dark] { --a: blue }`],
  ])("reads %s", (css) => {
    expect(convert(css).tokens).toEqual({ "--a": "light-dark(red, blue)" });
  });

  it("isn't fooled by comments, strings, escapes and brackets", () => {
    const { tokens } = convert(`/* :root { --a: no } } */
      :root /* , .dark */ {
        --a: /* was green */ red;
        --font: "A; B } \\" /* C */", serif;
        --icon: url(data:image/svg+xml;utf8,<svg>);
        --empty: ;
        --set: { a: b; };
        color: red;
        .card:hover { --a: nope; }
      }
      .darker, .card.dark, .dark .card { --a: nope; }`);
    expect(tokens).toEqual({ "--a": "red", "--font": `"A; B } \\" /* C */", serif`, "--icon": "url(data:image/svg+xml;utf8,<svg>)", "--set": "{ a: b; }" });
  });

  it("warns about tokens behind a condition it can't keep", () => {
    const { tokens, warnings } = convert(`:root { --a: red } @media (width >= 40rem) { :root { --a: blue } } @media print { .x { color: red } }`);
    expect(tokens).toEqual({ "--a": "red" });
    expect(warnings).toEqual(["Skipped the tokens inside @media (width >= 40rem): only :root and .dark are read."]);
  });

  it("names the line of broken CSS", () => {
    expect(() => parseCss(`:root {\n  --a: red;\n`)).toThrow(/block on line 1 is never closed/);
    expect(() => parseCss(`:root {\n  --a: hsl(0 0% 0%;\n}\n`)).toThrow(/"\(" after line 2 is never closed/);
    expect(() => parseCss(`a {}\n}`)).toThrow(/line 2 has a "}"/);
    expect(() => parseCss(`a {}\n/* x`)).toThrow(/comment on line 2/);
    expect(() => convertTheme(`.card { --a: red }`)).toThrow(/no custom properties in :root or \.dark/);
  });
});

describe("the theme command", () => {
  const themed = () => {
    const dir = project({ ...HTML, "theme.css": OKLCH });
    run(dir, ["init", "-y", "--base", "slate"]);
    return dir;
  };

  it("writes the theme into tokens.css, over the base color's tokens", () => {
    const dir = themed();
    const before = read(dir, "css/tokens.css");
    const res = run(dir, ["theme", "theme.css"]);
    expect(res.status).toBe(0);
    expect(res.out).toContain("Updated css/tokens.css (4 tokens from theme.css)");
    const after = read(dir, "css/tokens.css");
    expect(after).toContain("    --primary: light-dark(oklch(0.606 0.25 292.717), oklch(0.541 0.281 293.009));\n");
    expect(after).toContain("--radius: 0.65rem;");
    // The rest is the base color's, in the same layer.
    const muted = before.match(/--muted: .*/)[0];
    expect(after).toContain(muted);
    expect(after.match(/@layer custom \{/g)).toHaveLength(1);
    expect(json(dir, "components.json")).toMatchObject({ theme: "slate", customTheme: true });
    expect(run(dir, ["theme", "theme.css"]).out).toContain("already has this theme");
  });

  it("adds tokens of the theme's own, and the dark rule, inside the layer", () => {
    const dir = themed();
    writeFileSync(join(dir, "theme.css"), `:root { --brand: red; --shadow: none } .dark { --shadow: 0 0 1px red }`);
    const res = run(dir, ["theme", "theme.css"]);
    expect(res.out).toContain("! --shadow isn't a color");
    expect(read(dir, "css/tokens.css")).toMatch(/    --brand: red;\n    --shadow: none;\n  \}\n\n  \[data-bs-theme="dark"\] \{\n    --shadow: 0 0 1px red;\n  \}\n/);
  });

  it("is known to diff and init: no false difference, and no silent loss", () => {
    const dir = themed();
    run(dir, ["theme", "theme.css"]);
    expect(run(dir, ["diff"]).status).toBe(0);
    const ours = read(dir, "css/tokens.css");
    expect(run(dir, ["init", "-y"]).status).toBe(0);
    expect(read(dir, "css/tokens.css")).toBe(ours);
    const refused = run(dir, ["init", "--base", "zinc"]);
    expect(refused.status).toBe(1);
    expect(refused.out).toContain("holds a theme of your own");
    // Switching Bootstrap keeps it too.
    expect(run(dir, ["init", "--bootstrap", "5", "--overwrite"]).status).toBe(0);
    expect(read(dir, "css/tokens.css")).toBe(ours);
    expect(run(dir, ["init", "--base", "zinc", "--overwrite"]).status).toBe(0);
    expect(json(dir, "components.json").customTheme).toBeUndefined();
    expect(read(dir, "css/tokens.css")).toContain("base=zinc accent");
  });

  it("won't replace a tokens.css with local changes without --overwrite", () => {
    const dir = themed();
    writeFileSync(join(dir, "css/tokens.css"), `${read(dir, "css/tokens.css")}/* mine */\n`);
    const refused = run(dir, ["theme", "theme.css"]);
    expect(refused.status).toBe(1);
    expect(refused.out).toContain("css/tokens.css has local changes");
    expect(read(dir, "css/tokens.css")).toContain("/* mine */");
    expect(run(dir, ["theme", "theme.css", "--overwrite"]).status).toBe(0);
  });

  it("prints with --stdout, warnings apart, and in a folder without init", () => {
    const dir = project({ "t.css": `:root { --a: red; --b: 1px } .dark { --a: blue; --b: 2px }` });
    const out = spawnSync(process.execPath, [cli, "theme", "t.css", "--stdout", "--cwd", dir], { encoding: "utf8" });
    expect(out.stdout).toMatch(/^:root \{\n  --a: light-dark\(red, blue\);\n  --b: 1px;\n\}\n/);
    expect(out.stderr).toContain("--b isn't a color");
    const bare = spawnSync(process.execPath, [cli, "theme", "t.css", "--cwd", dir], { encoding: "utf8" });
    expect(bare.status).toBe(0);
    expect(bare.stdout).toBe(out.stdout);
    expect(bare.stderr).toContain("printed only");
    expect(existsSync(join(dir, "components.json"))).toBe(false);
  });

  it("refuses files it can't read", () => {
    const dir = project({ ...HTML, "bad.css": ":root {" });
    mkdirSync(join(dir, "folder"));
    writeFileSync(join(dir, "logo.png"), Buffer.from([0x89, 0x50, 0x4e, 0x47, 0, 0xff]));
    writeFileSync(join(dir, "latin1.css"), Buffer.from([0x2f, 0x2a, 0xe9, 0x2a, 0x2f]));
    for (const [name, message] of [
      ["nope.css", "There's no file nope.css"],
      ["folder", "folder isn't a file"],
      ["logo.png", "logo.png isn't a text file"],
      ["latin1.css", "latin1.css isn't a text file"],
      ["bad.css", "Can't read a theme from bad.css: the block on line 1 is never closed"],
      ["index.html", "Can't read a theme from index.html"],
    ]) {
      const res = run(dir, ["theme", name]);
      expect(res.status).toBe(1);
      expect(res.out).toContain(message);
      expect(res.out).not.toContain("That's a bug");
    }
    expect(run(dir, ["theme"]).out).toContain("Name one CSS file");
  });
});
