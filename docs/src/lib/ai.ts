// "Open in" links for AI assistants and the prompts they get. Used at build time by
// PageActions and the AI prompt tab, and in the browser by lib/client.ts.

export interface AiProvider {
  id: string;
  name: string;
  /** Link that opens a new chat with `prompt` filled in. */
  href: (prompt: string) => string;
  /**
   * The assistant has no documented way to pre-fill a prompt from a link: the docs copy the
   * prompt to the clipboard when the link is clicked, for the reader to paste.
   */
  copiesPrompt?: boolean;
}

const q = encodeURIComponent;

export const AI_PROVIDERS: AiProvider[] = [
  { id: "claude", name: "Claude", href: (p) => `https://claude.ai/new?q=${q(p)}` },
  { id: "chatgpt", name: "ChatGPT", href: (p) => `https://chatgpt.com/?q=${q(p)}` },
  { id: "gemini", name: "Gemini", href: () => "https://gemini.google.com/app", copiesPrompt: true },
  { id: "perplexity", name: "Perplexity", href: (p) => `https://www.perplexity.ai/search/new?q=${q(p)}` },
  { id: "grok", name: "Grok", href: (p) => `https://grok.com/?q=${q(p)}` },
];

/** What "Open in …" asks about a docs page. */
export const pagePrompt = (url: string) =>
  `I'm reading the shadcn-bootstrap documentation: ${url}\n\nRead that page, then help me with it: explain how it works, show examples for my framework (React, Next.js, Vue, Angular or plain HTML) and help me debug my code against it.`;

interface ComponentPromptInput {
  /** Catalog name, e.g. "alert-dialog". */
  name: string;
  title: string;
  /** Absolute URL of the component's docs page. */
  url: string;
  /** Absolute URL of the installation guide. */
  installUrl: string;
  /** First npm version that ships the component. */
  release: string;
  /** Registry dependencies, transitively, dependencies first (including those without CSS). */
  deps: string[];
  /** The components among `deps` and `name` that ship a CSS file, dependencies first. */
  cssFiles: string[];
  /** The component or one of its dependencies uses Bootstrap's JavaScript (data-bs-* attributes). */
  usesJs: boolean;
  /** First release that ships the CLI. */
  cliVersion: string;
  /** GitHub "owner/repo" for the agent skills. */
  repo: string;
}

/** The "AI prompt" installation tab on a component page: everything an agent needs to add it. */
export function componentPrompt(c: ComponentPromptInput): string {
  const all = [...c.deps, c.name];
  const list = (names: string[]) => names.map((n) => `\`${n}\``).join(", ");
  const styled = c.cssFiles.length > 0;
  const steps = [
    `Work out my framework (React, Next.js, Vue, Angular or plain HTML). If shadcn-bootstrap and Bootstrap 6 are not set up yet, follow ${c.installUrl} first.`,
    `${c.title} ships in shadcn-bootstrap ${c.release}. If node_modules/shadcn-bootstrap/dist/registry/${c.name} is missing from my installed version, upgrade the package, or copy the files from the Source${styled ? " and CSS sections" : " section"} of the docs page.`,
    `Copy ${c.deps.length ? `${list(all)} (${c.title} and its dependencies, in that order)` : list(all)} from node_modules/shadcn-bootstrap/dist/registry/<name>/: the source for my framework into my UI components folder (components/ui in Next.js, src/components/ui in a Vite React project, src/components/ui/<name> in Vue, src/app/ui in Angular; under src/ if my Next.js project has one)${
      styled
        ? ` and ${list(c.cssFiles.map((n) => `${n}.css`))} into my component styles. Plain HTML projects need only the CSS.`
        : `. It has no CSS file of its own: it renders classes Bootstrap already ships, so plain HTML projects write those classes directly, as the HTML examples in the docs show.`
    } React and Vue components import \`cn\` from \`@/lib/utils\`; copy dist/registry/lib/utils.ts there if it is missing.`,
    ...(styled || c.usesJs
      ? [
          [
            styled ? `Load ${c.cssFiles.length > 1 ? "each CSS file" : "the CSS file"} after Bootstrap 6, tokens.css and bridge.css.` : "",
            c.usesJs ? "Make sure Bootstrap's JavaScript loads on the client (it drives the data-bs-* behavior)." : "",
          ]
            .filter(Boolean)
            .join(" "),
        ]
      : []),
    "Use it once on a page, following the examples in the docs, and check it in light and dark mode.",
  ];
  return [
    `Add the ${c.title} component from shadcn-bootstrap to my project. Docs: ${c.url}`,
    "",
    ...steps.map((step, i) => `${i + 1}. ${step}`),
    "",
    `Faster: \`npx shadcn-bootstrap add ${c.name}\` (the CLI, from shadcn-bootstrap ${c.cliVersion}; run \`npx shadcn-bootstrap init\` once first) does steps 2 and 3 for you, imports the CSS and won't overwrite files you've edited. If you support agent skills, \`npx skills add ${c.repo}\` installs the shadcn-bootstrap-components skill, which covers these steps.`,
  ].join("\n");
}

