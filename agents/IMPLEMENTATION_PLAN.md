# shadcn-bootstrap: Implementation Plan

Last updated 9 Dec 2026 · owner: Chris Achinga

> Internal working plan for maintainers and coding agents. Not linked from the README or the docs site. The component tables are generated from `registry/catalog.json` by `npm run build` (template: `agents/IMPLEMENTATION_PLAN.template.md`); edit the template, not this file.

This is the working plan for building shadcn-bootstrap. It turns the Build & Release Plan into tasks with file paths and acceptance criteria, records the decisions made since, and tracks every component. Check items off as they land.

> **Unofficial community port.** shadcn-bootstrap is not affiliated with or endorsed by shadcn. shadcn/ui is MIT licensed; its copyright notice is kept in [LICENSE](../LICENSE).

## Goal

Give Bootstrap 6 projects the shadcn/ui look and the shadcn "own your code" workflow. shadcn-bootstrap adds design tokens, a bridge onto Bootstrap's `--bs-*` variables, per-component CSS, and shadcn-style components, copied into your project (by the CLI from 0.0.8, or by hand from `node_modules/shadcn-bootstrap/dist/registry/`).

**Primary audience: React, Next.js, Vue and Angular apps.** They get components with shadcn's structure and props (`<Button variant="outline" size="sm">`, `<Card>`, `<CardHeader>`, `<CardTitle>`…) that render Bootstrap 6 classes. Bootstrap's own JavaScript (`data-bs-*` attributes, delegated on `document`) supplies behavior in every framework. **Plain HTML projects** keep the Bootstrap markup and use the same CSS.

**Shipped (0.0.5 on npm and jsDelivr):** tokens + bridge, all 66 of shadcn's components as CSS plus React, Vue and Angular components (0.0.4), the Bootstrap-only components and Footer (0.0.5), the first 27 React/Next.js blocks (dashboard, login, signup, sidebar; 0.0.5), the registry (`dist/registry`), a precompiled CSS bundle, per-framework setup guides, the docs site with a theme generator, a shadcn/ui migration guide and agent skills. Everything else in the catalog is built in the repository and ships in 0.0.6 (`release: "0.0.6"`): Image and the other 416 React/Next.js blocks.

