---
name: shadcn-bootstrap-angular
description: Set up shadcn-bootstrap in an Angular app. Covers npx shadcn-bootstrap init and add (0.0.8+), installing Bootstrap 6 and shadcn-bootstrap by hand, listing the CSS in angular.json styles in order, loading Bootstrap's ESM JavaScript in afterNextRender (safe with server-side rendering), copying standalone components and directives into src/app/ui/, using sb-prefixed directives on native elements (<button sbButton>, <input sbInput>) and elements for composites (<sb-card>, <sb-switch>), forms, and a dark mode toggle. Use when adding shadcn-bootstrap or Bootstrap 6 to an Angular project, using shadcn-style components in Angular templates, wiring Bootstrap's JS into Angular or Angular SSR, or when data-bs-toggle does nothing in an Angular app.
guide: /docs/frameworks/angular/
---

# shadcn-bootstrap with Angular

shadcn-bootstrap targets Bootstrap 6. In Angular it follows Angular conventions (as spartan/ui does): native elements get an attribute directive, `<button sbButton variant="outline">` and `<input sbInput>`, so forms and accessibility work as usual; composite parts are elements, `<sb-card>`, `<sb-card-header>`, `<sb-switch>`. Everything is standalone with signal inputs, renders Bootstrap 6 classes, and is styled by shadcn-bootstrap's CSS. Bootstrap's JavaScript supplies behavior through `data-bs-*` attributes.

The components are written for current Angular (standalone by default, signal `input()` and `model()`, `@if` control flow, `afterNextRender`); the repository type-checks them against Angular 20.

## Workflow

- [ ] Step 1: Create the app and install
- [ ] Step 2: Add the CSS to angular.json
- [ ] Step 3: Load Bootstrap's JavaScript
- [ ] Step 4: Add components
- [ ] Step 5: Use components
- [ ] Step 6: Add a dark mode toggle
- [ ] Step 7: Verify

---

## Step 1: Create the app and install

Skip the first command in an existing app.

```sh
npx @angular/cli@latest new my-app --style=css
cd my-app
npx shadcn-bootstrap init -y
```

`init` (shadcn-bootstrap 0.0.8+) does Steps 2 and 3 for you: it writes `components.json`, copies `tokens.css`, `bridge.css` and an empty `components/index.css` into `src/styles/`, installs Bootstrap, puts Bootstrap's CSS and those three files at the front of `styles` in `angular.json`, and adds `afterNextRender(() => import("bootstrap"))` to the root component. It's idempotent; `--base slate` picks another base color, `--no-install` prints the install command instead of running it. Where the by-hand steps below load the bundle (`shadcn-bootstrap`), `init` loads its own copies instead: `tokens.css`, `bridge.css` and `components/index.css`, which `add` fills with each component's CSS.

From 0.0.9, `init` stops when `package.json` has Bootstrap 5. Ask the user, then pass `--bootstrap 6` (moves the project, as this skill describes) or `--bootstrap 5` (stays on 5.3: follow https://shadcn-bootstrap.pages.dev/docs/bootstrap-5/ for its class names and setup).

Without the CLI, install both packages and do Step 2 by hand:

```sh
npm install --save-exact bootstrap@6.0.0-alpha.2 shadcn-bootstrap
```

Angular components don't use `cn` or the `@/` alias, so there is no `lib/utils.ts` and no path mapping to add.

---

## Step 2: Add the CSS to angular.json

List Bootstrap first, then shadcn-bootstrap in the build target's `styles` (`projects.<app>.architect.build.options.styles`):

```json
"styles": [
  "node_modules/bootstrap/dist/css/bootstrap.min.css",
  "node_modules/shadcn-bootstrap/dist/css/shadcn-bootstrap.min.css",
  "src/styles.css"
]
```

The bundle holds tokens, bridge and the CSS of every component in the version you installed. Order matters: the bridge overrides Bootstrap's unlayered `:root` variables, so it must come after Bootstrap.

To own the CSS instead, copy `node_modules/shadcn-bootstrap/dist/css/tokens.css` and `bridge.css` to `src/styles/`, component CSS from `dist/registry/<name>/<name>.css` to `src/styles/components/` (with an `index.css` that `@import`s them), and list `src/styles/tokens.css`, `src/styles/bridge.css`, `src/styles/components/index.css` after Bootstrap. That is the layout `npx shadcn-bootstrap init` writes.

Restart `ng serve` after editing `angular.json`.

---

## Step 3: Load Bootstrap's JavaScript

Bootstrap 6's JavaScript is ESM and reads `document`. Import it in `afterNextRender`, which only runs in the browser, so it also works with server-side rendering. It handles clicks, focus and hover from `document`, so `data-bs-toggle`, `data-bs-dismiss` and similar attributes then work in every template. A few Bootstrap plugins (OTP input, range, Combobox, nav overflow, password strength, scrollspy) only scan the page once, when it loads. The components built on one (Input OTP, Combobox's control, Nav Overflow, Password Strength, Scrollspy, Carousel, Calendar) start it themselves when they mount; for markup you write by hand, call the plugin's `getOrCreateInstance()` after it renders.

