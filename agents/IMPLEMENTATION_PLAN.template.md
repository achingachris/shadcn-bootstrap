# shadcn-bootstrap: Implementation Plan

Last updated 26 Dec 2026 · owner: Chris Achinga

> Internal working plan for maintainers and coding agents. Not linked from the README or the docs site. The component tables are generated from `registry/catalog.json` by `npm run build` (template: `agents/IMPLEMENTATION_PLAN.template.md`); edit the template, not this file.

This is the working plan for building shadcn-bootstrap. It turns the Build & Release Plan into tasks with file paths and acceptance criteria, records the decisions made since, and tracks every component. Check items off as they land.

> **Unofficial community port.** shadcn-bootstrap is not affiliated with or endorsed by shadcn. shadcn/ui is MIT licensed; its copyright notice is kept in [LICENSE](../LICENSE).

## Goal

Give Bootstrap 6 projects the shadcn/ui look and the shadcn "own your code" workflow. shadcn-bootstrap adds design tokens, a bridge onto Bootstrap's `--bs-*` variables, per-component CSS, and shadcn-style components, copied into your project (by the CLI from 0.0.8, or by hand from `node_modules/shadcn-bootstrap/dist/registry/`).

**Primary audience: React and Next.js apps.** They get components with shadcn's structure and props (`<Button variant="outline" size="sm">`, `<Card>`, `<CardHeader>`, `<CardTitle>`…) that render Bootstrap 6 classes. Bootstrap's own JavaScript (`data-bs-*` attributes, delegated on `document`) supplies the behavior. **Plain HTML and Django projects** keep the Bootstrap markup and use the same CSS.

**Shipped (0.0.9 on npm and jsDelivr):** tokens + bridge, all 66 of shadcn's components, the Bootstrap-only components and Footer as CSS plus React components, more than 500 blocks for React, Next.js and plain HTML, the registry (`dist/registry`), a precompiled CSS bundle, the `init` / `add` / `diff` / `list` CLI, Bootstrap 5.3 versions of the components, per-framework setup guides, the docs site with a theme generator, a shadcn/ui migration guide and agent skills.

**Next (0.2.0):** removes the Vue and Angular versions (0.0.9 is the last release with them; their sources stay on the `legacy/vue-angular` branch), meets WCAG 2.2 AA contrast, adds the `theme` command and Django support to the CLI, limits the Bootstrap peer range to tested versions, and tests components and installs in CI. It follows 0.0.9 because 0.0.41 and 0.1.0 were published by mistake and semver ranks both above 0.0.9.

**v1.0 bar:** a stable Bootstrap 6, every component marked stable meeting its definition (behavior tests, axe, screenshots, a recorded screen reader pass), and the written version, deprecation and support policy (`/docs/support/`) followed for the releases before it.

