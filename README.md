<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/public/logo-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/public/logo.svg">
    <img src="docs/public/logo-tile.svg" alt="shadcn-bootstrap logo" width="96" height="96">
  </picture>
</p>

<h1 align="center">shadcn-bootstrap</h1>

[![npm](https://img.shields.io/npm/v/shadcn-bootstrap)](https://www.npmjs.com/package/shadcn-bootstrap)

**Docs:** [shadcn-bootstrap.pages.dev](https://shadcn-bootstrap.pages.dev)

The [shadcn/ui](https://ui.shadcn.com) look and "own your code" workflow for **React, Next.js, plain HTML and Django**, on **Bootstrap 6** and **Bootstrap 5.3**.

Like shadcn/ui, you get components with the same structure and props, copied into your project:

```tsx
<Card>
  <CardHeader>
    <CardTitle>Create project</CardTitle>
    <CardDescription>Deploy your new project in one click.</CardDescription>
  </CardHeader>
  <CardFooter>
    <Button variant="outline">Cancel</Button>
    <Button>Deploy</Button>
  </CardFooter>
</Card>
```

The components are `.tsx` files that render Bootstrap classes, Bootstrap's JavaScript supplies behavior through `data-bs-*` attributes, and shadcn-bootstrap's CSS supplies the look. Plain HTML and Django projects skip the React components and write the Bootstrap markup directly; Django also gets templates for the common ones.

The CSS comes in three layers on top of stock Bootstrap:

1. **Tokens**: shadcn's variables (`--background`, `--primary`, `--ring`, `--radius`…) with light and dark values via `light-dark()`.
2. **Bridge**: maps those tokens onto Bootstrap 6's `--bs-*` variables, so plain Bootstrap markup already looks like shadcn.
3. **Components**: per-component CSS you copy into your project and edit.

Tokens and components sit in Bootstrap 6's `custom` cascade layer, so Bootstrap utilities still win. The bridge's `:root` block is unlayered, because Bootstrap 6 alpha.2 emits its own `:root` tokens unlayered; load shadcn-bootstrap after Bootstrap. The same CSS also works in plain HTML and server templates.

**Status:** early release, `0.0.9` on npm and jsDelivr. <!-- x-release-please-version -->

Targets Bootstrap `6.0.0-alpha.2` (exactly that version, since each alpha renames things) and Bootstrap 5.3. Tokens, bridge and all 66 shadcn/ui components are released, each as CSS plus a React component. [Support](https://shadcn-bootstrap.pages.dev/docs/support/) lists the frameworks and browsers, how settled each component is, and what a new version can change. The [changelog](https://shadcn-bootstrap.pages.dev/docs/changelog/) has the upgrade steps.

## Install with the CLI

This is the recommended way: your project gets only the components you use, and you can edit them. Run it in your project's folder:

```bash
npx shadcn-bootstrap init
npx shadcn-bootstrap add button card
```

`init` detects the framework (React with Vite, Next.js, Django, or plain HTML), asks for a base color, writes `components.json` (or `shadcn-bootstrap.json`, when `components.json` is shadcn/ui's), copies `tokens.css`, `bridge.css`, an empty `components/index.css` and (React and Next.js) `lib/utils.ts`, installs Bootstrap (plain HTML links it from the CDN instead), and adds the imports to your entry file:

| Framework | What `init` wires up |
| --- | --- |
| React (Vite) | CSS imports and `import "bootstrap";` in `src/main.tsx` |
| Next.js (App Router) | CSS imports in `app/layout.tsx`, plus `components/bootstrap-client.tsx` rendered before `</body>` |
| Plain HTML | Bootstrap's CDN files and the three stylesheets in `index.html` |
| Django | Nothing in your templates: it copies the stylesheets to `static/css/` and prints the tags for your base template |

Running it again changes nothing. `add` copies each component (and the ones it depends on) for your project, with its CSS imported from `components/index.css`, and won't overwrite a file you've edited unless you pass `--overwrite`. `diff` compares your copies with the registry of the release your project was set up with; in a project on an older release, `npx shadcn-bootstrap@latest diff` prints the command that [moves it to the new one](https://shadcn-bootstrap.pages.dev/docs/cli/#update-your-copies). `list` shows what's available. Blocks install the same way: `npx shadcn-bootstrap add login-01`. Pass `-y` to accept the defaults and `--no-install` to print install commands instead of running them. The [CLI docs](https://shadcn-bootstrap.pages.dev/docs/cli/) cover every option.

In a Django project (5.2 or later), run it next to `manage.py`. `add button card dialog table django-forms` copies templates to `templates/ui/` and a form mixin that renders Django's forms, errors included, in shadcn's style. The [Django guide](https://shadcn-bootstrap.pages.dev/docs/frameworks/django/) has the steps, and [examples/django-dashboard](https://github.com/achingachris/shadcn-bootstrap/tree/main/examples/django-dashboard) is a complete app.

Vue, Nuxt and Angular projects need `npx shadcn-bootstrap@0.0.9`, the last version with those components.

## Or import the bundle

The bundle has the CSS of every component, up to 35 KB gzipped (42 KB for Bootstrap 5.3) on top of Bootstrap, whether you use it or not. The CLI above ships only what you add.

```bash
npm install bootstrap@6.0.0-alpha.2 shadcn-bootstrap
```

Import Bootstrap's CSS first, then shadcn-bootstrap, once at the app root. Bootstrap 6's JavaScript is ESM and reads `document`, so load it on the client:

| Framework | CSS | Bootstrap JavaScript |
| --- | --- | --- |
| React (Vite) | `src/main.tsx`: `import "bootstrap/dist/css/bootstrap.min.css"; import "shadcn-bootstrap";` | `import "bootstrap";` in `src/main.tsx` |
| Next.js (App Router) | `app/layout.tsx`: same two imports | Client component: `useEffect(() => { import("bootstrap"); }, [])` |

Then copy the components you use from the package: they are under `node_modules/shadcn-bootstrap/dist/registry/<name>/` (`react/` and the CSS), with `cn()` in `dist/registry/lib/utils.ts`. The [docs](https://shadcn-bootstrap.pages.dev/docs/) have a full guide per framework, and every example has React and HTML tabs.

**UI Blocks** are whole pages and page sections built from the components, modeled on shadcn/ui's blocks: more than 500 of them, from navbars, login pages and sidebar layouts to dashboards, marketing sections, settings, ecommerce and AI chat screens. The package has them under `dist/registry/blocks/<name>/`: the dashboard, login, signup and sidebar blocks since 0.0.5, the rest since 0.0.6, and a block for each chart from 0.0.9. The Footer, a page section, is listed with them. Browse them on [/docs/blocks/](https://shadcn-bootstrap.pages.dev/docs/blocks/). Each block also has a plain HTML page that links everything it needs from the CDN: in the HTML tab of its code panel on the docs (with a download), and in the package under `dist/registry/blocks/<name>/html/` since 0.0.7.

**Everything else in Bootstrap 6** comes along, presented the shadcn/ui way. Bootstrap components that shadcn/ui doesn't have (Chip, Close Button, List Group, Floating Label, Password Strength, Stepper, Navbar, Nav Overflow, Scrollspy, Image) are built like the others, in shadcn's style, and are in the package since 0.0.5 (Image since 0.0.6). The docs also cover Bootstrap's layout grid, utilities and helpers under shadcn's tokens, each with its Tailwind equivalent, and [/docs/bootstrap/](https://shadcn-bootstrap.pages.dev/docs/bootstrap/) maps every page of Bootstrap's docs to where it's covered.

## Install from the CDN (no build step)

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/css/bootstrap.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/shadcn-bootstrap@0.0.9/dist/css/shadcn-bootstrap.min.css"> <!-- x-release-please-version -->
<script type="module" src="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js"></script>
```

Load Bootstrap first, then shadcn-bootstrap. Bootstrap 6's JS is ESM-only, so its script needs `type="module"`.

## Bootstrap 5.3

From 0.0.9 the same components, tokens and CLI also work on stock Bootstrap 5.3:

```bash
npx shadcn-bootstrap init --bootstrap 5
npx shadcn-bootstrap add button card
```

Every other command follows the version `init` set up. To import the bundle instead, use `shadcn-bootstrap/v5` after Bootstrap's CSS, or `dist/css/v5/shadcn-bootstrap.min.css` from the CDN. A few components that rely on Bootstrap 6's JavaScript (Select, Combobox, Calendar and others) and the UI Blocks need Bootstrap 6. The [Bootstrap 5.3 guide](https://shadcn-bootstrap.pages.dev/docs/v5/) lists what's supported and how to move to Bootstrap 6 later.

## Theming

Switch base color by loading a theme file after the bundle, or paste a block from the docs theme generator:

<!-- x-release-please-start-version -->
```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/shadcn-bootstrap@0.0.9/dist/css/themes/slate.css">
```
<!-- x-release-please-end -->

Dark mode follows the OS by default. Force it with Bootstrap's attribute on any element: `<html data-bs-theme="dark">`.

Browser support matches Bootstrap 6 Alpha 2: Chrome/Edge 138+, Firefox 147+, Safari 26+.

## Develop

Requires Node 22.23+ (the docs site uses Astro 7).

```bash
npm install
```

```bash
npm run build
```

```bash
npm run docs:dev
```

| Script | What it does |
| --- | --- |
| `npm run build` | Builds `dist/css`, validates and builds `dist/registry`, and copies the CLI to `dist/bin` |
| `npm run lint` | Stylelint over the Sass sources |
| `npm test` | Builds the package, then runs the tests that need no browser: the CLI, color contrast and the scripts in HTML blocks |
| `npm run size` | Checks the gzipped size of the CSS against its budget |
| `npm run typecheck` | Type-checks the React component sources |
| `npm run docs:dev` | Docs site at http://localhost:4321 |
| `npm run docs:build` | Static docs build in `docs/dist` |

Contributions are welcome: [CONTRIBUTING.md](CONTRIBUTING.md) has the branches, commit titles and checks. Please report security problems privately, as [SECURITY.md](SECURITY.md) describes.

## License

MIT. Includes shadcn/ui's MIT notice; see [LICENSE](LICENSE).

## Contributors

Thanks to everyone who has contributed to shadcn-bootstrap.

<a href="https://github.com/achingachris/shadcn-bootstrap/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=achingachris/shadcn-bootstrap" alt="Contributors to shadcn-bootstrap">
</a>

The image counts commit authors only. Thanks also to [@Tech-Nalandadata](https://github.com/Tech-Nalandadata).