export interface ThemePromptInput {
  /** The theme in words: "base color Zinc, accent Blue, radius 0.625rem, font Inter". */
  summary: string;
  /** The generator's CSS output (tokens.css). */
  css: string;
  /** The <head> tags that load the theme's fonts. */
  fontLinks: string;
  /** Absolute URL of the theme generator. */
  generatorUrl: string;
  /** Absolute URL of the installation guide. */
  installUrl: string;
  /** Absolute URL of the theming guide. */
  themingUrl: string;
  /** GitHub "owner/repo" for the agent skills. */
  repo: string;
  /** The Bootstrap version the page is about. */
  bootstrap: "Bootstrap 6" | "Bootstrap 5.3";
}

interface BlockPromptInput {
  /** Catalog name, e.g. "login-01". */
  name: string;
  title: string;
  description: string;
  /** Absolute URL of the block on its category docs page (with hash). */
  url: string;
  /** Absolute URL of the installation guide. */
  installUrl: string;
  /** Absolute URL of the blocks index. */
  blocksUrl: string;
  /** First npm version that ships the block. */
  release: string;
  /** Registry component dependencies, transitively, dependencies first. */
  deps: string[];
  /** Among deps, those that ship a CSS file. */
  cssFiles: string[];
  /** npm packages the React block imports (e.g. lucide-react). */
  npmDependencies: string[];
  /** Install paths for the React / Next.js files (page first). */
  reactFiles: string[];
  /** Install paths for the Vue and Angular files (page first), for the frameworks the block ships for. */
  portFiles?: Partial<Record<"vue" | "angular", string[]>>;
  /** npm packages the Vue or Angular files import. */
  portPackages?: Partial<Record<"vue" | "angular", string[]>>;
  /** Install path for the plain HTML file, when one exists. */
  htmlFile?: string;
  /** Whether any copied component uses Bootstrap's JavaScript. */
  usesJs: boolean;
  /** First release that ships the CLI. */
  cliVersion: string;
  /** GitHub "owner/repo" for the agent skills. */
  repo: string;
}