**Out of scope for v1:** components published as npm packages (they're copied, as in shadcn), Svelte/Solid components, forking or recompiling Bootstrap, Bootstrap 5.2 and earlier, blocks for Bootstrap 5.3, chart libraries (charts are CSS only), components for server frameworks other than Django.

## Decisions and corrections

Checked against `bootstrap@6.0.0-alpha.2` (npm `next` tag) on 5 Dec 2026.

| Topic | Decision |
| --- | --- |
| Cascade layer | Bootstrap 6 declares `@layer colors, config, root, reboot, layout, content, forms, components, custom, helpers, utilities;`. The `custom` layer is empty and meant for user CSS. **All shadcn-bootstrap rules go in `@layer custom`** (the release plan said `components`): they beat Bootstrap's components and forms regardless of specificity and still lose to helpers/utilities. Every output file starts with the full layer-order statement so load order can't reorder layers. |
| Bridge is unlayered | `bootstrap@6.0.0-alpha.2` declares a `root` layer but emits its `:root` tokens **outside any layer**, and unlayered CSS beats every layer. The bridge's `:root` block is therefore unlayered and must load after Bootstrap. Everything else stays in `@layer custom`. Re-check on each alpha; if Bootstrap moves its tokens into `@layer root`, move the bridge into `custom`. |
| Color modes | Tokens use `light-dark()`. Bootstrap 6 sets `color-scheme: light dark` on `:root` and switches with `[data-bs-theme="light"/"dark"]`, so tokens follow the OS by default and any subtree can be forced. |
| Token source | Tokens live in `packages/css/themes/themes.mjs` (data + `renderTheme()`), not SCSS. The build and the docs theme generator import the same module, so the generator outputs exactly what ships. |
| Package | One npm package at the repo root (`package.json`), building into root `dist/`. The release plan's `packages/css/package.json` and `packages/css/registry/` paths are dropped. |
| Component CSS | Single source: `packages/css/scss/components/_<name>.scss`. `registry/<name>/` holds only the manifest and example HTML; the registry build compiles `dist/registry/<name>/<name>.css`. |
| v1 bar | The release plan said Tiers 1 + 2 were the v1.0 bar (55 components once Calendar and Date Picker moved to Tier 2: Bootstrap 6 ships a Datepicker). All 66 are built and released as of 0.0.4, so the bar moved to a stable Bootstrap 6, tested components and a written support policy (see Goal). |
| Bootstrap 6 renames | `.form-check` → `.check` / `.radio`; `.form-switch` → `.switch`; `.form-select` → `select.form-control`; `.modal` → `.dialog`; `.offcanvas` → `.drawer`; `.dropdown` → `.menu`; `.ratio` → `.ratio-16x9` etc. New: `.chip` (presentation), `.stepper`, `.otp`, `.prose`, `.avatar`, `.combobox` / `.combobox-control` (Alpha 2 replaces Chip input), `.dialog-2xl`; Datepicker under `scss/forms`. |
| Variants | shadcn variants map to Bootstrap 6 classes, not new class names: default = `.btn-solid.theme-primary`, destructive = `.theme-danger`, outline = `.btn-outline`, ghost = `.btn-text`. Un-themed `.btn-outline` / `.btn-text` are restyled to shadcn's neutral outline/ghost. |
| Primary audience | React and Next.js, with shadcn's component structure. Vue and Angular were supported from 0.0.4 to 0.0.9 and dropped after it. Plain HTML keeps Bootstrap markup. |
| Components | Copied into the user's project, never installed from npm. **React/Next.js:** function components in `components/ui/<name>.tsx` (React 19, ref as a prop, no `forwardRef`), shadcn's props (`variant`, `size`, `asChild`), `buttonVariants()`-style helpers, `data-slot` attributes, `cn` from `@/lib/utils`. 38 of the 78 React components start with `"use client"` (those that keep state, context or effects: Dialog, Tabs, Select, Toggle and others); the rest are plain function components, and server components can import all of them. They render the same Bootstrap classes as the example HTML, so one CSS file per component serves React and plain HTML. Sources live in `registry/<name>/react/` and are type-checked against React 19. |
| Framework setup | CSS: Bootstrap first, then shadcn-bootstrap, imported once at the app root (Next.js `app/layout.tsx`, Vite `main.tsx`). JavaScript: Bootstrap 6 is ESM and reads `document`, so it loads client-only (Next.js client component `useEffect`); in client-only Vite apps a top-level `import "bootstrap"` is fine. |
| Docs syntax | Every component example has **React / Next.js** and **HTML** tabs. The React version is generated from the one HTML example at build time (`docs/src/lib/frameworks.ts` maps Bootstrap markup to components), so it can't drift. One choice applies site-wide. |
| Docs stack | Astro (decided). MDX prose; every HTML/CSS snippet renders its output; commands show their output. |
| Bootstrap 5.3 | Supported next to Bootstrap 6, which stays the default (decided 25 Dec 2026; built in the repository, ships in 0.0.9). A registry of its own (`registry/_v5/` to `dist/registry/v5/`) with the same component names, props and tokens, sharing every file that works unchanged; its CSS (`packages/css/scss/v5/` to `dist/css/v5/`) is unlayered, because Bootstrap 5 is. The CLI picks the version once (`init --bootstrap 5`) and stores it in `components.json`. All components except Select, Combobox, Calendar, Date Picker, Input OTP, Password Strength and Nav Overflow, which need Bootstrap 6 JavaScript. Blocks are Bootstrap 6 only. The docs have a version switcher: `/docs/v5/<path>/` is the 5.3 version of `/docs/<path>/`. |
| Versions | Semver from 0.2.0: `fix:` is a patch, `feat:` a minor, a breaking change a minor before 1.0 and a major after it. `docs:` and `chore:` open no release. Pre-releases go out under npm's `next` tag. Rules in AGENTS.md, "Git and releases". |
| Bootstrap range | `^5.3.0 \|\| 6.0.0-alpha.2`: exactly the Bootstrap 6 version that was tested. Each alpha is a planned upgrade; Dependabot skips `bootstrap` and `bootstrap5`. |
| Stability | One level per component on `/docs/support/`: `stability` in the catalog, else `beta`, or `experimental` in tiers 3 and 4. Nothing is `stable` until its screen reader pass is recorded. |
| Browsers | Chrome and Edge 138, Firefox 147, Safari 26 for both builds. Measured on 26 Dec 2026: the Bootstrap 5.3 examples render the same in Firefox 128 and 140, except that Popover opens in the middle of the screen, Textarea doesn't grow and smooth charts are straight; Firefox 120 breaks (no `:has()`). The minimums stay, because older Chrome, Edge and Safari weren't tested. |
| Tests | Vitest for the CLI: unit tests for wiring and config, plus `init` + `add button` on fixture projects for each framework. Behavior and axe tests in Firefox through WebdriverIO, install tests in fresh Next.js, Vite and Django projects, and screenshots as a report. |

## Repo layout

```
package.json                      published "shadcn-bootstrap" (npm workspaces: docs, typecheck)
packages/css/themes/themes.mjs    tokens: base colors, accents, radius, renderTheme()
packages/css/scss/
  _layers.scss _bridge.scss _mixins.scss
  components/_<name>.scss         one partial per component
  entries/shadcn-bootstrap.scss   bridge + all components (build prepends tokens)
  entries/bridge.scss
  v5/                             bridge, mixins and partials for Bootstrap 5.3 (only what differs)
registry/catalog.json             all components (shadcn's 66, Bootstrap-only ones with origin "bootstrap", Footer with origin "project"): tier, batch, status, v6 base, approach
registry/schema.json              JSON Schema for manifests + catalog
registry/<name>/<name>.json       manifest (built components only)
registry/<name>/<name>.example.html  reference markup, split by <!-- example: Title -->
registry/<name>/react/<name>.tsx  React / Next.js component ("use client" only where state lives)
registry/_v5/<name>/              the Bootstrap 5.3 version of a component; unsupported.json has the alternatives
registry/_lib/utils.ts            cn() helper
registry/blocks/<name>/           blocks (page layouts): <name>.json + react/page.tsx, react/components/*.tsx
scripts/build-css.mjs             dist/css: bundle, tokens, bridge, themes (+ .min, maps)
scripts/build-registry.mjs        validates registry, writes dist/registry (+ sha256 per file)
scripts/build-plan.mjs            regenerates agents/IMPLEMENTATION_PLAN.md from this template and the catalog
scripts/build-chart-examples.mjs  chart galleries (committed output)
scripts/build-brand.mjs           logo and Open Graph files for docs/public (committed output)
scripts/typecheck-registry.mjs    stages the sources and runs tsc (typecheck/ workspace)
skills/<name>/SKILL.md            agent skills, documented at /docs/ai/
.github/workflows/                ci.yml, publish.yml (release-please + npm publish), pr-target.yml (source-branch check)
release-please-config.json        release-please settings (+ .release-please-manifest.json)
docs/                             Astro docs site (deployed on Cloudflare Pages from main)
packages/cli/src/                 zero-dep CLI, copied to dist/bin/
packages/ui-tests/                behavior, axe and screenshot tests in Firefox
examples/django-dashboard/        Django app made with the CLI
```

## Phases

### Phase 1: Setup
- [x] npm name `shadcn-bootstrap` confirmed free (22 Nov 2026)
- [x] Name reserved: `0.0.0-stage` placeholder, then `0.0.1` on npm; repo at github.com/achingachris/shadcn-bootstrap
- [x] Root package, npm workspaces (`docs`, `typecheck`), `.editorconfig`, `.gitignore`, Stylelint config, browserslist = Bootstrap 6 floor
- [x] Dev tooling: Dart Sass, PostCSS (autoprefixer, cssnano), Stylelint, Ajv
- [x] `bootstrap@6.0.0-alpha.2` pinned as devDependency; `peerDependencies: ^5.3.0 || 6.0.0-alpha.2` (optional)
- [x] CI workflow (`.github/workflows/ci.yml`, Node 24): typecheck, tests, docs build, browser tests, install tests and the Django example in parallel, gated by the `build` job (AGENTS.md, "Setup and commands")
- [ ] ESLint for `scripts/` and `packages/cli/` (not set up; Stylelint covers the SCSS only)

**Done when:** `npm run build` and `npm run lint` pass in CI on a clean clone. (Met, except ESLint.)

### Phase 2: Tokens + bridge
- [x] `themes.mjs`: shadcn tokens (`--background`, `--foreground`, `--card`, `--popover`, `--primary`, `--secondary`, `--muted`, `--accent`, `--destructive`, `--border`, `--input`, `--ring`, `--radius`, `--chart-1…5`, `--sidebar-*`) as `light-dark()` pairs
- [x] Base colors zinc (default), slate, stone, neutral, gray; accents blue, green, orange, red, rose, violet, yellow; radius presets
- [x] `_bridge.scss`: maps tokens onto `--bs-bg-*`, `--bs-fg-*`, `--bs-border-*`, `--bs-radius-1…9`, `--bs-focus-ring-*`, `--bs-link-*`, `--bs-btn-input-*`, `--bs-control-*`, `--bs-{primary,secondary,danger}-*`
- [ ] Re-check every bridged name on each new Bootstrap alpha (script: diff `--bs-*` names in `bootstrap.css` against the bridge)
- [ ] Side-by-side page vs ui.shadcn.com for typography, surfaces and focus rings

**Done when:** plain Bootstrap markup with the bundle looks like shadcn in light and dark.

### Phase 3: Components
Build in batches (table below). For each component:
1. Read the v6 source (`node_modules/bootstrap/scss/**/_<component>.scss`) and its token map.
2. Write `packages/css/scss/components/_<name>.scss` in `@layer custom`, overriding `--bs-<component>-*` tokens first and properties second. Tokens Bootstrap doesn't define are `--sb-<component>-*`.
3. Write the component: `react/<name>.tsx`, matching shadcn's component names and props. Type-check them.
4. Add `registry/<name>/<name>.json` (listing every file) + `<name>.example.html`; set `status: "built"` in `catalog.json`. If the component introduces new markup, teach `docs/src/lib/frameworks.ts` to map it.
5. Check light, dark, `dir="rtl"`, keyboard focus, disabled and invalid states on the docs page.

- [x] All 78 catalog components built (CSS, React, manifest, example): shadcn's 66, eleven Bootstrap-only components and Footer
- [ ] Visual and accessibility pass on every component, in real framework apps (#22, #27; other open fixes: #23 to #26, #28, #30)

**Done when:** every component is built (met) and passes visual + accessibility checks.

### Phase 4: Registry
- [x] `catalog.json` (all 66) and per-component manifests (files, `registryDependencies`, `cssVars`, variants)
- [x] `build-registry.mjs` validates against `schema.json`, checks file sources, dependency names and catalog status; fails the build on any error
- [x] Output `dist/registry/` with `registry.json` index and sha256 per file (for CLI edit detection)
- [x] Ship the React component sources (`react` file type) and `lib/utils.ts`
- [x] Type-check script in CI (`npm run typecheck`: `tsc` for React 19; versions pinned in `typecheck/package.json`)

### Phase 4b: Blocks
Page layouts built from the components, modeled on shadcn/ui's blocks (dashboard-01, sidebar-01…16, login-01…05, signup-01…05). React / Next.js (App Router) first, then plain HTML (GitHub issue #46), CLI install in #47, chart blocks in #48.
- [x] `$defs/block` in `schema.json` (`type: "registry:block"`, `categories`, npm `dependencies`, `files[].framework` and `target`); `blocks` in `catalog.json` with a status per framework
- [x] `build-registry.mjs` validates `registry/blocks/*/*.json` and writes `dist/registry/blocks/` + `blocks` in `registry.json`; `npm run typecheck` stages each block with its own `@/components/*`
- [x] Docs: `/docs/blocks/` (Featured) and `/docs/blocks/<category>/`, each block previewed live (React islands) at `/view/<name>/` with its files
- [x] Pilot: login-01
- [x] Login and signup: login-02…05, signup-01…05 (CSS modules only for what utilities can't do: the dark-mode cover image and the two-column card width)
- [x] dashboard-01 (CSS area chart instead of Recharts, TanStack table, toast instead of sonner)
- [x] sidebar-01…16 (sidebar CSS: menu actions inside a dropdown, open-menu highlight, `.sidebar-icon-hidden`)
- [ ] Each phase: one block copied into a fresh `create-next-app` project builds and runs

### Phase 5: CLI (`packages/cli/src`, zero runtime deps, Node 18+)
- [x] Framework detection: `next.config.*` → Next.js; `react` → React; otherwise plain HTML. Vue, Nuxt and Angular are still recognized, to stop and name 0.0.9. Stored as `framework` in `components.json` (`--framework` overrides)
- [x] `init`: write `components.json`, copy `tokens.css` (per base color) + `bridge.css` + an empty `components/index.css` to the styles folder, `lib/utils.ts` (React), install Bootstrap with the project's package manager, and wire the entry file (idempotent): Next.js `app/layout.tsx` + a `BootstrapClient`, Vite `src/main.*`, plain HTML `index.html`
- [x] `add <names…>`: resolve `registryDependencies`, copy the component for the framework plus its CSS, `@import` it from `components/index.css`, store sha256 in `components.json`, refuse to overwrite edited files without `--overwrite` (edited dependencies are kept). Without an `@/*` alias, `@/` imports are rewritten to relative paths
- [x] `add <block>` (#47): components first, page targets and parts, npm `dependencies` installed (`--no-install` prints them); HTML blocks write the page only
- [x] `diff [names…]`: unified diff of upstream vs local, or the list of changed components
- [x] `list`: available vs installed, components and blocks
- [x] Registry of the CLI's own version read from the package; other versions fetched from jsDelivr and cached in `~/.cache/shadcn-bootstrap/`; custom `registry` URL
- [x] `"bin": { "shadcn-bootstrap": "dist/bin/cli.js" }` in `package.json`
- [x] Fixture tests: `init` + `add button` for Next.js, Vite React and an empty folder
- [x] e2e `init` + `add` in fresh Next.js, Vite React, plain HTML and Django projects that then build (`npm run test:install`)

### Phase 6: Publish
Releases are automated with release-please (see AGENTS.md, "Git and releases"). There is no `release.yml` and no tag-triggered workflow.
- [x] `.github/workflows/publish.yml`: on every push to `main`, release-please opens or updates the release PR (version bump in `package.json`, `.release-please-manifest.json` and the marked README lines, plus `CHANGELOG.md`); merging it tags the release and creates the GitHub release
- [x] The same workflow's `publish` job runs `npm ci`, `npm run build` and `npm publish` through npm trusted publishing (OIDC, no token); npm's staged publishing may hold a version for the maintainer's approval
- [x] `.github/workflows/pr-target.yml`: only `dev` or release-please's branch may open a PR into `main`
- [x] Released: 0.0.1 (starter set), 0.0.2, 0.0.3, 0.0.4 (all 66 components, forced with a `Release-As:` footer), 0.0.41 (also forced), 0.0.5 (Bootstrap-only components, Footer and the first blocks, also forced)
- [x] Lint and tests run in the publish job before `npm publish`; actions are pinned to commit SHAs
- [ ] CI on release-please's PR through a GitHub App (the workflow is ready; the App and the `main` ruleset are the maintainer's)
- [ ] Remove `release-as` from `release-please-config.json` once 0.2.0 is out
- [ ] A smoke test of `npx shadcn-bootstrap@<v> list` before publishing
- [ ] Purge jsDelivr `@latest` after release (manual; not automated)
- [ ] SRI hashes for shadcn-bootstrap's own CDN files in release notes
- [x] v0.0.6: Image and the remaining blocks (their catalog `release`; forced with `Release-As: 0.0.6` in #71)
- [x] v0.0.8: CLI
- [x] v0.0.9: Bootstrap 5.3 versions, chart blocks
- [ ] v0.2.0 (forced with `release-as`)

### Phase 7: Docs + launch
- [x] Astro site: landing, introduction, installation, theming, dark mode, CLI, components index (all 78), component pages, theme generator, charts, changelog, migration guide, AI page with agent skills (`/docs/ai/`), a header jump-to search
- [x] Snippets always show output (`<Example>`, `<Terminal>`; build fails on bare HTML/CSS/JSX/shell fences)
- [x] Framework guides: Next.js (App Router), React (Vite) and plain HTML, each covering install, CSS import order, client-only Bootstrap JS and dark mode
- [x] React / HTML tabs on every example, generated from the HTML (`docs/src/lib/frameworks.ts`); component pages show the source
- [ ] Starter repos (or StackBlitz links) for each framework guide
- [ ] Verify each guide end-to-end in a freshly generated app once the package is published
- [x] Deployed on Cloudflare Pages from `main`, previews for other branches (`docs/vercel.json` only redirects the old address)
- [x] SRI hashes for Bootstrap's CDN files in the install docs (`docs/src/lib/build-info.ts`)
- [ ] SRI hashes for shadcn-bootstrap's own CDN files in the install docs
- [ ] Full-text docs search (only the header jump-to exists)
- [ ] v1.0.0 + launch post (dev.to, Bootstrap and frontend communities, Python Kenya)

### Phase 8: Bootstrap coverage
Everything Bootstrap 6 documents, presented the shadcn/ui way. `docs/src/lib/bootstrap-coverage.ts` lists every page of Bootstrap's docs (its `site/data/sidebar.yml`) and where we cover it; `/docs/bootstrap/` renders it.
- [x] Docs menu in Bootstrap's order: Customize, Layout, Content, Forms, Components (Bootstrap's extras in the same list), Utilities (one page per Bootstrap utility group), each page ending in `<BootstrapRef />`
- [x] Bridge maps success, warning, info and inverse themes onto shadcn-style tokens; Placeholder, Icon link, Hover lift and image thumbnails restyled
- [x] Bootstrap-only components as registry components (`origin: "bootstrap"`): Close Button, Chip, List Group, Floating Label, Password Strength, Stepper, Navbar, Grid, Nav Overflow, Scrollspy
- [ ] Decide whether Input Group moves onto Bootstrap's `.form-adorn`
- [x] Banner: nothing to build, Bootstrap's `scss/_banner.scss` is only its license header (alpha.2)
- [ ] On each Bootstrap alpha: diff its sidebar against `bootstrap-coverage.ts`, re-check every class used in the utility pages

## Components

Status: ✅ built · 🟡 in progress · ⬜ planned. Every catalog component is built. Batch 0 is the starter set (released in 0.0.1), batches 1 to 6 the rest of shadcn's 66 (0.0.4); 0.0.5 added the Bootstrap-only components and Footer; the Release column is the version each ships in.

%%COMPONENT_TABLES%%

## Blocks

Status per framework: ✅ built · ⬜ planned. ★ featured on `/docs/blocks/`.

%%BLOCK_TABLE%%

## Open decisions
- [ ] Package name: keep `shadcn-bootstrap` or rebrand
- [ ] Packaging: one npm package (current) or styles + CLI split
- [ ] Ship small JS extras (toast queue, combobox helpers) in v1 or v1.1
- [x] Docs site stack: **Astro**
- [x] License: **MIT** (with shadcn's notice)

## Risks
| Risk | Mitigation |
| --- | --- |
| Bootstrap 6 is alpha; tokens, classes and layering can change (alpha.2 still emits `:root` tokens outside its declared `root` layer) | Exact pin, CI on each prerelease, all mappings in `_bridge.scss`, a name-diff script |
| Browser floor Chrome/Edge 138+, Firefox 147+, Safari 26+ (Alpha 2) | Same floor, stated in docs; no fallbacks needed for `oklch()`, `color-mix()`, `light-dark()` |
| Tier 3 needed JS Bootstrap doesn't ship | Built with CSS, markup and Bootstrap's plugins where they exist; JS-driven components still need checking in real framework apps (#22) |
| Using the "shadcn" name | No shadcn logo, no implied endorsement or affiliation, shadcn's MIT notice kept in LICENSE; do not repeat "unofficial community port" in prompts, skills, or docs leads (npm description may keep one short note; README has no separate disclaimer). Rename if asked |
| Bootstrap 6 JS touching `document` during server rendering (Next.js) | Guides load it client-only; CLI prints the client-only pattern for SSR frameworks |
| React source and HTML markup drifting apart | Keep components thin (props → classes, no behavior), generate docs usage from one HTML source, type-check in CI |
| Overlap with Shadstrap / Bootwind | Lead with Bootstrap 6 support, first-class React and Next.js guides, and the registry + CLI ownership model |

## v1 launch checklist
- [x] Name reserved (npm package, GitHub repo)
- [x] Naming: no shadcn logo or implied endorsement; do not repeat "unofficial community port" in prompts/skills/docs leads (README has no separate notice)
- [x] LICENSE includes shadcn's MIT notice
- [ ] All 78 components render correctly in light and dark mode
- [ ] Keyboard navigation and visible focus on every interactive component
- [ ] WCAG AA contrast for every theme
- [x] `npx shadcn-bootstrap init && add button` in fresh Next.js, Vite React and plain HTML projects
- [ ] Framework guides checked against the current Next.js and Vite releases
- [x] npm package live, jsDelivr URLs resolving
- [ ] CLI on Node 18+ (macOS, Linux, Windows)
- [ ] SRI hashes in docs and release notes
- [x] README: CDN install, npm install, theming
- [x] README: CLI install
- [x] Docs deployed (Cloudflare Pages) with theme generator
- [x] CHANGELOG (generated by release-please)
- [x] CONTRIBUTING (AGENTS.md covers adding a component to the registry)
- [ ] Launch post and community shares