**0.0.8** shipped the `init` / `add` / `diff` / `list` CLI with framework detection (#32). **Next (0.0.9):** chart blocks (#48), Vue and Angular versions of every block (#44, #45, #68, #69), and the fixes the framework example apps turned up (#22). **v1.0 bar:** CLI, every component verified in real framework apps (#22) and the accessibility follow-ups (#27).

**Out of scope for v1:** components published as npm packages (they're copied, as in shadcn), Svelte/Solid components, forking or recompiling Bootstrap, Bootstrap 5.2 and earlier, blocks for Bootstrap 5.3, chart libraries (charts are CSS only), server-framework templates (Django, Jinja and others).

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
| v1 bar | The release plan said Tiers 1 + 2 were the v1.0 bar (55 components once Calendar and Date Picker moved to Tier 2: Bootstrap 6 ships a Datepicker). All 66 are built and released as of 0.0.4, so the bar is now the CLI, verification in real framework apps and accessibility. |
| Bootstrap 6 renames | `.form-check` → `.check` / `.radio`; `.form-switch` → `.switch`; `.form-select` → `select.form-control`; `.modal` → `.dialog`; `.offcanvas` → `.drawer`; `.dropdown` → `.menu`; `.ratio` → `.ratio-16x9` etc. New: `.chip` (presentation), `.stepper`, `.otp`, `.prose`, `.avatar`, `.combobox` / `.combobox-control` (Alpha 2 replaces Chip input), `.dialog-2xl`; Datepicker under `scss/forms`. |
| Variants | shadcn variants map to Bootstrap 6 classes, not new class names: default = `.btn-solid.theme-primary`, destructive = `.theme-danger`, outline = `.btn-outline`, ghost = `.btn-text`. Un-themed `.btn-outline` / `.btn-text` are restyled to shadcn's neutral outline/ghost. |
| Primary audience | React, Next.js, Vue, Angular (decided 22 Nov 2026), with shadcn's component structure. Plain HTML keeps Bootstrap markup. |
| Components | Copied into the user's project, never installed from npm. **React/Next.js:** function components in `components/ui/<name>.tsx` (React 19, ref as a prop, no `forwardRef`), shadcn's props (`variant`, `size`, `asChild`), `buttonVariants()`-style helpers, `data-slot` attributes, `cn` from `@/lib/utils`. 37 of the 77 React components start with `"use client"` (those that keep state, context or effects: Dialog, Tabs, Select, Toggle and others); the rest are plain function components, and server components can import all of them. **Vue:** `<script setup>` SFCs in `components/ui/<name>/`, `as` instead of `asChild`, `v-model` (and `default-checked`) on form controls. **Angular:** standalone, signal inputs, `sb` prefix; directives on native elements (`<button sbButton variant="outline">`, `<input sbInput>`) so forms and a11y work as usual, elements for composites (`<sb-card>`, `<sb-switch>`), as spartan/ui does. All three render the same Bootstrap classes, so one CSS file per component serves every framework. Sources live in `registry/<name>/{react,vue,angular}/` and are type-checked against React 19, Vue 3 and Angular 20. |
| Framework setup | CSS: Bootstrap first, then shadcn-bootstrap, imported once at the app root (Next.js `app/layout.tsx`, Vite `main.tsx`/`main.ts`, Nuxt `css`, Angular `angular.json` `styles`). JavaScript: Bootstrap 6 is ESM and reads `document`, so it loads client-only (Next.js client component `useEffect`, Nuxt `.client` plugin, Angular `afterNextRender`); in client-only Vite apps a top-level `import "bootstrap"` is fine. |
| Docs syntax | Every component example has **React / Next.js**, **Vue**, **Angular** and **HTML** tabs. The framework versions are generated from the one HTML example at build time (`docs/src/lib/frameworks.ts` maps Bootstrap markup to components), so they can't drift. One choice applies site-wide. |
| Docs stack | Astro (decided). MDX prose; every HTML/CSS snippet renders its output; commands show their output. |
| Bootstrap 5.3 | Supported next to Bootstrap 6, which stays the default (decided 25 Dec 2026; built in the repository, ships in 0.0.9). A registry of its own (`registry/_v5/` to `dist/registry/v5/`) with the same component names, props and tokens, sharing every file that works unchanged; its CSS (`packages/css/scss/v5/` to `dist/css/v5/`) is unlayered, because Bootstrap 5 is. The CLI picks the version once (`init --bootstrap 5`) and stores it in `components.json`. All components except Select, Combobox, Calendar, Date Picker, Input OTP, Password Strength and Nav Overflow, which need Bootstrap 6 JavaScript. Blocks are Bootstrap 6 only. The docs have a version switcher: `/docs/v5/<path>/` is the 5.3 version of `/docs/<path>/`. |
| Tests | Vitest for the CLI: unit tests for wiring and config, plus `init` + `add button` on fixture projects for each framework. |

## Repo layout

```
package.json                      published "shadcn-bootstrap" (npm workspaces: docs)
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
registry/<name>/vue/*.vue, index.ts  Vue components + variant helpers
registry/<name>/angular/<name>.ts    Angular components / directives
registry/_v5/<name>/              the Bootstrap 5.3 version of a component; unsupported.json has the alternatives
registry/_lib/utils.ts            cn() helper (React, Vue)
registry/blocks/<name>/           blocks (page layouts): <name>.json + react/page.tsx, react/components/*.tsx
scripts/build-css.mjs             dist/css: bundle, tokens, bridge, themes (+ .min, maps)
scripts/build-registry.mjs        validates registry, writes dist/registry (+ sha256 per file)
scripts/build-plan.mjs            regenerates agents/IMPLEMENTATION_PLAN.md from this template and the catalog
scripts/build-chart-examples.mjs  chart galleries (committed output)
scripts/build-brand.mjs           logo and Open Graph files for docs/public (committed output)
scripts/typecheck-registry.mjs    stages the sources and runs tsc, vue-tsc and ngc (typecheck/ workspace)
skills/<name>/SKILL.md            agent skills, documented at /docs/ai/
.github/workflows/                ci.yml, publish.yml (release-please + npm publish), pr-target.yml (source-branch check)
release-please-config.json        release-please settings (+ .release-please-manifest.json)
docs/                             Astro docs site (deployed on Vercel from main)
packages/cli/src/                 zero-dep CLI, copied to dist/bin/
```

## Phases

### Phase 1: Setup
- [x] npm name `shadcn-bootstrap` confirmed free (22 Nov 2026)
- [x] Name reserved: `0.0.0-stage` placeholder, then `0.0.1` on npm; repo at github.com/achingachris/shadcn-bootstrap
- [x] Root package, npm workspaces (`docs`), `.editorconfig`, `.gitignore`, Stylelint config, browserslist = Bootstrap 6 floor
- [x] Dev tooling: Dart Sass, PostCSS (autoprefixer, cssnano), Stylelint, Ajv
- [x] `bootstrap@6.0.0-alpha.2` pinned as devDependency; `peerDependencies: ^6.0.0-alpha.2` (optional)
- [x] CI workflow (`.github/workflows/ci.yml`, Node 24): `npm ci` → `npm run lint` → `npm run typecheck` → `npm run docs:build` (which runs `npm run build` first)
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
3. Write the components: `react/<name>.tsx`, `vue/*.vue` + `index.ts`, `angular/<name>.ts`, matching shadcn's component names and props. Type-check them.
4. Add `registry/<name>/<name>.json` (listing every file) + `<name>.example.html`; set `status: "built"` in `catalog.json`. If the component introduces new markup, teach `docs/src/lib/frameworks.ts` to map it.
5. Check light, dark, `dir="rtl"`, keyboard focus, disabled and invalid states on the docs page.

- [x] All 77 catalog components built (CSS, React, Vue, Angular, manifest, example): shadcn's 66, ten Bootstrap-only components and Footer
- [ ] Visual and accessibility pass on every component, in real framework apps (#22, #27; other open fixes: #23 to #26, #28, #30)

**Done when:** every component is built (met) and passes visual + accessibility checks.

### Phase 4: Registry
- [x] `catalog.json` (all 66) and per-component manifests (files, `registryDependencies`, `cssVars`, variants)
- [x] `build-registry.mjs` validates against `schema.json`, checks file sources, dependency names and catalog status; fails the build on any error
- [x] Output `dist/registry/` with `registry.json` index and sha256 per file (for CLI edit detection)
- [x] Ship component sources per framework (`react`, `vue`, `angular` file types) and `lib/utils.ts`
- [x] Type-check script in CI (`npm run typecheck`: `tsc` for React 19, `vue-tsc` for Vue 3, `ngc` for Angular 20 with `strictTemplates`; versions pinned in `typecheck/package.json`)

### Phase 4b: Blocks
Page layouts built from the components, modeled on shadcn/ui's blocks (dashboard-01, sidebar-01…16, login-01…05, signup-01…05). React / Next.js (App Router) first; Vue, Angular and plain HTML later (GitHub issues #44, #45, #46), CLI install in #47, chart blocks in #48.
- [x] `$defs/block` in `schema.json` (`type: "registry:block"`, `categories`, npm `dependencies`, `files[].framework` and `target`); `blocks` in `catalog.json` with a status per framework
- [x] `build-registry.mjs` validates `registry/blocks/*/*.json` and writes `dist/registry/blocks/` + `blocks` in `registry.json`; `npm run typecheck` stages each block with its own `@/components/*`
- [x] Docs: `/docs/blocks/` (Featured) and `/docs/blocks/<category>/`, each block previewed live (React islands) at `/view/<name>/` with its files
- [x] Pilot: login-01
- [x] Login and signup: login-02…05, signup-01…05 (CSS modules only for what utilities can't do: the dark-mode cover image and the two-column card width)
- [x] dashboard-01 (CSS area chart instead of Recharts, TanStack table, toast instead of sonner)
- [x] sidebar-01…16 (sidebar CSS: menu actions inside a dropdown, open-menu highlight, `.sidebar-icon-hidden`)
- [ ] Each phase: one block copied into a fresh `create-next-app` project builds and runs

### Phase 5: CLI (`packages/cli/src`, zero runtime deps, Node 18+)
- [x] Framework detection: `next.config.*` → Next.js; `nuxt.config.*` → Nuxt; `angular.json` → Angular; `react` → React; `vue` → Vue; otherwise plain HTML. Stored as `framework` in `components.json` (`--framework` overrides)
- [x] `init`: write `components.json`, copy `tokens.css` (per base color) + `bridge.css` + an empty `components/index.css` to the styles folder, `lib/utils.ts` (React, Vue), install Bootstrap with the project's package manager, and wire the entry file (idempotent): Next.js `app/layout.tsx` + a `BootstrapClient`, Vite `src/main.*`, Nuxt `css` + a `.client` plugin, Angular `styles` in `angular.json`, plain HTML `index.html`
- [x] `add <names…>`: resolve `registryDependencies`, copy the component for the framework plus its CSS, `@import` it from `components/index.css`, store sha256 in `components.json`, refuse to overwrite edited files without `--overwrite` (edited dependencies are kept). Without an `@/*` alias, `@/` imports are rewritten to relative paths
- [x] `add <block>` (#47): components first, page targets and parts, npm `dependencies` installed (`--no-install` prints them); HTML blocks write the page only
- [x] `diff [names…]`: unified diff of upstream vs local, or the list of changed components
- [x] `list`: available vs installed, components and blocks
- [x] Registry of the CLI's own version read from the package; other versions fetched from jsDelivr and cached in `~/.cache/shadcn-bootstrap/`; custom `registry` URL
- [x] `"bin": { "shadcn-bootstrap": "dist/bin/cli.js" }` in `package.json`
- [x] Fixture tests: `init` + `add button` for Next.js, Vite React, Vite Vue, Nuxt, Angular, and an empty folder
- [x] Angular: wire `afterNextRender(() => import("bootstrap"))` into the root component
- [ ] e2e `init` + `add button` in fresh Next.js, Vite React, Vite Vue, Nuxt and Angular projects that then build

### Phase 6: Publish
Releases are automated with release-please (see AGENTS.md, "Git and releases"). There is no `release.yml` and no tag-triggered workflow.
- [x] `.github/workflows/publish.yml`: on every push to `main`, release-please opens or updates the release PR (version bump in `package.json`, `.release-please-manifest.json` and the marked README lines, plus `CHANGELOG.md`); merging it tags the release and creates the GitHub release
- [x] The same workflow's `publish` job runs `npm ci`, `npm run build` and `npm publish` through npm trusted publishing (OIDC, no token); npm's staged publishing may hold a version for the maintainer's approval
- [x] `.github/workflows/pr-target.yml`: only `dev` or release-please's branch may open a PR into `main`
- [x] Released: 0.0.1 (starter set), 0.0.2, 0.0.3, 0.0.4 (all 66 components, forced with a `Release-As:` footer), 0.0.41 (also forced), 0.0.5 (Bootstrap-only components, Footer and the first blocks, also forced)
- [ ] Visual tests and a smoke test of `npx shadcn-bootstrap@<v> list` before publishing (the second needs the CLI)
- [ ] Purge jsDelivr `@latest` after release (manual; not automated)
- [ ] SRI hashes for shadcn-bootstrap's own CDN files in release notes
- [x] v0.0.6: Image and the remaining blocks (their catalog `release`; forced with `Release-As: 0.0.6` in #71)
- [x] v0.0.8: CLI

### Phase 7: Docs + launch
- [x] Astro site: landing, introduction, installation, theming, dark mode, CLI, components index (all 77), component pages, theme generator, charts, changelog, migration guide, AI page with agent skills (`/docs/ai/`), a header jump-to search
- [x] Snippets always show output (`<Example>`, `<Terminal>`; build fails on bare HTML/CSS/JSX/Vue/shell fences)
- [x] Framework guides: Next.js (App Router), React (Vite), Vue (Vite + Nuxt), Angular, each covering install, CSS import order, client-only Bootstrap JS and dark mode
- [x] React / Vue / Angular / HTML tabs on every example, generated from the HTML (`docs/src/lib/frameworks.ts`); component pages show each framework's source
- [ ] Starter repos (or StackBlitz links) for each framework guide
- [ ] Verify each guide end-to-end in a freshly generated app once the package is published
- [x] Deployed on Vercel from `main` (`docs/vercel.json`, previews for other branches)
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

Status: ✅ built · 🟡 in progress · ⬜ planned. Every catalog component is built. Batch 0 is the starter set (released in 0.0.1), batches 1 to 6 the rest of shadcn's 66 (0.0.4); 0.0.5 added the Bootstrap-only components and Footer; the Release column is the version each ships in (components at `0.0.6` are built but unreleased until then).

### Tier 1: CSS on existing Bootstrap parts (34, 34 built)

| | Batch | Component | Bootstrap 6 base | Approach | Release |
| --- | --- | --- | --- | --- | --- |
| ✅ | 0 | Button | `.btn` | `--bs-btn-*` overrides; variants default/secondary/destructive/outline/ghost/link; sizes sm/lg/icon | 0.0.1 |
| ✅ | 0 | Badge | `.badge` | default/secondary/destructive/outline variants | 0.0.1 |
| ✅ | 0 | Card | `.card`, `.card-header`, `.card-body`, `.card-footer`, `.card-img-*`, `.card-img-overlay`, `.card-row`, `.card-subtle`, `.card-translucent`, `.card-group` | Bootstrap's structure and parts on card tokens; shadcn/ui's header (title, description, action), plain footer, `size` and one spacing variable on top | 0.0.1 |
| ✅ | 0 | Alert | `.alert` | default + destructive, icon slot via grid | 0.0.1 |
| ✅ | 0 | Input | `.form-control` | height, input border, ring on focus, file input | 0.0.1 |
| ✅ | 0 | Label | `.form-label` | weight/size, disabled peer state | 0.0.1 |
| ✅ | 0 | Checkbox | `.check` | `--bs-check-*` overrides, indeterminate | 0.0.1 |
| ✅ | 0 | Switch | `.switch` | track/thumb sizes, sm/lg | 0.0.1 |
| ✅ | 1 | Textarea | `.form-control` | `field-sizing: content` auto-grow | 0.0.4 |
| ✅ | 1 | Native Select | `select.form-control` | caret, height parity with Input | 0.0.4 |
| ✅ | 1 | Radio Group | `.radio` | stacked group layout | 0.0.4 |
| ✅ | 1 | Slider | `.form-range` | track/thumb on shadcn tokens | 0.0.4 |
| ✅ | 1 | Field | `.form-field`, `.form-label`, validation | field/label/description/error layout, horizontal variant | 0.0.4 |
| ✅ | 1 | Input Group | `.input-group` | addons, buttons, icons inside | 0.0.4 |
| ✅ | 1 | Toggle | `.btn` + `aria-pressed` (`data-bs-toggle="button"`) | pressed state, outline variant | 0.0.4 |
| ✅ | 1 | Toggle Group | `.btn-group` + `.btn-check` | single/multiple, joined borders | 0.0.4 |
| ✅ | 1 | Button Group | `.btn-group` | joined radii, separator, vertical | 0.0.4 |
| ✅ | 2 | Avatar | `.avatar`, `.avatar-stack` | round, fallback initials, group | 0.0.4 |
| ✅ | 2 | Aspect Ratio | `.ratio-*` | docs + `aspect-ratio` helper | 0.0.4 |
| ✅ | 2 | Breadcrumb | `.breadcrumb` | separators, ellipsis, muted links | 0.0.4 |
| ✅ | 2 | Pagination | `.pagination` | ghost/outline buttons, active state | 0.0.4 |
| ✅ | 2 | Progress | `.progress` | thin track, primary bar | 0.0.4 |
| ✅ | 2 | Skeleton | custom `.skeleton` (Bootstrap's `placeholder-pulse` keyframes) | muted pulse | 0.0.4 |
| ✅ | 2 | Spinner | `.spinner-rotate` on a lucide loader icon | sizes, inherits color, `role="status"` | 0.0.4 |
| ✅ | 2 | Separator | `hr`, `.vr` | horizontal/vertical, border token | 0.0.4 |
| ✅ | 2 | Kbd | `kbd` element (custom) | key cap style, group | 0.0.4 |
| ✅ | 2 | Table | `.table` | header/row/hover/caption/footer | 0.0.4 |
| ✅ | 2 | Item | custom `.item` | media/content/actions layout, variants | 0.0.4 |
| ✅ | 2 | Empty | custom `.empty` | icon/title/description/actions | 0.0.4 |
| ✅ | – | Footer | custom `.footer` (Bootstrap 6 ships no footer; not one of shadcn/ui's components, modeled on its blocks) | brand/description, columns of links in a `nav`, bottom row with copyright and legal or social links; layout follows the footer's width (container query) | 0.0.5 |
| ✅ | 2 | Scroll Area | custom `.scroll-area` | `scrollbar-width` / `scrollbar-color` | 0.0.4 |
| ✅ | 2 | Code Block | `pre` / `code` (custom `.code-block`) | header, line numbers, highlighted/diff lines, wrap toggle, copy-button slot | 0.0.4 |
| ✅ | 2 | Typography | `.prose` + type utilities | h1 to h4, lead, muted, blockquote, lists, inline code | 0.0.4 |
| ✅ | 2 | Direction | `dir` on a `display: contents` wrapper | DirectionProvider; logical properties everywhere | 0.0.4 |

### Tier 2: Restyle Bootstrap 6 JS components (22, 22 built)

| | Batch | Component | Bootstrap 6 base | Approach | Release |
| --- | --- | --- | --- | --- | --- |
| ✅ | 3 | Dialog | `.dialog` | overlay, centered content, header/footer, close | 0.0.4 |
| ✅ | 3 | Alert Dialog | `.dialog` (static) | no dismiss on backdrop, action/cancel footer | 0.0.4 |
| ✅ | 3 | Drawer | `.drawer-bottom` | handle bar, rounded top | 0.0.4 |
| ✅ | 3 | Sheet | `.drawer-start/end/top/bottom` | side sheets, widths | 0.0.4 |
| ✅ | 3 | Popover | native `popover` + CSS anchor positioning, `.popover` look | rich content from markup, popover tokens, no arrow | 0.0.4 |
| ✅ | 3 | Hover Card | `.popover` look, CSS `:hover`/`:focus-within` | open/close delays as transition delays | 0.0.4 |
| ✅ | 3 | Tooltip | `.tooltip` (Bootstrap Tooltip) | foreground bg, small text, arrow | 0.0.4 |
| ✅ | 3 | Toast | `.toast`, `.toast-container` | Sonner-like stack and rich colors (JS queue is an open decision) | 0.0.4 |
| ✅ | 4 | Dropdown Menu | `.menu` | items, shortcuts, checks, sub-menus, separators | 0.0.4 |
| ✅ | 4 | Context Menu | `.menu` on `contextmenu` | trigger docs + tiny helper snippet | 0.0.4 |
| ✅ | 4 | Menubar | `.menu` (Bootstrap Menu) | bar with triggers | 0.0.4 |
| ✅ | 4 | Navigation Menu | `.nav` + `.menu` | mega-menu panels | 0.0.4 |
| ✅ | 4 | Select | `.combobox` (Bootstrap Combobox, no search) | trigger styled like Input, check marks, form value | 0.0.4 |
| ✅ | 4 | Combobox | `.combobox` / `.combobox-control` (Bootstrap Combobox; Alpha 2 replaces Chip input) | button trigger + search, or `.combobox-control` for multiple/custom; empty state | 0.0.4 |
| ✅ | 4 | Tabs | `.nav` + `.tab-pane` (Bootstrap Tab) | muted pill list (shadcn style), line variant, vertical | 0.0.4 |
| ✅ | 4 | Sidebar | `.md:drawer` + Toggler | collapsible (offcanvas/icon), mobile drawer, sidebar tokens | 0.0.4 |
| ✅ | 5 | Accordion | `.accordion`, `details`/`summary` | borderless items, chevron | 0.0.4 |
| ✅ | 5 | Collapsible | `.collapse` | trigger + content | 0.0.4 |
| ✅ | 5 | Carousel | `.carousel` | outline prev/next buttons | 0.0.4 |
| ✅ | 5 | Input OTP | `.otp`, `.otp-input` (Bootstrap OtpInput) | joined slots, separator | 0.0.4 |
| ✅ | 6 | Calendar | `[data-vc="calendar"]` / Datepicker (`data-bs-toggle="datepicker"` + `data-bs-inline="true"`) | restyle Bootstrap Datepicker inline calendar via `--bs-datepicker-*` to shadcn tokens; outline nav; `.calendar` restores bordered panel | 0.0.4 |
| ✅ | 6 | Date Picker | Datepicker popup (`data-bs-toggle="datepicker"`) on `.form-control.date-picker` / `.date-picker-trigger` | Input- or outline-button trigger; popup uses calendar CSS; single and `multiple-ranged` | 0.0.4 |

### Tier 3: Needs JS that Bootstrap doesn't ship (4, 4 built)

| | Batch | Component | Bootstrap 6 base | Approach | Release |
| --- | --- | --- | --- | --- | --- |
| ✅ | – | Chart | custom `.chart` (no Bootstrap chart base; `--chart-1…5` from themes) | `.chart` aliases series tokens; tooltip/legend chrome; area, bar, line, pie, radar and radial charts drawn in CSS from custom properties in the markup, with tooltips, legends and no-script controls; or the app wires a chart library | 0.0.4 |
| ✅ | – | Command | custom `.command` (Combobox is a form select, not a palette) | custom `.command` + Dialog for CommandDialog; no cmdk; app filters | 0.0.4 |
| ✅ | – | Data Table | custom `.data-table` on `.table` | CSS chrome on Table; sorting/filtering stays with the app or a table library | 0.0.4 |
| ✅ | – | Resizable | custom | CSS + markup first; small ESM helper later | 0.0.4 |

### Tier 4: Newest shadcn additions (7, 7 built)

| | Batch | Component | Bootstrap 6 base | Approach | Release |
| --- | --- | --- | --- | --- | --- |
| ✅ | – | Attachment | custom | Custom `.attachment` media/meta/actions with upload states, sizes, orientation, group, trigger | 0.0.4 |
| ✅ | – | Bubble | custom | Custom `.bubble` surface with variants, align, content, optional reactions, group | 0.0.4 |
| ✅ | – | Marker | custom | Custom `.marker` status/separator/border with icon + content | 0.0.4 |
| ✅ | – | Message | custom | Custom `.message` row layout (avatar, align, header/content/footer, group); compose Avatar + Bubble | 0.0.4 |
| ✅ | – | Message Scroller | custom | Custom `.message-scroller` scroll frame composing `.scroll-area`; presentational only | 0.0.4 |
| ✅ | – | Questionnaire | custom `.questionnaire` (compose `.radio` / `.check` / `.form-control` / `.progress` / `.btn` / `.card`; Bootstrap `.stepper` is unrelated) | Custom layout mirroring shadcn Questionnaire parts; no step state; host owns previous/next/skip | 0.0.4 |
| ✅ | – | Trace | custom `.trace` (Collapsible / `details`) | icon/title/description/status; shimmer via skeleton pulse; expand via Collapsible | 0.0.4 |

### From Bootstrap: Bootstrap 6 components shadcn/ui has no counterpart for (11, 11 built)

| | Batch | Component | Bootstrap 6 base | Approach | Release |
| --- | --- | --- | --- | --- | --- |
| ✅ | – | Image | `.img-fluid`, `.img-thumbnail`, `.figure`, `.figure-caption` (content/_images.scss) | responsive and thumbnail imgs, figure + caption, picture wrapper; React asChild for next/image; tokens on card/border/muted | 0.0.6 |
| ✅ | – | Close Button | `.btn-close` | ghost icon button with lucide's X (the icon Dialog and Sheet use) in a box that takes the accent background on hover | 0.0.5 |
| ✅ | – | Chip | `.chip` (scss/_chip.scss) | removable and selectable chips on badge and outline tokens; shares its look with Combobox chips | 0.0.5 |
| ✅ | – | List Group | `.list-group` | bordered list on card tokens, actionable items, flush, numbered, with Badge | 0.0.5 |
| ✅ | – | Floating Label | `.form-floating` (forms/_floating-labels.scss) | label inside Input, Textarea or Native Select that moves up on focus or when filled | 0.0.5 |
| ✅ | – | Password Strength | `.strength` (forms/_strength.scss, Bootstrap Strength JS) | meter segments on muted, destructive and success tokens under a password Input | 0.0.5 |
| ✅ | – | Stepper | `.stepper` (scss/_stepper.scss) | numbered steps with complete, active and upcoming states, horizontal and vertical | 0.0.5 |
| ✅ | – | Navbar | `.navbar` + `.{bp}:navbar-expand`, Drawer (Bootstrap Drawer) | brand, links and actions; collapses into a Drawer on small screens | 0.0.5 |
| ✅ | – | Grid | `.container`, `.row`, `.col-*`, `.row-cols-*`, `.g-*`, `.offset-*` | `Container`, `Row` and `Col` map props to Bootstrap's grid classes; no CSS of its own | 0.0.5 |
| ✅ | – | Nav Overflow | `.nav-overflow` (Bootstrap NavOverflow JS) | links that don't fit move into a More menu | 0.0.5 |
| ✅ | – | Scrollspy | `data-bs-spy="scroll"` (Bootstrap ScrollSpy) on `.nav` | on this page table of contents that marks the section in view | 0.0.5 |

## Blocks

Status per framework: ✅ built · ⬜ planned. ★ featured on `/docs/blocks/`.

| Block | Category | Description | React | Vue | Angular | HTML | Release |
| --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard-01 ★ | dashboard | A dashboard with sidebar, charts and data table | ✅ | ✅ | ✅ | ✅ | 0.0.5 |
| sidebar-01 | sidebar | A simple sidebar with navigation grouped by section | ✅ | ✅ | ✅ | ✅ | 0.0.5 |
| sidebar-02 | sidebar | A sidebar with collapsible sections | ✅ | ✅ | ✅ | ✅ | 0.0.5 |
| sidebar-03 ★ | sidebar | A sidebar with submenus | ✅ | ✅ | ✅ | ✅ | 0.0.5 |
| sidebar-04 | sidebar | A floating sidebar with submenus | ✅ | ✅ | ✅ | ✅ | 0.0.5 |
| sidebar-05 | sidebar | A sidebar with collapsible submenus | ✅ | ✅ | ✅ | ✅ | 0.0.5 |
| sidebar-06 | sidebar | A sidebar with submenus as dropdowns | ✅ | ✅ | ✅ | ✅ | 0.0.5 |
| sidebar-07 ★ | sidebar | A sidebar that collapses to icons | ✅ | ✅ | ✅ | ✅ | 0.0.5 |
| sidebar-08 | sidebar | An inset sidebar with secondary navigation | ✅ | ✅ | ✅ | ✅ | 0.0.5 |
| sidebar-09 | sidebar | Collapsible nested sidebars | ✅ | ✅ | ✅ | ✅ | 0.0.5 |
| sidebar-10 | sidebar | A sidebar in a popover | ✅ | ✅ | ✅ | ✅ | 0.0.5 |
| sidebar-11 | sidebar | A sidebar with a collapsible file tree | ✅ | ✅ | ✅ | ✅ | 0.0.5 |
| sidebar-12 | sidebar | A sidebar with a calendar | ✅ | ✅ | ✅ | ✅ | 0.0.5 |
| sidebar-13 | sidebar | A sidebar in a dialog | ✅ | ✅ | ✅ | ✅ | 0.0.5 |
| sidebar-14 | sidebar | A sidebar on the right | ✅ | ✅ | ✅ | ✅ | 0.0.5 |
| sidebar-15 | sidebar | A left and right sidebar | ✅ | ✅ | ✅ | ✅ | 0.0.5 |
| sidebar-16 | sidebar | A sidebar with a sticky site header | ✅ | ✅ | ✅ | ✅ | 0.0.5 |
| login-01 | auth | A simple login form | ✅ | ✅ | ✅ | ✅ | 0.0.5 |
| login-02 | auth | A two column login page with a cover image | ✅ | ✅ | ✅ | ✅ | 0.0.5 |
| login-03 ★ | auth | A login page with a muted background color | ✅ | ✅ | ✅ | ✅ | 0.0.5 |
| login-04 ★ | auth | A login page with form and image | ✅ | ✅ | ✅ | ✅ | 0.0.5 |
| login-05 | auth | A simple email-only login page | ✅ | ✅ | ✅ | ✅ | 0.0.5 |
| signup-01 | auth | A simple signup form | ✅ | ✅ | ✅ | ✅ | 0.0.5 |
| signup-02 | auth | A two column signup page with a cover image | ✅ | ✅ | ✅ | ✅ | 0.0.5 |
| signup-03 | auth | A signup page with a muted background color | ✅ | ✅ | ✅ | ✅ | 0.0.5 |
| signup-04 | auth | A signup page with form and image | ✅ | ✅ | ✅ | ✅ | 0.0.5 |
| signup-05 | auth | A simple signup form with social providers | ✅ | ✅ | ✅ | ✅ | 0.0.5 |
| nav-01 | nav | A simple navbar with links and actions | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| nav-02 | nav | A site header that floats inset from the page edges | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| nav-03 | nav | A navbar with the brand centered | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| nav-04 | nav | A navbar with a search field | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| nav-05 ★ | nav | A navbar with a mega menu | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| nav-06 | nav | A navbar that stays on screen while the page scrolls | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| nav-07 ★ | nav | A transparent navbar over a hero | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| nav-08 | nav | A sidebar that collapses out of the way | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| nav-09 | nav | A sidebar with nested links | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| nav-10 | nav | An icon-only navigation rail | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| nav-11 | nav | Two sidebars, navigation on the left and context on the right | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| nav-12 | nav | A bottom tab bar | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| nav-13 | nav | Breadcrumbs for the page you are on | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| nav-14 | nav | Tabs with an underline | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| nav-15 | nav | Tabs as pills | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| nav-16 | nav | Vertical tabs | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| nav-17 | nav | Numbered pagination | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| nav-18 | nav | A list that loads more | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| nav-19 | nav | A list that loads as you scroll | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| nav-20 | nav | A stepper | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| nav-21 ★ | nav | A command palette | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| nav-22 | nav | A user menu | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| nav-23 | nav | A workspace switcher | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| nav-24 | nav | A language switcher | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| nav-25 | nav | A theme toggle | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| nav-26 | nav | An announcement bar | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| nav-27 | nav | A skip-to-content link | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| nav-28 | nav | A table of contents | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| nav-29 | nav | A back-to-top button | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| nav-30 | nav | A floating action button | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| header-01 ★ | headers | A centered hero | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| header-02 | headers | A split hero | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| header-03 | headers | A hero with a photograph | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| header-04 | headers | A hero with a film | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| header-05 | headers | A hero with an illustration | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| header-06 | headers | A hero with a form | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| header-07 ★ | headers | A hero with an app screenshot | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| header-08 | headers | A hero with a code snippet | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| header-09 ★ | headers | A hero with a moving gradient | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| header-10 | headers | A hero with a parallax background | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| header-11 | headers | A page header with a title and actions | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| header-12 | headers | A page header with tabs | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| header-13 | headers | A page header with breadcrumbs | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| header-14 | headers | A page header with stats | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| header-15 | headers | A section heading | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| header-16 | headers | A banner header | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| header-17 | headers | A hero with a fixed photograph and color | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-01 | marketing | A logo cloud | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-02 | marketing | A stats strip | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-03 | marketing | A social proof counter | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-04 | marketing | A grid of testimonials | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-05 | marketing | A testimonial carousel | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-06 | marketing | A masonry of testimonials | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-07 | marketing | A single quote | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-08 | marketing | A video testimonial | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-09 | marketing | A feature grid | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-10 | marketing | A feature list with icons | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-11 | marketing | Alternating feature rows | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-12 | marketing | A feature with a screenshot | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-13 ★ | marketing | A bento grid | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-14 | marketing | How it works | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-15 | marketing | Use cases | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-16 | marketing | An integrations grid | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-17 | marketing | A comparison | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-18 | marketing | Security and compliance | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-19 | marketing | Pricing tiers | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-20 | marketing | A single plan | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-21 | marketing | A pricing comparison | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-22 ★ | marketing | Pricing with a yearly toggle | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-23 | marketing | A usage calculator | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-24 | marketing | An FAQ accordion | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-25 | marketing | A two-column FAQ | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-26 | marketing | A banner call to action | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-27 | marketing | A split call to action | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-28 | marketing | A call to action with an image | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-29 | marketing | A newsletter signup | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-30 | marketing | A waitlist | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-31 | marketing | A coming soon page | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-32 | marketing | A download section | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-33 | marketing | A countdown | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-34 | marketing | A team grid | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-35 | marketing | An about section | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-36 | marketing | Values | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-37 | marketing | A company timeline | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-38 | marketing | Job listings | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-39 | marketing | Press and awards | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-40 | marketing | Partner tiers | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-41 ★ | marketing | A case study | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-42 | marketing | A customer story | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-43 | marketing | A portfolio | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-44 | marketing | A masonry gallery | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-45 | marketing | An event agenda | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-46 | marketing | A speaker grid | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-47 | marketing | A venue | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-48 | marketing | A public roadmap | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-49 | marketing | A changelog | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-50 | marketing | A blog list | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-51 | marketing | A blog post header | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-52 | marketing | An author bio | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-53 | marketing | Related posts | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-54 | marketing | A contact form | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-55 | marketing | A contact map | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-56 | marketing | Contact details | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| marketing-57 | marketing | Office locations | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| footer-01 | footer | A site footer with a brand, columns of links, and a bottom row | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| footer-02 | footer | A site footer that floats inset from the page edges | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| footer-03 | footer | A simple footer | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| footer-04 | footer | A footer with a newsletter | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| footer-05 | footer | A sitemap footer | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| footer-06 | footer | A minimal footer | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| reset-password-01 | auth | A form for choosing a new password | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| forgot-password-01 | auth | A form that emails a password reset link | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| auth-01 | auth | Social login buttons with an email link fallback | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| auth-02 | auth | Magic link sent confirmation with resend timer | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| auth-03 | auth | Email verification with resend and inline address change | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| auth-04 ★ | auth | Two-factor verification with OTP input and recovery code | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| auth-05 | auth | Passkey sign-in and enrollment prompt | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| auth-06 | auth | Enterprise SSO and SAML login by company domain | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| auth-07 | auth | Session expired lock screen with quick re-authentication | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| auth-08 | auth | Workspace invite acceptance with role and team details | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| onboarding-01 | auth | Split onboarding welcome screen with live preview | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| onboarding-02 | auth | Skippable onboarding carousel with step controls | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| onboarding-03 | auth | Interactive onboarding checklist with live progress | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| onboarding-04 ★ | auth | Profile setup wizard with vertical stepper | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| onboarding-05 | auth | Workspace creation with live URL preview | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| onboarding-06 | auth | Onboarding plan selection with billing toggle | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| onboarding-07 | auth | Device permission requests for notifications, location, and camera | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| app-shell-01 ★ | app-shell | Collapsible sidebar layout with top bar and overview | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| app-shell-02 | app-shell | Top-nav application layout with search and content header | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| app-shell-03 | app-shell | Stacked layout with inverted header band and overlapping sheet | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| app-shell-04 | app-shell | Three-column inbox layout with folders, message list, and reading pane | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| app-shell-05 | app-shell | Split pane layout with resizable panels and ratio presets | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| app-shell-06 | app-shell | Settings layout with vertical side tabs | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| app-shell-07 ★ | app-shell | Documentation layout with sidebar, article column, and table of contents | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| app-shell-08 | app-shell | Full-screen document editor layout with preview toggle and word count | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| app-shell-09 | app-shell | Master-detail layout with searchable record list and detail panel | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| app-shell-10 | app-shell | First-use empty state with primary action and starter templates | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| app-shell-11 | app-shell | No-results empty state with removable filter chips | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| app-shell-12 | app-shell | Error empty state with alert semantics and retry action | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| app-shell-13 | app-shell | No-permissions empty state with role details and access request | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| app-shell-14 | app-shell | Typographic 404 not-found page with recovery links | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| app-shell-15 | app-shell | 500 internal server error page with copyable request ID | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| app-shell-16 | app-shell | Scheduled maintenance page with upgrade progress and steps | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| app-shell-17 | app-shell | Offline state page with queued edits and cached documents | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| app-shell-18 ★ | app-shell | Public status page with 30-day uptime bars and incident history | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| dashboard-02 ★ | dashboard | Analytics overview with range toggle, KPI strip, bar chart, and channels | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| dashboard-03 | dashboard | KPI and stat cards with trend, sparkline, progress bar, and highlight | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| dashboard-04 | dashboard | Recent activity stream with category filter chips | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| dashboard-05 | dashboard | Recent orders and transactions table with expandable receipt details | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| dashboard-06 | dashboard | Usage and quota meters with progress bars and threshold status | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| dashboard-07 | dashboard | Goals and OKR progress tracker with quarter switcher | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| dashboard-08 | dashboard | Notifications panel with unread filter and bulk mark-read | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| dashboard-09 | dashboard | Quick actions command grid with keyboard shortcuts | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| dashboard-10 | dashboard | Welcome greeting card with interactive daily focus list | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| dashboard-11 | dashboard | Team overview table with status badges and workload bars | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| dashboard-12 | dashboard | Revenue summary with monthly and quarterly breakdown | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| dashboard-13 | dashboard | System health telemetry and regional cluster status | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| dashboard-14 | dashboard | Sales leaderboard with top-three cards and full standings table | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| data-01 ★ | data | Data table with sort, filter, search, column toggle, bulk actions, and pagination | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| data-02 | data | Data table with expandable rows and inline cell editing | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| data-03 | data | Sticky-header data table with 1,000-row scroll virtualization | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| data-04 | data | Editable spreadsheet grid with coordinate bar and live totals | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| data-05 | data | Pivot table with dimension grouping and grand totals | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| data-06 | data | Comparison and specification table with differences-only toggle | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| data-07 | data | Description list for key-value metadata with copy actions | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| data-08 | data | Simple and avatar directory list with density toggle | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| data-09 | data | List with inline and reveal swipe action tray | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| data-10 | data | Filterable three-column card grid with category chips | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| data-11 | data | Horizontal card list with search and sort controls | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| data-12 | data | Collapsible tree view with expand and collapse controls | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| data-13 | data | File explorer with breadcrumbs, list/grid toggle, and inspector | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| data-14 | data | Vertical timeline with hairline markers and event filters | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| data-15 | data | Activity feed with avatars and inline comment composer | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| data-16 ★ | data | Kanban board with four stages, quick add, and card transitions | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| data-17 ★ | data | Multi-view calendar supporting month, week, day, and agenda | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| data-18 | data | Booking scheduler with day picker, 30-minute slots, and timezone | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| data-19 | data | Gantt roadmap with half-year zoom and status bars | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| data-20 | data | Hierarchical org chart with department filter chips | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| data-21 | data | Regional map with interactive markers and detail panel | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| data-22 | data | Store locator with open-now filter, branch list, and map | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| data-23 | data | Code diff viewer with unified and split view toggle | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| data-24 | data | Version history with revision rail and restore action | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| data-25 | data | Logs viewer with level filter chips and expandable JSON payloads | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| data-26 | data | Interactive terminal console with built-in commands | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| data-27 | data | Collapsible JSON tree viewer with copy action | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| data-28 | data | Multi-file code block with highlighted lines and copy button | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| data-29 | data | Editable badge and tag list with removable chips | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| data-30 | data | Avatar groups across sizes with overflow counter and member roster | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| chart-01 | charts | Line chart card with series toggles and a range switch | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| chart-02 | charts | Area chart comparing this period with the last | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| chart-03 | charts | Sparkline table with an inline trend per row | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| chart-04 | charts | Candlestick chart with volume bars and interval tabs | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| chart-05 | charts | Vertical bar chart with a highlighted bar and average line | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| chart-06 | charts | Horizontal bar ranking with value labels | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| chart-07 | charts | Stacked bar chart with a legend that filters series | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| chart-08 | charts | Grouped bar chart comparing two years by quarter | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| chart-09 | charts | Histogram with bin size control and median marker | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| chart-10 | charts | Box plot comparing distributions across groups | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| chart-11 | charts | Waterfall chart from opening to closing balance | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| chart-12 | charts | Pie chart with a ranked legend and percentages | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| chart-13 | charts | Donut chart with a center total and selectable segments | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| chart-14 | charts | Treemap of spend by category | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| chart-15 | charts | Conversion funnel with step-to-step drop-off | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| chart-16 | charts | Radial gauge with target, thresholds, and status | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| chart-17 | charts | Radar chart comparing two profiles | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| chart-18 | charts | Scatter plot with a trend line and quadrant labels | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| chart-19 | charts | Bubble chart sized by a third measure | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| chart-20 | charts | Sankey diagram of traffic from source to outcome | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| chart-21 | charts | Heatmap of activity by weekday and hour | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| chart-22 | charts | Contribution graph for a year of daily activity | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| chart-23 | charts | Choropleth tile map with a value scale | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| chart-area-interactive | charts | Area chart: interactive | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-area-default | charts | Area chart: default | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-area-linear | charts | Area chart: linear | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-area-step | charts | Area chart: step | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-area-legend | charts | Area chart: legend | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-area-stacked | charts | Area chart: stacked | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-area-stacked-expand | charts | Area chart: stacked expanded | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-area-icons | charts | Area chart: icons | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-area-gradient | charts | Area chart: gradient | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-area-axes | charts | Area chart: axes | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-bar-interactive | charts | Bar chart: interactive | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-bar-default | charts | Bar chart: default | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-bar-horizontal | charts | Bar chart: horizontal | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-bar-multiple | charts | Bar chart: multiple | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-bar-stacked | charts | Bar chart: stacked + legend | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-bar-label | charts | Bar chart: label | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-bar-label-custom | charts | Bar chart: custom label | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-bar-mixed | charts | Bar chart: mixed | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-bar-active | charts | Bar chart: active | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-bar-negative | charts | Bar chart: negative | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-line-interactive | charts | Line chart: interactive | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-line-default | charts | Line chart: default | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-line-linear | charts | Line chart: linear | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-line-step | charts | Line chart: step | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-line-multiple | charts | Line chart: multiple | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-line-dots | charts | Line chart: dots | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-line-dots-custom | charts | Line chart: custom dots | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-line-dots-colors | charts | Line chart: dots colors | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-line-label | charts | Line chart: label | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-line-label-custom | charts | Line chart: custom label | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-pie-simple | charts | Pie chart: simple | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-pie-separator-none | charts | Pie chart: separator none | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-pie-label | charts | Pie chart: label | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-pie-label-custom | charts | Pie chart: custom label | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-pie-label-list | charts | Pie chart: label list | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-pie-legend | charts | Pie chart: legend | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-pie-donut | charts | Pie chart: donut | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-pie-donut-active | charts | Pie chart: donut active | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-pie-donut-text | charts | Pie chart: donut with text | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-pie-stacked | charts | Pie chart: stacked | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-pie-interactive | charts | Pie chart: interactive | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-radar-default | charts | Radar chart: default | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-radar-dots | charts | Radar chart: dots | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-radar-lines-only | charts | Radar chart: lines only | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-radar-label-custom | charts | Radar chart: custom label | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-radar-grid-custom | charts | Radar chart: grid custom | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-radar-grid-none | charts | Radar chart: grid none | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-radar-grid-circle | charts | Radar chart: grid circle | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-radar-grid-circle-no-lines | charts | Radar chart: grid circle no lines | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-radar-grid-circle-fill | charts | Radar chart: grid circle filled | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-radar-grid-fill | charts | Radar chart: grid filled | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-radar-multiple | charts | Radar chart: multiple | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-radar-legend | charts | Radar chart: legend | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-radar-icons | charts | Radar chart: icons | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-radar-radius | charts | Radar chart: radius axis | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-radial-simple | charts | Radial chart: simple | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-radial-label | charts | Radial chart: label | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-radial-grid | charts | Radial chart: grid | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-radial-text | charts | Radial chart: text | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-radial-shape | charts | Radial chart: shape | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-radial-stacked | charts | Radial chart: stacked | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-tooltip-default | charts | Tooltip: default | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-tooltip-indicator-line | charts | Tooltip: line indicator | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-tooltip-indicator-dashed | charts | Tooltip: dashed indicator | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-tooltip-indicator-none | charts | Tooltip: no indicator | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-tooltip-label-custom | charts | Tooltip: custom label | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-tooltip-label-formatter | charts | Tooltip: label formatter | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-tooltip-label-none | charts | Tooltip: no label | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-tooltip-formatter | charts | Tooltip: formatter | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-tooltip-icons | charts | Tooltip: icons | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| chart-tooltip-advanced | charts | Tooltip: advanced | ✅ | ✅ | ✅ | ✅ | 0.0.9 |
| form-01 | forms | Password change form with strength meter and requirements | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| form-02 | forms | Address form with country-aware fields and saved addresses | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| form-03 | forms | Payment card form with a live card preview | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| form-04 | forms | Billing details form with company and tax fields | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| form-05 | forms | Survey with mixed question types and a progress bar | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| form-06 | forms | Multi-step form wizard with per-step validation and review | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| form-07 | forms | Form validation summary linking to each invalid field | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| form-08 | forms | Form builder with a field palette, canvas, and field settings | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| form-09 | forms | Inline edit fields that save on Enter and cancel on Escape | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| form-10 | forms | Search bar with scope select and recent searches | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| form-11 | forms | Search with autocomplete, grouped suggestions, and highlights | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| form-12 | forms | Faceted filters sidebar with counts and a results list | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| form-13 | forms | Filter bar with removable chips and saved views | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| form-14 | forms | File upload dropzone with a progress list | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| form-15 | forms | Avatar upload with crop, zoom, and preview | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| form-16 | forms | Rich text editor with a formatting toolbar | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| form-17 | forms | Markdown editor with split preview | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| form-18 | forms | Signature pad with clear and typed-name fallback | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| form-19 | forms | Date picker field with presets | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| form-20 | forms | Date range picker with two months and quick ranges | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| form-21 | forms | Time picker with slots and a 12 or 24 hour switch | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| form-22 | forms | Color picker with swatches, hex input, and contrast check | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| form-23 | forms | Tag input with suggestions and multi-select | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| form-24 | forms | Combobox with avatars, groups, and a create option | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| form-25 | forms | Range sliders for price, with linked number inputs | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| form-26 | forms | Rating input with stars, half steps, and labels | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| form-27 | forms | Phone input with country code select and formatting | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| settings-01 | settings | General settings with workspace name, URL, language, and time zone | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| settings-02 | settings | Profile settings with avatar, bio, and links | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| settings-03 | settings | Security settings with two-factor setup, sessions, and devices | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| settings-04 | settings | Notification settings as a channel by event matrix | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| settings-05 | settings | Appearance settings with theme, accent, density, and a live preview | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| settings-06 | settings | Billing settings with payment method and invoice history | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| settings-07 | settings | Subscription management with plan change and cancellation | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| settings-08 | settings | Plan usage with limits and an upgrade prompt | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| settings-09 | settings | Team members table with roles and row actions | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| settings-10 | settings | Invite members by email with role and pending invites | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| settings-11 | settings | Permissions matrix of roles by capability | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| settings-12 | settings | API keys with create, reveal once, and revoke | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| settings-13 | settings | Webhooks with endpoints, events, and delivery log | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| settings-14 | settings | Integrations and connected apps with connect and manage | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| settings-15 | settings | Feature flags with environments and rollout percentage | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| settings-16 | settings | Single sign-on configuration with SAML fields and test | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| settings-17 | settings | Domains with DNS records and verification status | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| settings-18 | settings | Audit log with actor, action, and filters | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| settings-19 | settings | Data export and CSV import with column mapping | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| settings-20 | settings | Privacy and consent settings with data requests | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| settings-21 | settings | Danger zone with transfer and delete account | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ecommerce-01 | ecommerce | Product grid with sort and a result count | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ecommerce-02 | ecommerce | Product cards: simple, with quick view, and with a hover image | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ecommerce-03 | ecommerce | Category page with filters and a product grid | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ecommerce-04 | ecommerce | Collection banner with a title, copy, and a shop link | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ecommerce-05 | ecommerce | Promo banner with a discount code and countdown | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ecommerce-06 | ecommerce | Product detail with gallery, variants, size guide, and add to cart | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ecommerce-07 | ecommerce | Quick view modal with variants and add to cart | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ecommerce-08 | ecommerce | Size and variant picker with unavailable options | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ecommerce-09 | ecommerce | Stock indicators: in stock, low, back-order, and sold out | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ecommerce-10 | ecommerce | Reviews and ratings with a breakdown and sort | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ecommerce-11 | ecommerce | Review form with star rating and photo upload | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ecommerce-12 | ecommerce | Cart drawer with line items and a subtotal | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ecommerce-13 | ecommerce | Cart page with quantity steppers and an order summary | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ecommerce-14 | ecommerce | Mini cart popover in the header | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ecommerce-15 | ecommerce | Coupon input with applied, invalid, and expired states | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ecommerce-16 | ecommerce | Gift card purchase with amount, message, and preview | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ecommerce-17 | ecommerce | Order summary with totals, tax, and shipping | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ecommerce-18 | ecommerce | Single-page checkout with contact, shipping, and payment | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ecommerce-19 | ecommerce | Multi-step checkout with a step indicator | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ecommerce-20 | ecommerce | Guest checkout with an express pay row | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ecommerce-21 | ecommerce | Shipping method selector with prices and delivery dates | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ecommerce-22 | ecommerce | Payment method selector for card, PayPal, and M-Pesa | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ecommerce-23 | ecommerce | Order confirmation with next steps | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ecommerce-24 | ecommerce | Order history with status and reorder | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ecommerce-25 | ecommerce | Order detail with items, addresses, and payment | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ecommerce-26 | ecommerce | Shipment tracker with a progress timeline | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ecommerce-27 | ecommerce | Return and refund request with reasons and a method | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ecommerce-28 | ecommerce | Printable receipt with line items and totals | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ecommerce-29 | ecommerce | Wishlist with move to cart | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ecommerce-30 | ecommerce | Recently viewed products row | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ecommerce-31 | ecommerce | Recommendations and bundle upsell | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| finance-01 | finance | Wallet balance card with accounts and quick actions | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| finance-02 | finance | Transaction list grouped by day with filters | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| finance-03 | finance | Transaction detail with status timeline and receipt | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| finance-04 | finance | Send and receive money with amount keypad and recipient | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| finance-05 | finance | Payment request with a shareable link and status | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| finance-06 | finance | Bank accounts and cards management with a default method | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| finance-07 | finance | Payouts with schedule, balance, and history | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| finance-08 | finance | Invoice builder with line items and live totals | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| finance-09 | finance | Invoice view with status, pay, and download | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| finance-10 | finance | Expense tracker with categories and a monthly total | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| finance-11 | finance | Budget overview with category limits and remaining | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| finance-12 | finance | Subscription paywall over locked content | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| finance-13 | finance | Upgrade modal comparing the current plan with the next | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| finance-14 | finance | Payment success and failure states with retry | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| communication-01 | communication | Chat with a thread list and a conversation | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| communication-02 | communication | Message bubbles with grouping, replies, and read receipts | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| communication-03 | communication | Typing indicator and presence states | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| communication-04 | communication | Chat input with attachments, emoji, and send | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| communication-05 | communication | Email reader with a thread, attachments, and quick reply | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| communication-06 | communication | Email composer with recipients, formatting, and attachments | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| communication-07 | communication | Comments thread with nested replies and sort | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| communication-08 | communication | Mentions in a composer with a people picker | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| communication-09 | communication | Reactions bar with counts and a picker | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| communication-10 | communication | Forum thread list with tags, replies, and last activity | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| communication-11 | communication | Question and answers with voting and an accepted answer | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| communication-12 | communication | Polls with live results after voting | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| communication-13 | communication | Notifications dropdown with tabs and mark all read | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| communication-14 | communication | Video call with a participant grid and controls | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| communication-15 | communication | Voice call with incoming, active, and ended states | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| communication-16 | communication | User profile page with cover, stats, and tabs | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| communication-17 | communication | Followers and following lists with follow buttons | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| communication-18 | communication | Post composer with media, audience, and a character count | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| communication-19 | communication | Social feed with a composer, posts, and a side column | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| communication-20 | communication | Post cards: text, image, link preview, and repost | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| communication-21 | communication | Stories strip with a viewer | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| communication-22 | communication | Share and invite modal with a link and people | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| communication-23 | communication | Referral program with a link, rewards, and progress | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| communication-24 | communication | Notification center page with filters, groups, and bulk actions | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ai-01 | ai | AI chat with messages, a prompt, and an empty state | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ai-02 | ai | Streaming message with a stop button and a caret | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ai-03 | ai | Conversation history sidebar grouped by date with search | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ai-04 | ai | Copilot side panel next to a document | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ai-05 | ai | Prompt input with attachments and tools | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ai-06 | ai | Model and agent selector with capabilities | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ai-07 | ai | Suggestion chips that fill the prompt | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ai-08 | ai | Inline AI suggestion with accept and dismiss | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ai-09 | ai | Tool call and reasoning trace with expandable steps | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ai-10 | ai | Source citations panel with numbered references | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ai-11 | ai | Token and usage meter with context window and cost | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ai-12 | ai | Generated artifact preview with code and preview tabs | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ai-13 | ai | Feedback with thumbs up and down and a reason form | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ai-14 | ai | Regenerate, edit, and copy controls with versions | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| ai-15 | ai | AI search results with an answer and sources | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| productivity-01 | productivity | Task list with sections, priorities, and quick add | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| productivity-02 | productivity | Task detail with properties, subtasks, and activity | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| productivity-03 | productivity | Project portfolio with health, progress, and owners | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| productivity-04 | productivity | Time tracker with a running timer and today's entries | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| productivity-05 | productivity | Weekly timesheet grid with totals and submit | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| productivity-06 | productivity | Meeting scheduler that finds a time across attendees | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| productivity-07 | productivity | Whiteboard canvas with sticky notes and a toolbar | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| productivity-08 | productivity | Workflow editor with nodes, connections, and an inspector | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| productivity-09 | productivity | Report builder with dimensions, measures, and a preview | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| productivity-10 | productivity | Notes app with a list, an editor, and tags | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| productivity-11 | productivity | Media library with a grid, selection, and details | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| productivity-12 | productivity | CMS entry editor with fields, status, and publish | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| productivity-13 | productivity | SQL console with a query editor, results, and history | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| productivity-14 | productivity | API playground with a request builder and a response | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| productivity-15 | productivity | Deployments list with status, commit, and duration | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| productivity-16 | productivity | CI pipeline view with stages, jobs, and logs | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| productivity-17 | productivity | Incident page with a timeline, impact, and updates | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| productivity-18 | productivity | File manager with folders, breadcrumbs, and multi-select | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| productivity-19 | productivity | Calendar booking with availability slots and confirmation | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| overlay-01 | overlays | Confirm dialog with a clear primary action | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| overlay-02 | overlays | Form dialog that validates before closing | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| overlay-03 | overlays | Destructive dialog that asks you to type the name | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| overlay-04 | overlays | Full-screen dialog with a header and a sticky footer | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| overlay-05 | overlays | Side sheet for editing a record | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| overlay-06 | overlays | Bottom drawer with a handle and a stepper | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| overlay-07 | overlays | Popover with a small form | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| overlay-08 | overlays | Tooltips on a toolbar with keyboard shortcuts | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| overlay-09 | overlays | Hover card previewing a person | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| overlay-10 | overlays | Dropdown menu with groups, checks, shortcuts, and a submenu | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| overlay-11 | overlays | Context menu on a file row | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| overlay-12 | overlays | Toasts for success, error, undo, and a pending action | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| overlay-13 | overlays | Page banners for info, success, warning, and error | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| overlay-14 | overlays | Inline alerts inside forms and cards | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| overlay-15 | overlays | Loading skeletons for a card, a list, and a table | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| overlay-16 | overlays | Spinners in a button, a section, and a full overlay | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| overlay-17 | overlays | Progress as a bar, a circle, and steps | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| overlay-18 | overlays | Cookie consent with preferences | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| overlay-19 | overlays | Feedback widget with a category and a message | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| overlay-20 | overlays | NPS prompt with a follow-up question | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| overlay-21 | overlays | Product tour with coachmarks and steps | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| overlay-22 | overlays | What's new popup with release highlights | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| overlay-23 | overlays | Image lightbox with thumbnails and keyboard navigation | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| content-01 | content | Article page with a reading column, figures, and footnotes | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| content-02 | content | Pull quotes and block quotes in running text | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| content-03 | content | Callout boxes for note, tip, warning, and danger | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| content-04 | content | Tabbed content with panels of text and media | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| content-05 | content | Glossary with an A to Z index and search | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| content-06 | content | Legal page with numbered sections and a contents list | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| content-07 | content | Resource downloads with file type, size, and version | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| content-08 | content | Image gallery with captions and a category filter | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| content-09 | content | Carousel with thumbnails, arrows, and a counter | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| content-10 | content | Before and after image slider | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| content-11 | content | Video player with custom controls and chapters | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| content-12 | content | Podcast player with speed, skip, and show notes | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| content-13 | content | Playlist with a now-playing row and a queue | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| content-14 | content | Embeds for a video, a map, and a post, loaded on click | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| mobile-01 | mobile | Bottom sheet with snap points over a map | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| mobile-02 | mobile | Action sheet with a destructive option and cancel | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| mobile-03 | mobile | App bar with a large title that collapses on scroll | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| mobile-04 | mobile | Segmented control switching between views | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| mobile-05 | mobile | Pull to refresh on a list | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| mobile-06 | mobile | Splash screen that hands over to the app | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| utility-01 | utility | Offline banner that reports reconnection | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| utility-02 | utility | Update available banner with reload and release notes | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| utility-03 | utility | Age gate with a date of birth check | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| utility-04 | utility | Region, language, and currency selector | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| utility-05 | utility | Accessibility settings for text size, contrast, and motion | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| utility-06 | utility | Keyboard shortcuts dialog with search | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| utility-07 | utility | Help center search with popular topics | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| utility-08 | utility | Support widget with articles and a message form | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| utility-09 | utility | Contact support form with category, severity, and attachments | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| utility-10 | utility | Report a problem with a screenshot and diagnostics | ✅ | ✅ | ✅ | ✅ | 0.0.6 |
| utility-11 | utility | Print view of a document with print styles | ✅ | ✅ | ✅ | ✅ | 0.0.6 |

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
| Bootstrap 6 JS touching `document` during server rendering (Next.js, Nuxt, Angular SSR) | Guides load it client-only; CLI prints the client-only pattern for SSR frameworks |
| Three component implementations per component to maintain | Keep components thin (props → classes, no behavior), generate docs usage from one HTML source, type-check all three in CI |
| Overlap with Shadstrap / Bootwind | Lead with Bootstrap 6 support, first-class React/Next.js/Vue/Angular guides, and the registry + CLI ownership model |

## v1 launch checklist
- [x] Name reserved (npm package, GitHub repo)
- [x] Naming: no shadcn logo or implied endorsement; do not repeat "unofficial community port" in prompts/skills/docs leads (README has no separate notice)
- [x] LICENSE includes shadcn's MIT notice
- [ ] All 77 components render correctly in light and dark mode
- [ ] Keyboard navigation and visible focus on every interactive component
- [ ] WCAG AA contrast for every theme
- [ ] `npx shadcn-bootstrap init && add button` in fresh Next.js, Vite React, Vite Vue, Angular and plain HTML projects
- [ ] Framework guides checked against the current Next.js, Vite, Nuxt and Angular releases
- [x] npm package live (0.0.41), jsDelivr URLs resolving
- [ ] CLI on Node 18+ (macOS, Linux, Windows)
- [ ] SRI hashes in docs and release notes
- [x] README: CDN install, npm install, theming
- [ ] README: CLI install (once the CLI ships)
- [x] Docs deployed (Vercel) with theme generator
- [x] CHANGELOG (generated by release-please)
- [ ] CONTRIBUTING (adding a component to the registry; AGENTS.md covers it for now)
- [ ] Launch post and community shares
