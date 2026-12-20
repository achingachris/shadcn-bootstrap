---
name: shadcn-bootstrap-components
description: Add shadcn-bootstrap components to an app and use them in React, Next.js, Vue or Angular. Covers checking a component's catalog release against the installed package (every catalog component is built; only those at or below your version ship on npm), adding them with npx shadcn-bootstrap add (0.0.8+) or copying files and registryDependencies from node_modules/shadcn-bootstrap/dist/registry by hand, how props map to Bootstrap 6 classes, behavior through Bootstrap's data-bs-* JavaScript loaded on the client, ComboboxControl for multiple values (Bootstrap 6 Alpha 2), and per-framework usage (React asChild, Vue as and v-model, Angular sb-prefixed directives and elements). Use when adding a component such as Button, Dialog, Select, Combobox, Tabs or Dropdown Menu, copying components by hand, a component renders unstyled or does nothing when clicked, opening a dialog from code, or asking what props or variants a component has.
guide: /docs/components/
---

# Add and use shadcn-bootstrap components

shadcn-bootstrap targets Bootstrap 6. Like shadcn/ui, components are copied into your project and become your code. Each component is thin: it maps shadcn's props to Bootstrap 6 classes, the component CSS styles those classes, and Bootstrap's own JavaScript does the behavior through `data-bs-*` attributes. React (and Next.js), Vue and Angular versions render the same classes, so one CSS file serves all of them.

Set up the framework first (`shadcn-bootstrap-react`, `-next`, `-vue`, `-angular`). Plain HTML projects skip components and copy the markup from `<name>.example.html`.

## Workflow

- [ ] Fast path: `npx shadcn-bootstrap add <name>` (does Steps 1 to 4)
- [ ] Step 1: Check the component is in your installed version
- [ ] Step 2: Resolve its dependencies
- [ ] Step 3: Copy the files
- [ ] Step 4: Make sure its CSS and Bootstrap's JavaScript load
- [ ] Step 5: Use it: props, variants and behavior
- [ ] Step 6: Use it in your framework
- [ ] Step 7: Verify

---

## Step 1: Check the component is in your installed version

From shadcn-bootstrap 0.0.8 the CLI does Steps 1 to 4 for you. Run `init` once per project (it writes `components.json`, the tokens, the bridge and `lib/utils.ts`, installs Bootstrap and adds the imports to the entry file), then `add`:

```sh
npx shadcn-bootstrap init -y
npx shadcn-bootstrap add alert-dialog
```

`add` resolves `registryDependencies`, copies the sources for the framework in `components.json` plus each CSS file, imports the CSS from `<styles>/components/index.css`, and records a hash per file. It refuses to overwrite a file you edited unless you pass `--overwrite`; `npx shadcn-bootstrap diff <name>` shows your changes against the registry. Then go to Step 5.

Copying by hand instead (no CLI, or an older package), everything is in the npm package:

```sh
ls node_modules/shadcn-bootstrap/dist/registry
```

- `registry.json` lists the components in the version you installed, with their frameworks and `registryDependencies`.
- `catalog.json` lists every component: shadcn/ui's 66, the Bootstrap 6 components shadcn/ui has no counterpart for (`origin: "bootstrap"`, such as Chip, Navbar and Stepper) and Footer (`section: "blocks"`). Every entry is `status: "built"`; `release` is the first npm version that ships it. A component whose `release` is newer than your installed version is not in `dist/registry` yet (docs show Built · unreleased until then).
- Each component folder holds `<name>.json` (the manifest), `<name>.css`, `<name>.example.html`, and `react/`, `vue/`, `angular/` sources.
- `lib/utils.ts` is the `cn()` helper the React and Vue components import from `@/lib/utils`.

---

## Step 2: Resolve its dependencies

Read `registryDependencies` in `dist/registry/<name>/<name>.json` and repeat for each dependency, dependencies first. Examples from the registry:

| Component | registryDependencies |
| --- | --- |
| `alert-dialog` | `dialog`, `button` |
| `sheet` | `drawer`, `button` |
| `combobox` | `select`, `button` |
| `toggle-group` | `toggle` (which needs `button`) |
| `sidebar` | `button`, `input`, `tooltip` |
| `checkbox`, `switch`, `field` | `label` |

```sh
node -p 'require("./node_modules/shadcn-bootstrap/dist/registry/alert-dialog/alert-dialog.json").registryDependencies'
```

---

## Step 3: Copy the files

Copy every file of your framework's type from the manifest's `files`, for the component and each dependency. Paths match what the CLI writes:

| Framework | Source in `dist/registry/<name>/` | Destination |
| --- | --- | --- |
| React, Next.js | `react/*.tsx` | `components/ui/` (`src/components/ui/` in Vite) |
| Vue, Nuxt | `vue/*.vue` + `vue/*.ts` (`index.ts`, and `utils.ts` where the component has one) | `src/components/ui/<name>/` |
| Angular | `angular/*.ts` | `src/app/ui/` |
| All | `<name>.css` | your styles folder, only if you don't load the bundle |

React and Vue also need `dist/registry/lib/utils.ts` at `lib/utils.ts` behind the `@/` alias (`src/lib/utils.ts` in Vite). Angular needs no helper.

```sh
R=node_modules/shadcn-bootstrap/dist/registry
for c in button dialog alert-dialog; do cp $R/$c/react/*.tsx src/components/ui/; done
```

The files are yours now: edit them freely. Upstream changes won't reach them unless you copy again.

---

## Step 4: Make sure its CSS and Bootstrap's JavaScript load

