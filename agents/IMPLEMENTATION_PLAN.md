# shadcn-bootstrap: Implementation Plan

Last updated 9 Dec 2026 · owner: Chris Achinga

> Internal working plan for maintainers and coding agents. Not linked from the README or the docs site. The component tables are generated from `registry/catalog.json` by `npm run build` (template: `agents/IMPLEMENTATION_PLAN.template.md`); edit the template, not this file.

This is the working plan for building shadcn-bootstrap. It turns the Build & Release Plan into tasks with file paths and acceptance criteria, records the decisions made since, and tracks every component. Check items off as they land.

> **Unofficial community port.** shadcn-bootstrap is not affiliated with or endorsed by shadcn. shadcn/ui is MIT licensed; its copyright notice is kept in [LICENSE](../LICENSE).

## Goal

Give Bootstrap 6 projects the shadcn/ui look and the shadcn "own your code" workflow. shadcn-bootstrap adds design tokens, a bridge onto Bootstrap's `--bs-*` variables, per-component CSS, and shadcn-style components, copied into your project (by the planned CLI; until it ships, by hand from `node_modules/shadcn-bootstrap/dist/registry/`).

**Primary audience: React, Next.js, Vue and Angular apps.** They get components with shadcn's structure and props (`<Button variant="outline" size="sm">`, `<Card>`, `<CardHeader>`, `<CardTitle>`…) that render Bootstrap 6 classes. Bootstrap's own JavaScript (`data-bs-*` attributes, delegated on `document`) supplies behavior in every framework. **Plain HTML projects** keep the Bootstrap markup and use the same CSS.

**Shipped (0.0.41 on npm and jsDelivr):** tokens + bridge, all 66 of shadcn's components as CSS plus React, Vue and Angular components (0.0.4), the registry (`dist/registry`), a precompiled CSS bundle, per-framework setup guides, the docs site with a theme generator, a shadcn/ui migration guide and agent skills. Everything else in the catalog is built in the repository and ships in 0.0.5 (`release: "0.0.5"`): the Bootstrap-only components, Footer and the React/Next.js blocks.