`src/app/app.ts`:

```ts
import { Component, afterNextRender } from "@angular/core";
import { RouterOutlet } from "@angular/router";

@Component({
  selector: "app-root",
  imports: [RouterOutlet],
  template: `<router-outlet />`,
})
export class App {
  constructor() {
    afterNextRender(() => import("bootstrap"));
  }
}
```

Don't add Bootstrap's JS to the `scripts` array in `angular.json`: those load as classic scripts, and Bootstrap 6's JS is ESM-only.

---

## Step 4: Add components

```sh
npx shadcn-bootstrap add button card input label
```

`add` copies each component and its `registryDependencies` into `src/app/ui/`, their CSS into `src/styles/components/` (imported from `src/styles/components/index.css`), and won't overwrite a file you edited unless you pass `--overwrite`. `npx shadcn-bootstrap diff` lists your changes against the registry.

Without the CLI, copy by hand; each component is one `.ts` file:

```sh
mkdir -p src/app/ui
for c in button card input label; do
  cp node_modules/shadcn-bootstrap/dist/registry/$c/angular/*.ts src/app/ui/
done
```

Copy each component's `registryDependencies` too (`dist/registry/<name>/<name>.json`). Only components in the version you installed are in the package. See `shadcn-bootstrap-components`.

Blocks (whole pages, https://shadcn-bootstrap.pages.dev/docs/blocks/) install the same way: every block has an Angular version, from 0.0.9. `npx shadcn-bootstrap add login-01` copies its components, writes the page, a standalone `LoginPage` component, to `src/app/login/login-page.ts` and its parts to `src/app/components/` (`login-form.ts`), and installs `@lucide/angular` for blocks with icons. Add the page to `app.routes.ts`: `{ path: "login", component: LoginPage }`. By hand, the block's `dist/registry/blocks/<name>/<name>.json` lists each file with `framework: "angular"` and its `target` (under `src/`); parts without one go in `src/app/components/`, with their `@/components/ui/...` and `@/components/...` imports pointed at those folders, and `frameworkDependencies.angular` names the npm packages. Block components use `ChangeDetectionStrategy.OnPush` and keep their state in signals: keep state you add to them in signals too, or it won't render.

---

## Step 5: Use components

Import the directive and component classes (named `Sb<Part>`) into a standalone component. Many files also export an array such as `SbCardImports` with every part.

`src/app/create-project.ts`:

```ts
import { Component } from "@angular/core";
import { SbButton } from "./ui/button";
import { SbCard, SbCardContent, SbCardDescription, SbCardFooter, SbCardHeader, SbCardTitle } from "./ui/card";
import { SbInput } from "./ui/input";
import { SbLabel } from "./ui/label";

@Component({
  selector: "app-create-project",
  imports: [SbButton, SbCard, SbCardContent, SbCardDescription, SbCardFooter, SbCardHeader, SbCardTitle, SbInput, SbLabel],
  template: `
    <sb-card style="width: 22rem">
      <sb-card-header>
        <sb-card-title>Create project</sb-card-title>
        <sb-card-description>Deploy your new project in one click.</sb-card-description>
      </sb-card-header>
      <sb-card-content>
        <label sbLabel for="name">Name</label>
        <input sbInput id="name" placeholder="Name of your project" />
      </sb-card-content>
      <sb-card-footer class="justify-content-between">
        <button sbButton variant="outline">Cancel</button>
        <button sbButton>Deploy</button>
      </sb-card-footer>
    </sb-card>
  `,
})
export class CreateProject {}
```

- Directives sit on the native element, so `ngModel`, reactive forms, `disabled` and `type` work unchanged: `<input type="checkbox" sbCheckbox [(ngModel)]="agree">`.
- Element components that wrap an input take signal inputs and models: `<sb-switch inputId="airplane" [(checked)]="airplane" />`. `aria-labelledby` on `<sb-switch>` goes to its input.
- A component whose host is `display: contents` takes a class for the element it renders through an input, where React has `className`: `<sb-sidebar collapsible="none" sidebarClass="d-none lg:d-flex">`, `<sb-sidebar-trigger buttonClass="ms-auto">`, `<sb-table tableClass="table-striped">`.
- A filter chip is controlled, as in React: `<button sbChip [pressed]="filter() === 'all'" (pressedChange)="filter.set('all')">` stays pressed until `filter` changes. `[defaultPressed]` makes one that toggles itself, and `[(pressed)]` binds both ways.
- `<a sbButton href="/docs">` styles a link as a button (Angular's equivalent of `asChild`).
- Composites link their parts by id: `<sb-dialog>`, `<button sbButton sbDialogTrigger>`, `<dialog sbDialogContent>`. Bootstrap's Dialog plugin opens and closes it.
- `class` takes Bootstrap 6 utilities, not Tailwind. Every docs component page has an **Angular** tab.

---

## Step 6: Add a dark mode toggle

`src/app/mode-toggle.ts`:

```ts
import { Component, afterNextRender, signal } from "@angular/core";
import { SbButton } from "./ui/button";

type Mode = "light" | "dark" | "system";

@Component({
  selector: "app-mode-toggle",
  imports: [SbButton],
  template: `
    <div role="group" aria-label="Color mode" class="d-flex gap-1">
      @for (m of modes; track m.value) {
        <button
          sbButton
          size="sm"
          [variant]="mode() === m.value ? 'secondary' : 'ghost'"
          [attr.aria-pressed]="mode() === m.value"
          (click)="choose(m.value)"
        >
          {{ m.label }}
        </button>
      }
    </div>
  `,
})
export class ModeToggle {
  readonly modes: { value: Mode; label: string }[] = [
    { value: "light", label: "Light" },
    { value: "dark", label: "Dark" },
    { value: "system", label: "System" },
  ];
  readonly mode = signal<Mode>("system");

  constructor() {
    afterNextRender(() => {
      const saved = localStorage.getItem("color-mode");
      if (saved === "light" || saved === "dark") this.mode.set(saved);
    });
  }

  choose(next: Mode) {
    const root = document.documentElement;
    if (next === "system") {
      root.removeAttribute("data-bs-theme");
      localStorage.removeItem("color-mode");
    } else {
      root.setAttribute("data-bs-theme", next);
      localStorage.setItem("color-mode", next);
    }
    this.mode.set(next);
  }
}
```

To restore the choice without a flash, add an inline script to `src/index.html`'s `<head>`: `try{const m=localStorage.getItem("color-mode");if(m)document.documentElement.setAttribute("data-bs-theme",m)}catch(e){}`.

---

## Step 7: Verify

1. `ng serve`: the card shows shadcn styling. Stock Bootstrap styling means the `styles` order is wrong or the server wasn't restarted.
2. `ng build` passes (it type-checks templates, catching a missing class in `imports`).
3. A `data-bs-toggle="collapse"` trigger or `sbDialogTrigger` works, so Bootstrap's JavaScript loaded. With SSR, the server log shows no "document is not defined".
4. Tab through the form: controls show the 3px focus ring; `disabled` dims them.
5. The toggle switches modes, and a reload keeps the choice.