- **CSS**: `import "shadcn-bootstrap"` (or `dist/css/shadcn-bootstrap.min.css` in Angular) already contains every component's CSS in your version. If you copied the CSS files instead, import each `<name>.css` after `tokens.css` and `bridge.css`, dependencies' CSS included.
- **JavaScript**: Dialog, Alert Dialog, Drawer, Sheet, Dropdown Menu, Context Menu, Menubar, Navigation Menu, Select, Combobox, Tabs, Tooltip, Toast, Toggle, Slider, Sidebar, Collapsible, Carousel, Input OTP, Calendar, Date Picker, Navbar (its drawer), Nav Overflow, Scrollspy, Password Strength, Command (its dialog), Breadcrumb (its dropdown), Code Block (its wrap toggle) and Trace (its collapsible rows) rely on Bootstrap's plugins (29 components in all). Close Button only renders `data-bs-dismiss`, which needs the plugin of whatever it closes (Dialog, Drawer, Toast or Alert). The manifest's `bootstrap.js: true` is the authoritative list; `data-bs-` in `<name>.example.html` is not, because some components start the plugin themselves. Bootstrap's JS is ESM and reads `document`, so load it client-side only: `import "bootstrap"` in a Vite entry, `useEffect(() => { import("bootstrap") }, [])` in a Next.js client component, `afterNextRender(() => import("bootstrap"))` in Angular, a `.client.ts` plugin in Nuxt.

---

## Step 5: Use it: props, variants and behavior

Props map to Bootstrap 6 classes, listed in the manifest's `variants` and in the component source. Button:

| `variant` | Classes | `size` | Classes |
| --- | --- | --- | --- |
| `default` | `btn btn-solid theme-primary` | `default` | (none) |
| `secondary` | `btn btn-solid theme-secondary` | `sm` / `lg` | `btn-sm` / `btn-lg` |
| `destructive` | `btn btn-solid theme-danger` | `icon` | `btn-icon` |
| `outline` | `btn btn-outline` | `icon-sm` / `icon-lg` | `btn-icon btn-sm` / `btn-icon btn-lg` |
| `ghost` | `btn btn-text` | | |
| `link` | `btn btn-link` | | |

Every rendered element carries `data-slot="<part>"`, as in shadcn. Extra `className` / `class` values are merged, and should be Bootstrap 6 utilities.

Behavior comes from Bootstrap, not from component state. The components wire ids and `data-bs-*` attributes:

- Dialog: `<DialogTrigger>` renders `data-bs-toggle="dialog"` and `data-bs-target="#<id>"`; `<DialogContent>` renders a native `<dialog class="dialog">`; `<DialogClose>` renders `data-bs-dismiss="dialog"`. There is no `open` / `onOpenChange` prop. To open from code, give `<Dialog id="edit-profile">` an id and call `(await import("bootstrap")).Dialog.getOrCreateInstance("#edit-profile").show()`.
- Tabs and Select keep shadcn's `value`, `defaultValue` and `onValueChange`; Bootstrap's tab and combobox plugins handle switching and the keyboard.
- Combobox (Bootstrap 6 Alpha 2): single-select can stay a button trigger; multiple selection, editable search and custom values use `<ComboboxControl>` / `.combobox-control` with `<ComboboxControlInput>` / `.form-ghost.combobox-input` (not the old chip input). Multiple values submit as separate fields with the same name.
- Tooltip content is plain text that Bootstrap draws from the trigger's attributes; `<TooltipProvider>` exists only for shadcn compatibility.
- Toast: `<Toaster>` and `<Toast>` render the markup; show one with `Toast.getOrCreateInstance(element).show()`.

---

## Step 6: Use it in your framework

**React and Next.js**: shadcn's API. `variant`, `size`, `asChild`, `buttonVariants()`; refs are a normal prop (React 19). Stateful components start with `"use client"`.

```tsx
import { Button, buttonVariants } from "@/components/ui/button";

<Button variant="outline" size="sm">Edit</Button>
<Button asChild><a href="/login">Login</a></Button>
<a className={buttonVariants({ variant: "ghost" })} href="/docs">Docs</a>
```

**Vue**: `as` instead of `asChild`, `v-model` on form controls, `default-checked` for uncontrolled checkboxes and switches, `default-value` for uncontrolled inputs and textareas. Import from the folder: `import { Button } from "@/components/ui/button"`.

```vue
<Button as="a" href="/login">Login</Button>
<DialogTrigger :as="Button" variant="outline">Edit profile</DialogTrigger>
<Switch id="airplane" v-model="airplane" />
```

**Angular**: `sb` prefix. Directives on native elements, elements for composites; add the `Sb*` classes to `imports`.

```html
<button sbButton variant="outline" size="sm">Edit</button>
<a sbButton href="/login">Login</a>
<input type="checkbox" sbCheckbox [(ngModel)]="agree" />
<sb-switch inputId="airplane" [(checked)]="airplane" />
```

The docs component pages (`/docs/components/<name>/`; a page section such as Footer is at `/docs/blocks/<name>/`) show every example in React / Next.js, Vue, Angular and HTML tabs, plus the full source.

---

## Step 7: Verify

1. The component renders with shadcn styling in light and dark mode. Stock Bootstrap styling means its CSS (or a dependency's) isn't loaded, or loads before Bootstrap.
2. Interactive parts work: triggers open, `Escape` closes overlays, arrow keys move through menus and tabs. If nothing happens, Bootstrap's JavaScript isn't loaded on the client.
3. Imports resolve: no missing `@/lib/utils` or `@/components/ui/<dependency>` errors (React, Vue), no unknown element errors (Angular `imports`).
4. Keyboard focus shows the 3px ring; `disabled` dims the control.