**Next (0.1.0):** the `init` / `add` / `diff` / `list` CLI with framework detection (#32). **v1.0 bar:** CLI, every component verified in real framework apps (#22) and the accessibility follow-ups (#27).

**Out of scope for v1:** components published as npm packages (they're copied, as in shadcn), Svelte/Solid components, forking or recompiling Bootstrap, Bootstrap 5 and earlier, chart libraries (charts are CSS only), server-framework templates (Django, Jinja and others).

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
| Tests | Vitest + msw for the CLI, one end-to-end `init` + `add` test. Written when the CLI phase starts. |

## Repo layout

```
package.json                      published "shadcn-bootstrap" (npm workspaces: docs)
packages/css/themes/themes.mjs    tokens: base colors, accents, radius, renderTheme()
packages/css/scss/
  _layers.scss _bridge.scss _mixins.scss
  components/_<name>.scss         one partial per component
  entries/shadcn-bootstrap.scss   bridge + all components (build prepends tokens)
  entries/bridge.scss
registry/catalog.json             all components (shadcn's 66, Bootstrap-only ones with origin "bootstrap", Footer with origin "project"): tier, batch, status, v6 base, approach
registry/schema.json              JSON Schema for manifests + catalog
registry/<name>/<name>.json       manifest (built components only)
registry/<name>/<name>.example.html  reference markup, split by <!-- example: Title -->
registry/<name>/react/<name>.tsx  React / Next.js component ("use client" only where state lives)
registry/<name>/vue/*.vue, index.ts  Vue components + variant helpers
registry/<name>/angular/<name>.ts    Angular components / directives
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
packages/cli/                     (phase 5, not started) zero-dep CLI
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
2. Write `packages/css/scss/components/_<name>.scss` in `@layer custom`, overriding `--bs-<component>-*` tokens first and properties second.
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

### Phase 5: CLI (`packages/cli`, zero runtime deps, Node 18+)
- [ ] Framework detection: `next.config.*` → Next.js; `vite.config.*` + `react` → React; `vite.config.*` + `vue` or `nuxt.config.*` → Vue/Nuxt; `angular.json` → Angular; otherwise plain HTML. Store it as `framework` in `components.json`
- [ ] `init`: write `components.json`, copy `tokens.css` + `bridge.css` to the framework's styles folder, print the imports for its entry file (`app/layout.tsx`, `src/main.tsx`, `src/main.ts`, `nuxt.config.ts`, `angular.json`) or, for plain HTML, the Bootstrap CDN `<link>`/`<script type="module">` with SRI. Never edit user source files
- [ ] `init` also writes `lib/utils.ts` (React, Vue) and an empty `components/index.css` that the entry file imports once
- [ ] `add <names…>`: resolve `registryDependencies`, copy the component for the detected framework plus its CSS, append an `@import` to `components/index.css`, store sha256 in `components.json`, refuse to overwrite edited files without `--overwrite`
- [ ] `diff <name>`: unified diff of upstream vs local
- [ ] `list`: available vs installed
- [ ] Fetch from jsDelivr at the pinned version; cache in `~/.cache/shadcn-bootstrap/<version>/`; custom registry URL
- [ ] Vitest + msw tests; e2e `init` + `add button` in fresh Next.js, Vite React, Vite Vue and Angular projects, and an empty folder
- [ ] Add `"bin": { "shadcn-bootstrap": "dist/bin/cli.js" }` to `package.json`

### Phase 6: Publish
Releases are automated with release-please (see AGENTS.md, "Git and releases"). There is no `release.yml` and no tag-triggered workflow.
- [x] `.github/workflows/publish.yml`: on every push to `main`, release-please opens or updates the release PR (version bump in `package.json`, `.release-please-manifest.json` and the marked README lines, plus `CHANGELOG.md`); merging it tags the release and creates the GitHub release
- [x] The same workflow's `publish` job runs `npm ci`, `npm run build` and `npm publish` through npm trusted publishing (OIDC, no token); npm's staged publishing may hold a version for the maintainer's approval
- [x] `.github/workflows/pr-target.yml`: only `dev` or release-please's branch may open a PR into `main`
- [x] Released: 0.0.1 (starter set), 0.0.2, 0.0.3, 0.0.4 (all 66 components, forced with a `Release-As:` footer), 0.0.41 (also forced)
- [ ] Visual tests and a smoke test of `npx shadcn-bootstrap@<v> list` before publishing (the second needs the CLI)
- [ ] Purge jsDelivr `@latest` after release (manual; not automated)
- [ ] SRI hashes for shadcn-bootstrap's own CDN files in release notes
- [ ] v0.0.5: Bootstrap-only components, Footer and blocks (their catalog `release`)
- [ ] v0.1.0: CLI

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

Status: ✅ built · 🟡 in progress · ⬜ planned. Every catalog component is built. Batch 0 is the starter set (released in 0.0.1), batches 1 to 6 the rest of shadcn's 66 (0.0.4); the Release column is the version each ships in (components at `0.0.5` are built but unreleased until then).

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

### From Bootstrap: Bootstrap 6 components shadcn/ui has no counterpart for (10, 10 built)

| | Batch | Component | Bootstrap 6 base | Approach | Release |
| --- | --- | --- | --- | --- | --- |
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
| dashboard-01 ★ | dashboard | A dashboard with sidebar, charts and data table | ✅ | ⬜ | ⬜ | ⬜ | 0.0.5 |
| sidebar-01 | sidebar | A simple sidebar with navigation grouped by section | ✅ | ⬜ | ⬜ | ⬜ | 0.0.5 |
| sidebar-02 | sidebar | A sidebar with collapsible sections | ✅ | ⬜ | ⬜ | ⬜ | 0.0.5 |
| sidebar-03 ★ | sidebar | A sidebar with submenus | ✅ | ⬜ | ⬜ | ⬜ | 0.0.5 |
| sidebar-04 | sidebar | A floating sidebar with submenus | ✅ | ⬜ | ⬜ | ⬜ | 0.0.5 |
| sidebar-05 | sidebar | A sidebar with collapsible submenus | ✅ | ⬜ | ⬜ | ⬜ | 0.0.5 |
| sidebar-06 | sidebar | A sidebar with submenus as dropdowns | ✅ | ⬜ | ⬜ | ⬜ | 0.0.5 |
| sidebar-07 ★ | sidebar | A sidebar that collapses to icons | ✅ | ⬜ | ⬜ | ⬜ | 0.0.5 |
| sidebar-08 | sidebar | An inset sidebar with secondary navigation | ✅ | ⬜ | ⬜ | ⬜ | 0.0.5 |
| sidebar-09 | sidebar | Collapsible nested sidebars | ✅ | ⬜ | ⬜ | ⬜ | 0.0.5 |
| sidebar-10 | sidebar | A sidebar in a popover | ✅ | ⬜ | ⬜ | ⬜ | 0.0.5 |
| sidebar-11 | sidebar | A sidebar with a collapsible file tree | ✅ | ⬜ | ⬜ | ⬜ | 0.0.5 |
| sidebar-12 | sidebar | A sidebar with a calendar | ✅ | ⬜ | ⬜ | ⬜ | 0.0.5 |
| sidebar-13 | sidebar | A sidebar in a dialog | ✅ | ⬜ | ⬜ | ⬜ | 0.0.5 |
| sidebar-14 | sidebar | A sidebar on the right | ✅ | ⬜ | ⬜ | ⬜ | 0.0.5 |
| sidebar-15 | sidebar | A left and right sidebar | ✅ | ⬜ | ⬜ | ⬜ | 0.0.5 |
| sidebar-16 | sidebar | A sidebar with a sticky site header | ✅ | ⬜ | ⬜ | ⬜ | 0.0.5 |
| login-01 | auth | A simple login form | ✅ | ⬜ | ⬜ | ⬜ | 0.0.5 |
| login-02 | auth | A two column login page with a cover image | ✅ | ⬜ | ⬜ | ⬜ | 0.0.5 |
| login-03 ★ | auth | A login page with a muted background color | ✅ | ⬜ | ⬜ | ⬜ | 0.0.5 |
| login-04 ★ | auth | A login page with form and image | ✅ | ⬜ | ⬜ | ⬜ | 0.0.5 |
| login-05 | auth | A simple email-only login page | ✅ | ⬜ | ⬜ | ⬜ | 0.0.5 |
| signup-01 | auth | A simple signup form | ✅ | ⬜ | ⬜ | ⬜ | 0.0.5 |
| signup-02 | auth | A two column signup page with a cover image | ✅ | ⬜ | ⬜ | ⬜ | 0.0.5 |
| signup-03 | auth | A signup page with a muted background color | ✅ | ⬜ | ⬜ | ⬜ | 0.0.5 |
| signup-04 | auth | A signup page with form and image | ✅ | ⬜ | ⬜ | ⬜ | 0.0.5 |
| signup-05 | auth | A simple signup form with social providers | ✅ | ⬜ | ⬜ | ⬜ | 0.0.5 |
| nav-01 | nav | A simple navbar with links and actions | ✅ | ⬜ | ⬜ | ✅ | 0.0.5 |
| nav-02 | nav | A site header that floats inset from the page edges | ✅ | ⬜ | ⬜ | ✅ | 0.0.5 |
| nav-03 | nav | A navbar with the brand centered | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| nav-04 | nav | A navbar with a search field | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| nav-05 ★ | nav | A navbar with a mega menu | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| nav-06 | nav | A navbar that stays on screen while the page scrolls | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| nav-07 ★ | nav | A transparent navbar over a hero | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| nav-08 | nav | A sidebar that collapses out of the way | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| nav-09 | nav | A sidebar with nested links | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| nav-10 | nav | An icon-only navigation rail | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| nav-11 | nav | Two sidebars, navigation on the left and context on the right | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| nav-12 | nav | A bottom tab bar | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| nav-13 | nav | Breadcrumbs for the page you are on | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| nav-14 | nav | Tabs with an underline | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| nav-15 | nav | Tabs as pills | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| nav-16 | nav | Vertical tabs | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| nav-17 | nav | Numbered pagination | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| nav-18 | nav | A list that loads more | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| nav-19 | nav | A list that loads as you scroll | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| nav-20 | nav | A stepper | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| nav-21 ★ | nav | A command palette | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| nav-22 | nav | A user menu | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| nav-23 | nav | A workspace switcher | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| nav-24 | nav | A language switcher | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| nav-25 | nav | A theme toggle | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| nav-26 | nav | An announcement bar | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| nav-27 | nav | A skip-to-content link | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| nav-28 | nav | A table of contents | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| nav-29 | nav | A back-to-top button | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| nav-30 | nav | A floating action button | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| header-01 ★ | headers | A centered hero | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| header-02 | headers | A split hero | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| header-03 | headers | A hero with a photograph | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| header-04 | headers | A hero with a film | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| header-05 | headers | A hero with an illustration | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| header-06 | headers | A hero with a form | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| header-07 ★ | headers | A hero with an app screenshot | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| header-08 | headers | A hero with a code snippet | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| header-09 ★ | headers | A hero with a moving gradient | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| header-10 | headers | A hero with a parallax background | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| header-11 | headers | A page header with a title and actions | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| header-12 | headers | A page header with tabs | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| header-13 | headers | A page header with breadcrumbs | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| header-14 | headers | A page header with stats | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| header-15 | headers | A section heading | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| header-16 | headers | A banner header | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| header-17 | headers | A hero with a fixed photograph and color | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-01 | marketing | A logo cloud | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-02 | marketing | A stats strip | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-03 | marketing | A social proof counter | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-04 | marketing | A grid of testimonials | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-05 | marketing | A testimonial carousel | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-06 | marketing | A masonry of testimonials | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-07 | marketing | A single quote | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-08 | marketing | A video testimonial | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-09 | marketing | A feature grid | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-10 | marketing | A feature list with icons | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-11 | marketing | Alternating feature rows | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-12 | marketing | A feature with a screenshot | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-13 ★ | marketing | A bento grid | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-14 | marketing | How it works | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-15 | marketing | Use cases | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-16 | marketing | An integrations grid | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-17 | marketing | A comparison | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-18 | marketing | Security and compliance | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-19 | marketing | Pricing tiers | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-20 | marketing | A single plan | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-21 | marketing | A pricing comparison | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-22 ★ | marketing | Pricing with a yearly toggle | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-23 | marketing | A usage calculator | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-24 | marketing | An FAQ accordion | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-25 | marketing | A two-column FAQ | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-26 | marketing | A banner call to action | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-27 | marketing | A split call to action | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-28 | marketing | A call to action with an image | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-29 | marketing | A newsletter signup | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-30 | marketing | A waitlist | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-31 | marketing | A coming soon page | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-32 | marketing | A download section | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-33 | marketing | A countdown | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-34 | marketing | A team grid | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-35 | marketing | An about section | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-36 | marketing | Values | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-37 | marketing | A company timeline | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-38 | marketing | Job listings | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-39 | marketing | Press and awards | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-40 | marketing | Partner tiers | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-41 ★ | marketing | A case study | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-42 | marketing | A customer story | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-43 | marketing | A portfolio | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-44 | marketing | A masonry gallery | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-45 | marketing | An event agenda | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-46 | marketing | A speaker grid | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-47 | marketing | A venue | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-48 | marketing | A public roadmap | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-49 | marketing | A changelog | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-50 | marketing | A blog list | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-51 | marketing | A blog post header | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-52 | marketing | An author bio | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-53 | marketing | Related posts | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-54 | marketing | A contact form | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-55 | marketing | A contact map | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-56 | marketing | Contact details | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| marketing-57 | marketing | Office locations | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| footer-01 | footer | A site footer with a brand, columns of links, and a bottom row | ✅ | ⬜ | ⬜ | ✅ | 0.0.5 |
| footer-02 | footer | A site footer that floats inset from the page edges | ✅ | ⬜ | ⬜ | ✅ | 0.0.5 |
| footer-03 | footer | A simple footer | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| footer-04 | footer | A footer with a newsletter | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| footer-05 | footer | A sitemap footer | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| footer-06 | footer | A minimal footer | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| reset-password-01 | auth | A form for choosing a new password | ✅ | ⬜ | ⬜ | ✅ | 0.0.5 |
| forgot-password-01 | auth | A form that emails a password reset link | ✅ | ⬜ | ⬜ | ✅ | 0.0.5 |
| auth-01 | auth | Social login buttons with an email link fallback | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| auth-02 | auth | Magic link sent confirmation with resend timer | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| auth-03 | auth | Email verification with resend and inline address change | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| auth-04 ★ | auth | Two-factor verification with OTP input and recovery code | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| auth-05 | auth | Passkey sign-in and enrollment prompt | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| auth-06 | auth | Enterprise SSO and SAML login by company domain | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| auth-07 | auth | Session expired lock screen with quick re-authentication | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| auth-08 | auth | Workspace invite acceptance with role and team details | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| onboarding-01 | auth | Split onboarding welcome screen with live preview | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| onboarding-02 | auth | Skippable onboarding carousel with step controls | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| onboarding-03 | auth | Interactive onboarding checklist with live progress | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| onboarding-04 ★ | auth | Profile setup wizard with vertical stepper | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| onboarding-05 | auth | Workspace creation with live URL preview | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| onboarding-06 | auth | Onboarding plan selection with billing toggle | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| onboarding-07 | auth | Device permission requests for notifications, location, and camera | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| app-shell-01 ★ | app-shell | Collapsible sidebar layout with top bar and overview | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| app-shell-02 | app-shell | Top-nav application layout with search and content header | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| app-shell-03 | app-shell | Stacked layout with inverted header band and overlapping sheet | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| app-shell-04 | app-shell | Three-column inbox layout with folders, message list, and reading pane | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| app-shell-05 | app-shell | Split pane layout with resizable panels and ratio presets | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| app-shell-06 | app-shell | Settings layout with vertical side tabs | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| app-shell-07 ★ | app-shell | Documentation layout with sidebar, article column, and table of contents | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| app-shell-08 | app-shell | Full-screen document editor layout with preview toggle and word count | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| app-shell-09 | app-shell | Master-detail layout with searchable record list and detail panel | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| app-shell-10 | app-shell | First-use empty state with primary action and starter templates | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| app-shell-11 | app-shell | No-results empty state with removable filter chips | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| app-shell-12 | app-shell | Error empty state with alert semantics and retry action | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| app-shell-13 | app-shell | No-permissions empty state with role details and access request | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| app-shell-14 | app-shell | Typographic 404 not-found page with recovery links | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| app-shell-15 | app-shell | 500 internal server error page with copyable request ID | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| app-shell-16 | app-shell | Scheduled maintenance page with upgrade progress and steps | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| app-shell-17 | app-shell | Offline state page with queued edits and cached documents | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| app-shell-18 ★ | app-shell | Public status page with 30-day uptime bars and incident history | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| dashboard-02 ★ | dashboard | Analytics overview with range toggle, KPI strip, bar chart, and channels | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| dashboard-03 | dashboard | KPI and stat cards with trend, sparkline, progress bar, and highlight | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| dashboard-04 | dashboard | Recent activity stream with category filter chips | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| dashboard-05 | dashboard | Recent orders and transactions table with expandable receipt details | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| dashboard-06 | dashboard | Usage and quota meters with progress bars and threshold status | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| dashboard-07 | dashboard | Goals and OKR progress tracker with quarter switcher | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| dashboard-08 | dashboard | Notifications panel with unread filter and bulk mark-read | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| dashboard-09 | dashboard | Quick actions command grid with keyboard shortcuts | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| dashboard-10 | dashboard | Welcome greeting card with interactive daily focus list | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| dashboard-11 | dashboard | Team overview table with status badges and workload bars | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| dashboard-12 | dashboard | Revenue summary with monthly and quarterly breakdown | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| dashboard-13 | dashboard | System health telemetry and regional cluster status | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| dashboard-14 | dashboard | Sales leaderboard with top-three cards and full standings table | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| data-01 ★ | data | Data table with sort, filter, search, column toggle, bulk actions, and pagination | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| data-02 | data | Data table with expandable rows and inline cell editing | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| data-03 | data | Sticky-header data table with 1,000-row scroll virtualization | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| data-04 | data | Editable spreadsheet grid with coordinate bar and live totals | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| data-05 | data | Pivot table with dimension grouping and grand totals | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| data-06 | data | Comparison and specification table with differences-only toggle | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| data-07 | data | Description list for key-value metadata with copy actions | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| data-08 | data | Simple and avatar directory list with density toggle | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| data-09 | data | List with inline and reveal swipe action tray | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| data-10 | data | Filterable three-column card grid with category chips | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| data-11 | data | Horizontal card list with search and sort controls | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| data-12 | data | Collapsible tree view with expand and collapse controls | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| data-13 | data | File explorer with breadcrumbs, list/grid toggle, and inspector | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| data-14 | data | Vertical timeline with hairline markers and event filters | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| data-15 | data | Activity feed with avatars and inline comment composer | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| data-16 ★ | data | Kanban board with four stages, quick add, and card transitions | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| data-17 ★ | data | Multi-view calendar supporting month, week, day, and agenda | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| data-18 | data | Booking scheduler with day picker, 30-minute slots, and timezone | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| data-19 | data | Gantt roadmap with half-year zoom and status bars | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| data-20 | data | Hierarchical org chart with department filter chips | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| data-21 | data | Regional map with interactive markers and detail panel | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| data-22 | data | Store locator with open-now filter, branch list, and map | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| data-23 | data | Code diff viewer with unified and split view toggle | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| data-24 | data | Version history with revision rail and restore action | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| data-25 | data | Logs viewer with level filter chips and expandable JSON payloads | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| data-26 | data | Interactive terminal console with built-in commands | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| data-27 | data | Collapsible JSON tree viewer with copy action | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| data-28 | data | Multi-file code block with highlighted lines and copy button | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| data-29 | data | Editable badge and tag list with removable chips | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |
| data-30 | data | Avatar groups across sizes with overflow counter and member roster | ✅ | ⬜ | ⬜ | ⬜ | 0.0.6 |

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
| Using the "shadcn" name | No shadcn logo, no implied endorsement or affiliation, shadcn's MIT notice kept in LICENSE; "unofficial community port" stays in the npm description and docs where the project describes itself, but the README carries no separate disclaimer. Rename if asked |
| Bootstrap 6 JS touching `document` during server rendering (Next.js, Nuxt, Angular SSR) | Guides load it client-only; CLI prints the client-only pattern for SSR frameworks |
| Three component implementations per component to maintain | Keep components thin (props → classes, no behavior), generate docs usage from one HTML source, type-check all three in CI |
| Overlap with Shadstrap / Bootwind | Lead with Bootstrap 6 support, first-class React/Next.js/Vue/Angular guides, and the registry + CLI ownership model |

## v1 launch checklist
- [x] Name reserved (npm package, GitHub repo)
- [x] npm description and docs say "unofficial community port" (the README intentionally has no separate notice)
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