/** The "AI prompt" tab on a UI block: everything an agent needs to add the block. */
export function blockPrompt(b: BlockPromptInput): string {
  const list = (names: string[]) => names.map((n) => `\`${n}\``).join(", ");
  const hasHtml = Boolean(b.htmlFile);
  const ports = (["vue", "angular"] as const).filter((fw) => b.portFiles?.[fw]?.length);
  const portName = { vue: "Vue", angular: "Angular" } as const;
  const missing = (["vue", "angular"] as const).filter((fw) => !ports.includes(fw)).map((fw) => portName[fw]);
  const steps = [
    `Work out my framework (React, Next.js, Vue, Angular or plain HTML). If shadcn-bootstrap and Bootstrap 6 are not set up yet, follow ${b.installUrl} first.${
      missing.length
        ? ` This block has no ${missing.join(" or ")} version yet: in ${missing.length > 1 ? "those frameworks" : "that framework"}, use the plain HTML file as the markup reference, or build the page from the React structure with the ${missing.join("/")} components.`
        : ""
    }`,
    `The React files of ${b.title} (\`${b.name}\`) ship in shadcn-bootstrap ${b.release}${ports.length ? `, the ${ports.map((fw) => portName[fw]).join(" and ")} files in a later version` : ""}. If node_modules/shadcn-bootstrap/dist/registry/blocks/${b.name} (or its folder for my framework) is missing from my installed version, upgrade the package, or copy the files from the Code panel on the docs page.`,
    ...(hasHtml
      ? [
          `If my project is plain HTML, save the page from the HTML tab of the Code panel on the docs page (or Download ${b.name}.html there) as \`${b.htmlFile}\`, or copy dist/registry/blocks/${b.name}/html/${b.name}.html if my installed version has it. The page links Bootstrap 6, shadcn-bootstrap's full CSS and, where the block needs it, Bootstrap's JavaScript from the CDN, so it needs no component files: skip the remaining steps except the last.`,
        ]
      : []),
    b.deps.length
      ? `Copy the block's components first, dependencies before dependents: ${list(b.deps)}. From node_modules/shadcn-bootstrap/dist/registry/<name>/, put the source for my framework into my UI components folder (components/ui in Next.js, src/components/ui in a Vite React project, src/components/ui/<name> in Vue, src/app/ui in Angular; under src/ if my Next.js project has one)${
          b.cssFiles.length ? ` and ${list(b.cssFiles.map((n) => `${n}.css`))} into my component styles.` : `.`
        } React and Vue components import \`cn\` from \`@/lib/utils\`; copy dist/registry/lib/utils.ts there if it is missing.`
      : "This block has no registry component dependencies.",
    `In React or Next.js, copy the block files from dist/registry/blocks/${b.name}/react/ into these paths:\n${b.reactFiles.map((f) => `   - \`${f}\``).join("\n")}`,
    ...(b.npmDependencies.length
      ? [`In React or Next.js, install the npm packages the block imports: \`npm install ${b.npmDependencies.join(" ")}\`.`]
      : []),
    ...ports.map((fw) => {
      const packages = b.portPackages?.[fw] ?? [];
      return `In ${portName[fw]}, copy the block files from dist/registry/blocks/${b.name}/${fw}/ into these paths${fw === "vue" ? " (in Nuxt, app/ instead of src/ in Nuxt 4 and the project root in Nuxt 3)" : ""}, pointing their \`@/components/…\` imports at my folders if my project has no \`@/\` alias:\n${b.portFiles![fw]!.map((f) => `   - \`${f}\``).join("\n")}${
        packages.length ? `\n   Then install the npm packages they import: \`npm install ${packages.join(" ")}\`.` : ""
      }`;
    }),
    ...(b.cssFiles.length || b.usesJs
      ? [
          [
            b.cssFiles.length ? `Load ${b.cssFiles.length > 1 ? "each component CSS file" : "the component CSS file"} after Bootstrap 6, tokens.css and bridge.css.` : "",
            b.usesJs ? "Make sure Bootstrap's JavaScript loads on the client (it drives the data-bs-* behavior)." : "",
          ]
            .filter(Boolean)
            .join(" "),
        ]
      : []),
    "Wire the page into the app (route or link), follow the preview on the docs page, and check it in light and dark mode.",
  ];
  return [
    `Add the ${b.title} UI block (\`${b.name}\`) from shadcn-bootstrap to my project.`,
    "",
    b.description.replace(/\.$/, "") + ".",
    "",
    `Docs: ${b.url}`,
    `All blocks: ${b.blocksUrl}`,
    "",
    ...steps.map((step, i) => `${i + 1}. ${step}`),
    "",
    `Faster: \`npx shadcn-bootstrap add ${b.name}\` (the CLI, from shadcn-bootstrap ${b.cliVersion}; run \`npx shadcn-bootstrap init\` once first) copies the block and its components for you and installs its npm dependencies. If you support agent skills, \`npx skills add ${b.repo}\` installs the shadcn-bootstrap skills (the Next.js skill covers blocks).`,
    "",
    "Do not invent a new layout: match the registry sources. Use Bootstrap 6 class names (confirm in bootstrap.css), not Tailwind. Behavior is data-bs-* only.",
  ].join("\n");
}

