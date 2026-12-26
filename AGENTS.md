# AGENTS.md

Guidance for coding agents working in this repository. Humans should start with [README.md](README.md).

## What this project is

shadcn-bootstrap brings shadcn/ui-style components to **Bootstrap 6** (`6.0.0-alpha.2`). It ships:

1. **CSS**: shadcn tokens, a bridge onto Bootstrap's `--bs-*` variables, and one CSS file per component.
2. **Components**: shadcn-style components (`<Button variant="outline">`, `<Card>`, `<CardHeader>`…) for React and Next.js. They render Bootstrap classes; the CSS does the styling and Bootstrap's own JavaScript (`data-bs-*`) does the behavior. Besides shadcn/ui's 66, Bootstrap 6 components shadcn/ui has no counterpart for (Chip, List Group, Navbar, Stepper…) are built the same way (`origin: "bootstrap"` in the catalog).
3. **A registry and a CLI** (`npx shadcn-bootstrap init` / `add`, the package's `bin`) that copies components into users' projects, shadcn-style. Users own the copied files.
4. **Bootstrap 5.3 versions** of the components (`registry/_v5/`), the CSS and the registry, for projects that stay on 5.3. They share tokens, component names and props with the Bootstrap 6 ones. Bootstrap 6 stays the default everywhere.
5. **Blocks**: page layouts and page sections built from the components (navbars, auth pages, sidebars, dashboards, marketing, settings, ecommerce, AI and more, one category per page under `/docs/blocks/`), modeled on shadcn/ui's blocks. React and Next.js (App Router), with a plain HTML page for each. Bootstrap 6 only.

Plain HTML projects skip the components and write Bootstrap markup directly. The primary audience is React and Next.js.

Vue and Angular were supported up to 0.0.9. Their sources stay on the `legacy/vue-angular` branch; don't add them back here. The CLI still recognizes those projects, only to stop and name the last version (`RETIRED` in `packages/cli/src/project.js`).

The goal is everything Bootstrap 6 offers (its layout, utilities, helpers and components) presented and designed the shadcn/ui way. The working plan (decisions, phases, status of every component) is [agents/IMPLEMENTATION_PLAN.md](agents/IMPLEMENTATION_PLAN.md). Read it before larger changes.

## Setup and commands

Developing needs **Node 22.23+** (Astro 7). The published package itself has no runtime requirement beyond Node 18+ for the CLI.

```bash
npm install
```

| Command | What it does |
| --- | --- |
| `npm run build` | Builds `dist/css`, validates and builds `dist/registry`, copies the CLI to `dist/bin`, regenerates `agents/IMPLEMENTATION_PLAN.md` |
| `npm run build:css -- --v5` | Rebuilds only `dist/css/v5` (the Bootstrap 5.3 bundle and bridge) |
| `npm run lint` | Stylelint over `packages/css/**/*.scss`, and the rule for logical properties (`stylelint-logical.json`) over the blocks' CSS modules |
| `npm test` | Builds the CSS, registry and CLI, then runs the Vitest suites that need no browser: the CLI (`packages/cli/test/`), the CSS (`packages/css/test/`: contrast in the built CSS of both bundles) and the helper scripts copied into HTML blocks (`packages/ui-tests/test/`) |
| `npm run size` | Checks the gzipped CSS in `dist/` against its budget (`scripts/check-size.mjs`): 35 KB for the Bootstrap 6 bundle, 42 KB for 5.3, 4 KB for Bootstrap 6's tokens and bridge |
| `npm run test:browser` | Keyboard and focus behavior (`-- behavior`) and axe on every example and every HTML block that isn't a copy of a gallery chart, plus focus indicators and forced colors on every example (`-- a11y`), in headless Firefox, about 6 minutes. Add `-t 6/select` for one page. Needs Firefox and geckodriver on the `PATH`, or `FIREFOX_BIN` and `GECKODRIVER_PATH` |
| `npm run test:install` | Installs the packed tarball in fresh Next.js, Vite, plain HTML and Django projects, on Bootstrap 6 and 5.3, and builds or checks them. `-- --framework next --bootstrap 5` runs one project. Django needs Python 3 and PyPI |
| `npm run example:sync` | Copies the CLI's files into `examples/django-dashboard` again from `dist/`: run `npm run build` first. `npm test` fails while they are behind |
| `npm run test:visual` | Compares screenshots of this checkout with a build of `origin/dev` (`-- --base <ref>` for another), in Firefox. No baselines are stored; the diffs are in `packages/ui-tests/.visual/report/index.html`. Run it after a Bootstrap bump |
| `npm run typecheck` | Type-checks every registry component against React 19 (`tsc`). Covers the Bootstrap 6 and 5.3 versions. Pass `--component <name>` (repeatable) for those components and their dependencies, `--v5` for the Bootstrap 5.3 versions only, and `--block <name>` (repeatable) for those blocks. The full run is slow; CI runs it on every PR |
| `npm run typecheck:changed` | Type-checks only what your branch changed since `origin/dev` (committed and uncommitted): a block, a component plus the components and blocks that use it, the Bootstrap 5.3 version of a changed component. Changes to `registry/_lib/`, `typecheck/`, the typecheck script or `package.json` run everything. Pass another base after `--`, e.g. `npm run typecheck:changed -- main`. This is the one to run while working |
| `npm run docs:dev` | Docs site at http://localhost:4321 (also `.claude/launch.json` → `docs`) |
| `npm run docs:build` | `npm run build`, then the static docs build into `docs/dist` |
| `npm run build:charts` | Rewrites the chart galleries, `registry/chart/<type>.example.html` (the charts on `/docs/charts/<type>/`), the small charts at the top of `registry/chart/chart.example.html`, and a chart block per gallery chart (`registry/blocks/chart-<type>-<variant>/` and their `blocks` entries in `registry/catalog.json`), from the data and options in `scripts/build-chart-examples.mjs`. The output is committed; run it after changing that script |
| `npm run build:brand` | Rewrites the logo files in `docs/public` (`logo.svg`, `logo-dark.svg`, `logo-tile.svg`, `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `og.png`) from `docs/src/lib/logo.mjs`. The output is committed; run it only after changing the mark or the Open Graph card |

The theme generator's font picker lists every Google Fonts family when `GOOGLE_FONTS_API_KEY` is set: copy `docs/.env.example` to `docs/.env` (gitignored) locally, and set the same variable in the Cloudflare Pages project (Settings → Variables and Secrets, for Production and Preview). The key is read at build time only (`docs/src/lib/google-fonts.ts`) and written into nothing: pages get the list as `/themes/fonts.json`. Without a key (CI, forks) the build uses the short list in `docs/src/lib/google-fonts-fallback.json`. Never give the variable a `PUBLIC_` prefix or read it in a client script.

CI (`.github/workflows/ci.yml`) runs its jobs in parallel on Node 24, each after its own `npm ci`: `typecheck` (`npm run typecheck`), `test` (`npm audit` on the published package, `npm run lint`, `npm test`, `npm run size`), `docs` (`npm run docs:build`), `browser` (`npm run test:browser`, split over six runners with `SHARD`), `install` (`npm run test:install`, one run per Bootstrap version for Next.js and React), `django-example` (the example app's tests, Python 3.13) and `visual` (`npm run test:visual`, split over four). The `build` job passes only when all of them did, except `visual`, which only reports, on pull requests: the changes are in the run's summary, the screenshots in its `visual-diffs-<n>` artifacts. `build` is the required status check on `dev`, so keep its name and add any new job to its `needs`. A new push to a pull request cancels that PR's run in progress; runs on `main` and `dev` always finish.

Actions are pinned to a full commit SHA with the version in a comment. Dependabot (`.github/dependabot.yml`) opens weekly PRs into `dev` for them, for the Django example's `requirements.txt` and for npm, except `bootstrap` and `bootstrap5`: a new Bootstrap version is a planned upgrade, and `package.json`'s peer range names the one Bootstrap 6 version we tested (`6.0.0-alpha.2`), so change both together.

`overrides` in `package.json` moves svgo's (Astro's) `css-select`, `css-what` and `domutils` to the major versions with their security fixes. Drop them once `npm ls css-select` shows svgo asking for those versions itself. `minimatch` and `parse5` are there for the same reason, for WebdriverIO (the browser tests): drop them once `npm audit` stays clean without them. These versions break `cheerio`, which WebdriverIO loads only for `getHTML()`: in a browser test, read `outerHTML` with `execute()` instead. Never run `npm audit fix --force`: it downgrades Astro.

The docs site deploys on Cloudflare Pages (`shadcn-bootstrap.pages.dev`) through its Git integration: production from `main`, previews for other branches. Its build settings live in the Pages project, not in a file: root directory empty (the repository root, so Pages runs `npm ci` there and installs every workspace), build command `npm run docs:build`, output directory `docs/dist`. Pages reads the Node version from `.nvmrc`. Keep the project free of a `wrangler.toml`: one would take over these settings and the variables from the dashboard. The old address, `shadcn-bootstrap.vercel.app`, stays as a Vercel project that builds nothing: `docs/vercel.json` sends every path there to the same path on `pages.dev` with a permanent redirect, so old links and the placeholder images in HTML pages published up to 0.0.7 keep working. Don't delete it.

## Repository map

```
packages/css/themes/themes.mjs     Tokens: base colors, accents, radius, fonts, custom colors, renderTheme(). Single source of truth.
packages/css/scss/_bridge.scss     shadcn tokens -> Bootstrap --bs-* variables
packages/css/scss/_layers.scss     Bootstrap 6's cascade-layer order
packages/css/scss/components/      One partial per component (_button.scss …)
packages/css/scss/entries/         Bundle and bridge entry points
packages/css/scss/v5/              Bootstrap 5.3: _bridge.scss, _mixins.scss and components/ (only what differs)
registry/catalog.json              All components: shadcn's 66, Bootstrap-only ones (`origin: "bootstrap"`), Footer (`origin: "project"`, `section: "blocks"`); tier, batch, status, approach
registry/schema.json               JSON Schema for manifests + catalog
registry/<name>/<name>.json        Manifest (built components only)
registry/<name>/<name>.example.html  Reference markup, sections split by <!-- example: Title -->
registry/chart/<type>.example.html   Chart galleries for /docs/charts/<type>/ (area, bar, line, pie, radar, radial, tooltip), same sections, one chart each. Generated: see `npm run build:charts`
registry/<name>/react/             Component source (React and Next.js)
registry/<name>/django/            Django template (Button, Card, Dialog, Table), copied to templates/ui/
registry/_django/                  `django-forms`: the form mixin (bootstrap_forms.py) and the field templates
registry/_v5/_django/              What differs for Bootstrap 5.3
registry/blocks/<name>/            Blocks: <name>.json (registry:block) + react/page.tsx, react/components/*.tsx, html/<name>.html
registry/_v5/<name>/               The component for Bootstrap 5.3: same layout and file names; files marked `"shared": true` in the manifest are the Bootstrap 6 ones
registry/_v5/unsupported.json      What to use instead of the Bootstrap 6 only components (shown by the CLI and the docs)
registry/_lib/utils.ts             cn() helper the components use
packages/cli/src/                  The CLI (`init`, `add`, `diff`, `list`, `theme`): plain ESM, no dependencies, Node 18+. Copied to dist/bin/ (the package's `bin`)
scripts/                           build-css, build-registry, build-cli, build-plan, build-chart-examples, build-brand, typecheck-registry, check-size, test-install, sync-example (+ lib.mjs)
packages/ui-tests/                 Browser tests in Firefox (behavior, axe, screenshots) and how to run them (README.md). axe results that are wrong go in a11y/exceptions.js, per page
typecheck/                         Compilers and tsconfig for `npm run typecheck` (npm workspace, never published)
docs/                              Astro docs site (npm workspace)
docs/src/lib/bootstrap-coverage.ts Every page of Bootstrap 6's docs and where we cover it: drives the Customize, Layout, Content, Forms and Utilities menus, <BootstrapRef /> and /docs/bootstrap/
docs/src/lib/django-snippets.ts    Code and CLI output of the Django guides
docs/src/lib/theme-snippets.ts     Input and output of the `theme` command on the CLI page
docs/src/lib/*-helper.ts           Scripts plain HTML pages need, one function per file. html-helpers.ts puts them in a component page's Notes and says which component needs which on each Bootstrap version
docs/src/lib/logo.mjs              The logo's paths. Single source for the header logo and the generated files in docs/public
examples/django-dashboard/         Django app made with the CLI. Not published to npm
skills/<name>/SKILL.md             Agent skills (playbooks for coding agents), documented at /docs/ai/
.cursor/skills/                    Internal design skills for agents in this repo. Not published. .claude/skills/ links here.
agents/                            Internal plan for maintainers and agents
dist/                              Build output (gitignored, published to npm)
```

## Rules that aren't obvious from the code

### Bootstrap 6 is alpha; check names against the source

- Read `node_modules/bootstrap/scss/**` (or `dist/css/bootstrap.css`) before using a class or token name. Many Bootstrap 5 names are gone: `.form-check` → `.check`/`.radio`, `.form-switch` → `.switch`, `.form-select` → `select.form-control`, `.modal` → `.dialog`, `.offcanvas` → `.drawer`, `.dropdown` → `.menu`, `.text-body-secondary` → `.fg-3`.
- Variants are classes plus a theme: `.btn.btn-solid.theme-primary`, `.btn-outline`, `.btn-text` (ghost), `.badge.theme-danger`.
- Responsive utilities use a prefix: `md:d-flex`, `lg:d-none` (not `d-md-flex`).
- Its JavaScript is ESM-only and reads `document`; load it client-side only.
- Its Sass writes CSS variables without a prefix (`--theme-bg`, `var(--blue-500)`); Bootstrap's build adds `bs-` afterwards with `postcss-prefix-custom-properties`. Read `scss/**` for names and defaults, but write `--bs-*` in our CSS, and never tell users to compile Bootstrap from Sass without that prefix step (`/docs/customize/sass/`).
- Bootstrap plans to rename `data-bs-theme` to `data-bs-color-scheme` (twbs/bootstrap#43438; values and `.theme-*` classes stay). alpha.2 still uses `data-bs-theme`. When an alpha ships the rename, change it everywhere in one PR: `grep -rn "data-bs-theme\|bsTheme" docs/src packages registry skills README.md`.
- Bootstrap's blog runs a series on v6 (`blog.getbootstrap.com`, from 2026-10-08; colors and theming on 2026-12-08). Check a new post against `docs/src/lib/bootstrap-coverage.ts` and the pages it touches.

### Cascade layers

- All shadcn-bootstrap rules go in **`@layer custom`** (Bootstrap's empty slot above `components`/`forms`, below `helpers`/`utilities`).
- **Exception: the bridge's `:root` block is unlayered.** Bootstrap 6 alpha.2 emits its `:root` tokens outside any layer, and unlayered CSS beats every layer. Keep it unlayered and loaded after Bootstrap. If a later alpha moves those tokens into `@layer root`, move the bridge into `custom`. The bridge's `.rounded-*` rules are unlayered too: alpha.2 compiles the radius utilities with literal rem values, and only unlayered CSS can point them back at `--bs-radius-*` above `@layer utilities`. Drop them when Bootstrap's utilities read the variables. Nothing else is unlayered.
- **Bootstrap's own unlayered rules win over `@layer custom`.** Besides `:root` / `:host`, alpha.2 emits `[data-bs-theme=light]`, `[data-bs-theme=dark]`, `.fade`, `.collapse` and `.collapse-horizontal` (with their `prefers-reduced-motion` and `@starting-style` rules) outside any layer. A partial that restyles one of those can't do it by setting the same property or token on the same element in `@layer custom`: target a descendant, or a token the unlayered rule reads but doesn't set (find them as the top-level rules outside `@layer` in `node_modules/bootstrap/dist/css/bootstrap.css`). Alpha.1 also left the `.drawer` token blocks unlayered; alpha.2 moved them into `@layer components`. Check again after each alpha.
- **No `!important` in our partials.** An important declaration in `@layer custom` also beats anything a user writes without `!important`. Layer order and specificity are enough; Input Group and Button Group dropped theirs.
- Every output file starts with the full layer-order statement (`@use "layers"`).

### Tokens

- Edit tokens only in `packages/css/themes/themes.mjs`. The build and the docs theme generator both import it.
- Contrast is tested: `packages/css/test/contrast.test.js` measures the built CSS of both bundles in every base color (rings and input borders 3:1, muted text 4.5:1). Change the token, not the test. `--input` colors borders only; fills mix from `--foreground` (`$input-fill`).
- Colors are `light-dark(light, dark)`. `light-dark()` only accepts colors, so never wrap lengths or percentages in it.
- `--font-sans` and `--font-mono` are tokens too (`fonts` in `themes.mjs`). Don't declare them in the bridge: its `:root` block is unlayered and would beat every theme file. The bridge only maps them onto `--bs-body-font-family` and `--bs-font-mono`.
- `[data-sb-theme]` re-applies the bridge inside a subtree, so scoped themes work. Keep that selector on the bridge.
- Component variables: `--bs-*` only for names Bootstrap 6 defines (check `dist/css/bootstrap.css`); set them to restyle a Bootstrap component, never invent one. Every variable shadcn-bootstrap adds is `--sb-<component>-*`, whether on its own components (`--sb-chart-*`, `--sb-footer-*`) or on Bootstrap's (`--sb-card-spacing`, `--sb-popover-offset`), so a later Bootstrap alpha can't define the same name. shadcn's theme tokens (`--primary`, `--radius`, `--chart-1`) keep their own names. If an alpha ships a component we built (a chart, say), move our names onto its `--bs-*` ones in one PR.

### Components

- Keep them thin: map props to Bootstrap classes; no behavior. A component renders the same classes as its example HTML, so one CSS file serves React and plain HTML.
- A component that covers both a Bootstrap component and a shadcn/ui one is a superset: Bootstrap's structure and every part it documents, plus shadcn/ui's parts, props, look and examples. Card is the model: `.card-header` with a plain label is Bootstrap's cap, one that holds a `.card-title` or `.card-description` is shadcn/ui's header (no fill, no rule, and the card's footer matches), `size="sm"` is `.card-sm`, and `--sb-card-spacing` is shadcn/ui's `--card-spacing`. Don't drop one side's examples when adding the other's.
- Rows, columns and containers are components in framework code: `<Row>`, `<Col>` and `<Container>` from Grid (`registry/grid`, no CSS of its own: `hasCss()` in `docs/src/lib/catalog.ts`). Use them in blocks and hand-written framework snippets instead of `<div className="row">`; example HTML keeps Bootstrap's classes, and `mapGrid()` in `docs/src/lib/frameworks.ts` turns them into the components for the framework tabs. Bootstrap's 2xl breakpoint is the `xxl` prop.
- APIs match shadcn: React has `variant`, `size`, `asChild`, `buttonVariants()`, `data-slot`, React 19 ref-as-prop (no `forwardRef`). A React part with `asChild` passes its child through the file's own `resolveChild()` before `isValidElement` (copy it from `button.tsx`): in `next dev` a child from a Server Component arrives as a lazy reference, not an element.
- Components import `cn` from `@/lib/utils`.
- **Django templates follow the markup.** When the markup of Button, Card, Dialog, Table or Field changes, change its template too (`registry/<name>/django/`, `registry/_django/field.html`, and the `_v5` ones), run `npm run build && npm run example:sync`, then `npm run test:install -- --framework django`.
- A behavior the React component adds to Bootstrap's (Select, Combobox, Dropdown Menu, Menubar, Context Menu, Hover Card, and Tooltip on 5.3) also needs its plain HTML script in `docs/src/lib/*-helper.ts`. Change both together.

### Bootstrap 5.3

`node_modules/bootstrap5` is Bootstrap 5.3 (check names in its `dist/css/bootstrap.css`), `node_modules/bootstrap` is Bootstrap 6. A component supports 5.3 when `registry/_v5/<name>/` exists; there is no list to update, and the docs, the CLI and the bundle follow the folder.

- **Share before copying.** A manifest entry with `"shared": true` uses the Bootstrap 6 file (or its Sass partial) unchanged. Use it whenever every class in the file exists in Bootstrap 5 or in our v5 CSS. A v5 partial can `@use "../../components/<name>"` and add only the differences. Never `@use` another component's partial: list it in `registryDependencies`.
- **No `@layer` in `scss/v5/`.** Bootstrap 5 is unlayered, and unlayered CSS beats every layer. The build unwraps the layers of shared partials. So order and specificity decide: Bootstrap 5 first, ours after with equal or higher specificity, and utilities must still win.
- **Class names:** Bootstrap 5's class when it has one (`.btn-primary`, `.form-check`, `.modal`, `.d-md-flex`), else the Bootstrap 6 name styled by our v5 CSS (`.btn-text`, `.avatar`), else our own name. `variants` and `bootstrap.classes` in the manifest list the v5 names. The registry build fails on a class only Bootstrap 6 defines.
- **`!important`** only in the bridge, to override Bootstrap 5 utilities that are `!important` themselves.
- **Colors:** the `--bs-*-rgb` triplets keep Bootstrap's values (`oklch()` has none), so replace every rule that reads one. 5.3 is light unless `data-bs-theme="dark"` is set.
- **JavaScript:** Modal, Offcanvas and Dropdown instead of Dialog, Drawer and Menu. Tooltip and Popover don't start themselves: the component creates the instance and disposes of it on unmount.
- File names, exports, props and `data-slot`s match the Bootstrap 6 version, so moving between versions is `add --overwrite`.

### Docs

- **Every snippet shows its output.** Use `<Example>` (rendered output above the code) for HTML/CSS/JSX and `<Terminal>` (output below) for commands. A bare ` ```html `, `css`, `scss`, `jsx`, `tsx` or shell fence in an `.mdx` page fails the build (Vite plugin in `docs/astro.config.mjs`). `<CodeBlock>` on its own is only for config files that render nothing (`components.json`).
- **The docs have two versions**, switched in the header (`VersionSwitcher.astro`, `docs/src/lib/versions.ts`). Bootstrap 6 is the default. The Bootstrap 5.3 version of `/docs/<path>/` is `/docs/v5/<path>/`, a file under `docs/src/pages/docs/v5/`. Each version covers only its own Bootstrap and links only its own pages; the 5.3 menus, header links and search are the Bootstrap 6 ones filtered to the pages that exist under `v5/`, so a new file joins them on its own. When you add or change a docs page, do the same for its 5.3 version when 5.3 has the feature.
- The site itself runs on Bootstrap 6, so Bootstrap 5.3 markup is always previewed in a frame: `<V5Example>`, never `<Example>`. Component pages, charts and the theme generator come from `registry/_v5` and the shared examples. Their React code is made from the Bootstrap 6 example of the same title, with the utilities swapped for Bootstrap 5's (`docs/src/lib/v5-usage.ts`); an example that doesn't convert completely shows its HTML alone. Run `npm run build` before `docs:dev`: these pages read `dist/css/v5` and `dist/registry/v5`.
- Component examples get React and HTML tabs from `<Example frameworks>`. The React version is generated from the HTML by `docs/src/lib/frameworks.ts`; teach its `map()` any new markup instead of hand-writing framework code.
- **MDX strips leading spaces from multi-line strings inside indented JSX attributes.** Put multi-line snippets in an `export const` at column 0 or a TypeScript module (see `docs/src/lib/framework-snippets.ts`), never inline in an attribute.
- CLI output in the docs comes from `docs/src/lib/cli-output.ts` and `initOutput` in `docs/src/lib/framework-snippets.ts`, written to match what `packages/cli/src` prints: change both together. `<Terminal planned>` marks a CLI command; its badge ("from <CLI_VERSION>", currently 0.0.8) shows only while the published `VERSION` is below `CLI_VERSION`, so keep `planned` on them. An option that came later takes its own release: `planned={V5_VERSION}`.
- The menu follows Bootstrap's docs: Customize, Layout, Content, Forms, Components (shadcn/ui's and Bootstrap's in one list), UI Blocks, Charts, Utilities. The menu and pages call the blocks section "UI Blocks" (URLs stay `/docs/blocks/`). A registry component with `section: "blocks"` in the catalog (Footer) is a page section: the docs list it under UI Blocks and serve its component page at `/docs/blocks/<name>/`; build its URL with `componentHref()` from `docs/src/lib/catalog.ts`, never by hand. The Forms menu has an entry for every page of Bootstrap's Forms section (`formsNav`); most link the component page, which Components lists too. Pages in those Bootstrap sections are written the shadcn/ui way (short lead, live previews built from our components, Tailwind equivalents) and end with `<BootstrapRef />`, which links the Bootstrap pages they cover. `docs/src/lib/bootstrap-coverage.ts` lists every Bootstrap docs page; when a Bootstrap alpha adds, renames or drops one, update it there. `<UtilityTable match="^gap-" />` lists a utility family straight from the installed `bootstrap.css`, so reference tables follow each alpha.
- Don't mention or link `agents/` or the implementation plan from the README or the docs site.
- **Never hard-code the package version in the docs.** Use `VERSION` from `docs/src/lib/build-info.ts` (read from `package.json`, which release-please bumps) for npm and CDN URLs, `CLI_VERSION` for anything about the planned CLI, and `V5_VERSION` for Bootstrap 5.3 support. The docs then follow each release with no edits.

### Generated files

- `agents/IMPLEMENTATION_PLAN.md` is generated. Edit `agents/IMPLEMENTATION_PLAN.template.md`; component tables come from `registry/catalog.json`.
- `registry/chart/<type>.example.html` and the chart sections at the top of `registry/chart/chart.example.html` (Area chart … Radial chart) are generated. Edit `scripts/build-chart-examples.mjs` and run `npm run build:charts`; the other sections of `chart.example.html` are hand-written and kept. A new chart type is a new gallery in that script, listed in `registry/chart/chart.json`: the docs give it a page at `/docs/charts/<type>/`, a place in the menu and in the type switcher, and its "How it works" section in `docs/src/components/ChartGuide.astro`.
- The chart blocks, `registry/blocks/chart-<type>-<variant>/` (`chart-area-default`, `chart-pie-donut` ..., shadcn/ui's names), are generated by the same script: one per gallery chart, a React component (`chart-area-default.tsx`, converted with `toReact()` from `docs/src/lib/frameworks.ts`) and a plain HTML page. The script also writes their entries in `registry/catalog.json` `blocks` (after the other `charts` blocks; new ones get the next minor as `release`: change it to the next minor) and deletes folders no gallery makes. Their manifests carry `meta.chart` (`area/default`): the docs show their install command in each chart's code on `/docs/charts/<type>/` and keep them off the UI Blocks category pages.
- Never edit `dist/` or `docs/dist/`.

### Naming

Don't use the shadcn logo or imply endorsement by or affiliation with shadcn. Keep shadcn's MIT notice in `LICENSE`. Do **not** write "unofficial community port" (or "an unofficial community port of shadcn/ui for Bootstrap 6") in AI prompts, skill openers, docs leads, block/component copy, examples, or repeated boilerplate. Name the project `shadcn-bootstrap` and say it targets Bootstrap 6 when that matters. The npm `description` may keep a single short note; the README carries no separate disclaimer.

### Writing (docs, README, skills, comments, examples)

- **US spelling**: behavior, color, gray, center, customize, canceled, license.
- **Framework order**: always React, Next.js, plain HTML, then Django (lists, links, tabs, the docs menu). Code tabs read React / Next.js, HTML.
- No em or en dashes in prose.

### Skills

`skills/` holds agent skills in Bootstrap's format (`npx skills add achingachris/shadcn-bootstrap`): frontmatter `name`, `description` (what it does and "Use when…", under 1024 characters) and `guide` (the matching docs page), then a workflow checklist and steps. They follow the docs, so when a change makes a skill wrong (setup steps, file paths, component APIs, the CLI shipping), update the skill in the same PR. The list on `/docs/ai/` comes from the skills' frontmatter, and each skill gets its own page at `/docs/ai/<name>/` (rendered from its `SKILL.md`, also served raw at `/skills/<name>/SKILL.md`), so a new skill needs no docs edits beyond its place in `ORDER` in `docs/src/lib/skills.ts`.

`.cursor/skills/` is separate and stays off the docs site. It holds skills for designing this repo, not skills a user's project installs:

- `shadcn-bootstrap-design` says how to design a block, a docs page, or component CSS here. Read it before that work.
- `ui-ux-pro-max` is UI UX Pro Max 2.15.0, MIT, vendored from [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (see its `LICENSE` and `SOURCE.md`). Run `python3 .cursor/skills/ui-ux-pro-max/scripts/search.py`. Its palettes, fonts, and a suggestion to skip dark mode do not override `themes.mjs` or the requirement that light and dark both work. The design skill says which parts to keep.

`.claude/skills/` is a symlink to those two folders so Claude Code loads the same files. Do not add either skill to `skills/` or to `ORDER` in `docs/src/lib/skills.ts`.

## Adding a component

1. **Check what Bootstrap 6 already ships before creating anything new.** Search `node_modules/bootstrap/scss/**`, `node_modules/bootstrap/js/src/**` and `node_modules/bootstrap/dist/css/bootstrap.css` for the component or a base for it (Bootstrap 6 has a datepicker, combobox (including Alpha 2 combobox-control), OTP input, stepper, chips and more), and build on it. Write a custom class only when Bootstrap has nothing; record the base in `registry/catalog.json` (`bootstrap`) and pick the tier from it. A Bootstrap component shadcn/ui doesn't have gets `origin: "bootstrap"` and a design that follows shadcn/ui's (its tokens, sizes, variants and part names); the docs list it with the other components. Then read that source and its `--bs-<component>-*` tokens.
2. Write `packages/css/scss/components/_<name>.scss` in `@layer custom`: override tokens first, properties second. Import it in `entries/shadcn-bootstrap.scss`.
3. Write `registry/<name>/react/<name>.tsx`.
4. Add `registry/<name>/<name>.json` listing every file, and `<name>.example.html`. Set `status: "built"` in `registry/catalog.json`.
5. Extend `map()` in `docs/src/lib/frameworks.ts` for the new markup.
6. Add the Bootstrap 5.3 version (below), or its alternative to `registry/_v5/unsupported.json` when it needs JavaScript only Bootstrap 6 has.
7. Run `npm run build`, `npm run lint` and `npm run typecheck:changed`, then check the page in `npm run docs:dev`: light, dark, `dir="rtl"`, keyboard focus, disabled and invalid states. Run `npm run docs:build` too, since a new component adds docs pages (see "Verifying changes").

### Its Bootstrap 5.3 version

When you add or change a component, do the same for 5.3 in the same PR. A shared file follows on its own, but check that the change didn't bring a Bootstrap 6 only class or attribute into it: then stop sharing that file.

1. Write `registry/_v5/<name>/<name>.json` (`$schema` is `../../schema.json#/$defs/manifest`) and `<name>.example.html`, marking as `"shared": true` what works unchanged.
2. Write only the files that differ: `packages/css/scss/v5/components/_<name>.scss`, `registry/_v5/<name>/react/`.
3. Run `npm run build`, `npm run lint` and `npm run typecheck -- --v5 --component <name>`. Then open the example markup on `node_modules/bootstrap5/dist/css/bootstrap.css` and `dist/css/v5/shadcn-bootstrap.css`: light, dark, `dir="rtl"`, keyboard focus, disabled and invalid.

## Adding a block

Blocks are listed in `blocks` in `registry/catalog.json` (a status per framework) and live in `registry/blocks/<name>/`.

1. Write the block like an installed Next.js project: `react/page.tsx` (default export, `target` such as `app/login/page.tsx`), its parts in `react/components/*.tsx` (installed to `components/`), data in a `file` with a `target`. Import `@/components/ui/<component>`, `@/lib/utils` and `@/components/<part>`, as shadcn's blocks do.
2. No `next/*` imports (plain `<a>`, `<img>`): the docs preview renders the same file outside Next.js. `"use client"` only where state lives.
3. Layout with `<Row>` and `<Col>` (Grid, listed in `registryDependencies`) for columns, and Bootstrap 6 utilities for the rest (check each name in `node_modules/bootstrap/dist/css/bootstrap.css`; the spacing scale differs from Tailwind's: `p-7` is 1.5rem, `p-11` is 2.5rem). A grid on a component (`<Field className="d-grid grid-cols-2">`, `<CardContent>`) stays on that component. Use the components for everything else, and `lucide-react` for icons (listed in `dependencies`). When no utility exists (a dark-mode filter, a breakpoint-dependent max width), add a CSS module next to the file that uses it (`page.module.css`, `components/<part>.module.css`), with its rules in `@layer custom`; images point at `/placeholder.svg` (`docs/public/placeholder.svg` in the docs). Charts are our CSS charts, not Recharts; toasts are `toast`, not sonner. A dropdown menu inside a sidebar takes Bootstrap options on its trigger instead of shadcn's `isMobile` switch: a responsive placement (`data-bs-placement="bottom-start md:end-start"`) and `data-bs-strategy="fixed"`, so the sidebar's scroll area doesn't clip it. A Select in a scroll area (a table cell) takes `data-bs-strategy="fixed"` on its trigger and `--bs-menu-min-width` on its content, since the list can't size itself to the trigger there. Bootstrap's responsive prefixes are media queries; shadcn's `@container` variants (`@container/main`, `@[540px]/card`) become `@container` rules in a CSS module, with `container-type` set in the same module.
4. Add `<name>.json` (`$defs/block` in `registry/schema.json`): every file with its `framework`, the components in `registryDependencies`, the npm packages the React files import in `dependencies`, `meta.iframeHeight` for the preview. Set the framework to `"built"` in the catalog entry.
   The plain HTML page, `html/<name>.html` (`framework: "html"`, `type: "page"`), is a full document that links Bootstrap 6, shadcn-bootstrap's bundle and, when the block uses `data-bs-*` behavior, Bootstrap's JavaScript from the CDN; CSS-module rules go in a `<style>`. Its markup must match what the React page renders (same classes, same `data-*` attributes the CSS reads, Bootstrap 6 names such as `lg:col-4`): compare it with `/view/<name>/`. Select and Calendar add `data-bs-toggle` (and Select `data-bs-placeholder`) only once mounted, so write those on the HTML page. Images point at `https://shadcn-bootstrap.pages.dev/placeholder.svg`, not `/placeholder.svg`: a downloaded page has no placeholder of its own.
5. Links stay plain `<a>`: Next.js projects can swap in `next/link`.
6. Run `npm run build` and `npm run typecheck:changed` (it checks the changed blocks, staged at their install paths; `npm run typecheck -- --block <name>` checks one by name), plus `npm run docs:build` when the catalog or the manifest changed. Then check `/docs/blocks/<category>/` and `/view/<name>/` in `npm run docs:dev`: light, dark, `dir="rtl"`, the phone width and keyboard focus. Check it in a real app too. Reuse the example apps in `../shadcn-examples/<react|next>` when that checkout exists: `node ../shadcn-bootstrap/dist/bin/cli.js add <name> --overwrite` from the app's folder reads the local `dist/registry`. Then run only that app's Playwright project. Don't scaffold a scratch Vite or Next app, and don't install Playwright or Chromium again, when those apps are there.

## Verifying changes

- `npm test` runs the suites that need no browser. After changing a component's markup, behavior or colors, run its pages in the browser suite too: `npm run test:browser -- -t select`. Otherwise verification is: `npm run build` (the registry build fails on invalid manifests), `npm run lint`, `npm run typecheck:changed`, and a look at affected pages in the browser.
- Keep checks proportional to the change. CI runs the full `npm run typecheck`, `npm test` and `npm run docs:build` on every PR, so don't repeat them locally after a small change:
  - CSS/SCSS-only changes: `npm run build:css` and `npm run lint`. No typecheck needed.
  - Component or block sources: `npm run typecheck:changed`, not the full `npm run typecheck`.
  - `npm run docs:build` only when `docs/**`, an `*.example.html`, `registry/catalog.json` or a manifest changed. Otherwise check the page in `npm run docs:dev`.
- Never run `typecheck` and `docs:build` at the same time: both are CPU-heavy, and together they slow each other down. Run a long check in the background and wait for its completion notification. Don't poll it with `sleep` loops or `while pgrep …; do sleep …; done`.
- `npm run typecheck` (`scripts/typecheck-registry.mjs`) copies the component sources into the layout the CLI installs them in (`components/ui/`, `registry/_lib/utils.ts` as `@/lib/utils`) under `typecheck/.stage/`, then runs `tsc` with `strict`; `--changed [base]` (`npm run typecheck:changed`) picks those runs from `git diff <base>...HEAD` and `git status`; each block gets a run of its own, staged at their install paths. Errors point at the `registry/` files. The compiler versions live in `typecheck/package.json`; bump them there when the supported React version changes.
- In docs previews, colors animate over 150ms; wait before judging a screenshot after toggling light/dark.

## Git and releases

**Branches:** feature branch → `dev` → `main`.

- `dev` is the default branch. Branch from a freshly pulled `dev` and open PRs **into `dev`**. PRs are squash-merged, so the **PR title** becomes the commit message on `dev` and must be a Conventional Commit (`feat(registry): …`, `fix(docs): …`). Release notes and version bumps come from these.
- Never open a PR into `main`; the maintainer rejects them. Only the maintainer merges `dev` → `main`, with a merge commit so each Conventional Commit reaches `main` intact. The `source-branch` check (`.github/workflows/pr-target.yml`) flags any PR into `main` that isn't from `dev` or release-please.
- A ruleset on `main` blocks direct pushes, force pushes and deletion for everyone: `main` only changes through merge-commit PRs. Once release-please runs as a GitHub App (below), it can also require the `build` and `source-branch` checks; before that, requiring them would block every release PR, because CI doesn't run on it.

**Releases are automated with release-please** (`.github/workflows/publish.yml`, `release-please-config.json`, `.release-please-manifest.json`):

1. Each push to `main` updates a release PR that bumps `package.json`, updates `.release-please-manifest.json` and writes `CHANGELOG.md`.
2. When the maintainer merges the release PR, the same workflow tags the release, creates the GitHub release, runs lint and the tests, and runs `npm publish` through npm trusted publishing (OIDC, no token). npm's staged publishing may hold the version for the maintainer's approval.
3. Afterwards, `main` is merged back into `dev` so `dev` has the new version and changelog.

**Versions are semver.** `major.minor.patch`, each part a whole number: 0.2.10 comes after 0.2.9. The policy for users is on `/docs/support/`; keep the two in step.

| Change | Commit | Before 1.0 | From 1.0 |
| --- | --- | --- | --- |
| Bug, accessibility or style fix | `fix:` (also `perf:`, `revert:`) | 0.2.0 → 0.2.1 | 1.0.0 → 1.0.1 |
| New component, block or CLI option | `feat:` | 0.2.1 → 0.3.0 | 1.0.1 → 1.1.0 |
| Breaking change | `feat!:`, `fix!:` or `BREAKING CHANGE:` | 0.3.0 → 0.4.0 | 1.1.0 → 2.0.0 |
| Docs site, tests, CI or tooling only | `docs:`, `test:`, `ci:`, `chore:`, `build:`, `style:`, `refactor:` | No release | No release |

- Breaking means a renamed or removed class, token, prop, `data-slot`, CLI option or registry path, or a new required Bootstrap version.
- The types without a release are `hidden` in `release-please-config.json`. They reach no changelog either, so a change users should read about is a `fix:` or a `feat:`.
- Never reuse a version number or encode a patch in extra digits.
- npm never takes a version twice, and semver ranks 0.0.41 and 0.1.0 (both published by mistake) above 0.0.9. That is why 0.2.0 follows 0.0.9.

**Forcing a version.** Put `"release-as": "<version>"` in the package's entry in `release-please-config.json`, and remove it in the first PR after that version is out: while it's there, release-please proposes the same version again. Use it for 0.2.0, for a pre-release and for 1.0.0. A `Release-As:` commit footer does the same, but only when it survives the squash merge as the commit's last paragraph.

**Pre-releases** are `0.3.0-beta.1`, set with `release-as` together with `"prerelease": true` (GitHub then marks the release as one). The publish job reads the version: one with a hyphen goes out under `--tag next`, never `latest`. To end a pre-release series, set `release-as` to the final version and drop `prerelease`, then remove `release-as` once it's published.

**A release whose npm step failed** is published by hand: Actions > Publish > Run workflow, with its tag. The job refuses a tag that doesn't match `package.json`, and publishes a version older than npm's `latest` under `previous`, so `latest` never moves back.

**CI on the release PR.** Pull requests opened with `GITHUB_TOKEN` don't start workflows. When the repository has the `RELEASE_APP_CLIENT_ID` variable and the `RELEASE_APP_PRIVATE_KEY` secret of a GitHub App (Contents and Pull requests: read and write), release-please opens its PR as that App and CI runs on it. Without them the workflow falls back to `GITHUB_TOKEN`.

**Keeping docs in step with releases.** Version strings in `README.md` are bumped by release-please (`extra-files` in `release-please-config.json`, generic updater): a line ending in `<!-- x-release-please-version -->`, or a block between `<!-- x-release-please-start-version -->` and `<!-- x-release-please-end -->`. The updater replaces only the **first** semver on each marked line (and on each line in a block); later ones stay as they are (the releases that bumped the Status line left `6.0.0-alpha.2` after it alone). So a marked line holds one version, the package's, and any other version on it (such as `bootstrap@6.0.0-alpha.2`) goes on a line that isn't marked; a Bootstrap version placed before the package version on a marked line would be the one replaced. That is why the README's Status line and the Bootstrap pin are separate paragraphs. When you add a versioned URL to the README, mark it.

Release-please only bumps numbers. When a release changes what's true (the package or CLI is published, a component ships, a "planned" feature lands), update the prose too, in the same PR or straight after the merge-back into `dev`:

- `README.md`: the **Status** paragraph, install sections, "planned for" notes.
- Docs: the note at the top of `docs/src/pages/docs/installation.mdx`. If the CLI's first release goes out under a number other than `CLI_VERSION`, correct `CLI_VERSION`; the same goes for `V5_VERSION` and Bootstrap 5.3 support.
- `release` in `registry/catalog.json`: when a component is built, set it to the version it will ship in (a new component is a `feat:`, so the next minor: `0.3.0` after `0.2.x`). The docs show "Built · unreleased" until `package.json` reaches that version, then "Built". If a release goes out under a different number, correct `release` for the components it shipped. Planned components keep their target milestone (`1.0.0`, `1.1.0`, `1.x`).
- `stability` in `registry/catalog.json`: `/docs/support/` shows `beta` without it, or `experimental` in tiers 3 and 4. Raise it to `stable` only when the component has behavior tests, axe, screenshots and a screen reader pass recorded in `accessibility.mdx`, with the date of that pass in `screenReader` (the registry build asks for it).
- `docs/src/lib/release-notes.ts`: the hand-written highlights and upgrade steps on `/docs/changelog/`, keyed by version. Write the next version's entry before `dev` goes to `main`, with everything an existing project has to change. If a release goes out under a different number, rename its key.
- Then check with `npm view shadcn-bootstrap versions` and a jsDelivr URL that the version you're describing is really published.

Never edit `version` in `package.json`, `.release-please-manifest.json` or `CHANGELOG.md` by hand, never run `npm version` or `npm publish` yourself, and keep the workflow file named `publish.yml` (npm's trusted publisher is registered for that name).