/** The theme generator's "Copy this AI prompt": everything an agent needs to apply the theme. */
export function themePrompt(t: ThemePromptInput): string {
  const fence = "```";
  return [
    `Apply this theme to my project. It uses shadcn-bootstrap, and the theme comes from its theme generator: ${t.generatorUrl}`,
    "",
    `Theme: ${t.summary}.`,
    "",
    `1. Find where my project loads shadcn-bootstrap's CSS and whether it has its own tokens.css. If shadcn-bootstrap and ${t.bootstrap} are not set up yet, follow ${t.installUrl} first.`,
    "2. If the project has its own tokens.css, replace the tokens in it with the CSS below and keep any tokens I added myself (extra colors such as --warning). Otherwise save the CSS as a new file (theme.css, say) and load it after the shadcn-bootstrap bundle. Keep the @layer statement and the `@layer custom` wrapper exactly as they are.",
    "3. Load the fonts. --font-sans and --font-mono only name the families; they don't load them. Add the tags below to the document <head> (index.html, the root layout or my framework's equivalent). If the project already loads those families, change nothing. In Next.js you can use next/font/google instead of the tags: load the same families and weights with a `variable`, and put that variable first in --font-sans and --font-mono. Remove font links the theme no longer needs.",
    "4. Remove older overrides of the same tokens (--primary, --radius, --font-sans and so on) that would win over the new values, and don't hard-code any of these values anywhere else: every component reads the tokens.",
    '5. Open a page with buttons, a card and form controls and check it in light and dark mode (data-bs-theme="dark" on <html>): the colors, the radius and the font should all match the theme.',
    "",
    "CSS:",
    "",
    `${fence}css`,
    t.css.trimEnd(),
    fence,
    "",
    "Fonts, for the <head>:",
    "",
    `${fence}html`,
    t.fontLinks,
    fence,
    "",
    `Theming guide: ${t.themingUrl}. If you support agent skills, \`npx skills add ${t.repo}\` installs the shadcn-bootstrap-theming skill, which covers tokens, scoped themes and dark mode.`,
  ].join("\n");
}

/**
 * The shadcn-bootstrap section for a project's AGENTS.md, shown on the AI page. The
 * shadcn-bootstrap-agents skill has the same block: change both together.
 */
export const projectAgentsMd = `## UI: shadcn-bootstrap

This project uses shadcn-bootstrap on Bootstrap 6, which is in alpha. It does not use Tailwind CSS or Radix UI.

- Components live in \`<components folder>\` and are ours to edit. Use them like shadcn/ui: \`<Button variant="outline">\`, \`<Card>\`, \`<DialogTrigger>\`. Add a new one from \`node_modules/shadcn-bootstrap/dist/registry/<name>/\`, never from ui.shadcn.com.
- Styling is Bootstrap 6 classes plus shadcn-bootstrap's CSS. Never write Tailwind classes (\`flex\`, \`space-y-4\`, \`text-muted-foreground\`).
- Bootstrap 6 renamed many Bootstrap 5 classes: \`.btn-primary\` is \`.btn-solid.theme-primary\`, \`.form-check\` is \`.check\`, \`.form-select\` is \`select.form-control\`, \`.modal\` is \`<dialog class="dialog">\`, \`.dropdown\` is \`.menu\`, \`.text-muted\` is \`.fg-3\`. Before using a class, confirm it exists in \`node_modules/bootstrap/dist/css/bootstrap.css\` or in shadcn-bootstrap's own CSS (\`node_modules/shadcn-bootstrap/dist/css/shadcn-bootstrap.css\`); classes such as \`.card-title\` and \`.kbd\` come only from the latter.
- Responsive utilities use a prefix: \`md:d-flex\`, \`md:col-6\`, not \`d-md-flex\`.
- Spacing steps differ from Tailwind's: \`gap-3\` is 0.5rem, \`gap-5\` is 1rem.
- Behavior comes from Bootstrap's JavaScript through \`data-bs-*\` attributes. It is loaded once, on the client, in \`<file>\`. Overlays have no \`open\` prop: to open one from code, give it an \`id\` and call \`Dialog.getOrCreateInstance("#id").show()\` from \`bootstrap\` (\`Drawer.getOrCreateInstance\` for Sheet and Drawer).
- Colors and radius are shadcn tokens (\`--primary\`, \`--muted-foreground\`, \`--radius\`) overridden in \`<token file>\`. Colors are \`light-dark(light, dark)\`. Don't hard-code colors; use a token or a Bootstrap utility (\`fg-3\`, \`bg-2\`).
- Dark mode is \`data-bs-theme="dark"\` on \`<html>\`, not a \`.dark\` class.
- \`bootstrap\` and \`shadcn-bootstrap\` are pinned to exact versions. Don't change them unless asked to upgrade.
- Docs: https://shadcn-bootstrap.pages.dev/docs/ (every page has "Copy page" for Markdown).`;
