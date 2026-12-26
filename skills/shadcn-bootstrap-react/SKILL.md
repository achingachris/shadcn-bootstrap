---
name: shadcn-bootstrap-react
description: Set up shadcn-bootstrap in a React app built with Vite. Covers npx shadcn-bootstrap init and add (0.0.8+), installing Bootstrap 6 and shadcn-bootstrap from npm by hand, the @/ path alias, importing the CSS in order in src/main.tsx, loading Bootstrap's JavaScript, copying components into src/components/ui/, using them like shadcn/ui, and a dark mode toggle. Use when adding shadcn-bootstrap to a React or Vite project, using <Button variant="outline"> or <Card> on Bootstrap 6 in React, wiring Bootstrap's JS into a React SPA, or when React components render unstyled or data-bs-toggle does nothing. For server rendering use the Next.js skill.
guide: /docs/frameworks/react/
---

# shadcn-bootstrap with React (Vite)

shadcn-bootstrap targets Bootstrap 6. Its React components keep shadcn's API (`variant`, `size`, `asChild`, `buttonVariants()`, `data-slot`) and render Bootstrap 6 classes; shadcn-bootstrap's CSS supplies the look and Bootstrap's JavaScript supplies behavior through `data-bs-*` attributes. This skill covers a client-rendered Vite app. For Next.js, use `shadcn-bootstrap-next`.

The components target **React 19** (ref as a prop, no `forwardRef`; `<Context value>`; `React.use`).

## Workflow

- [ ] Step 1: Create the app and install
- [ ] Step 2: Add the `@/` alias
- [ ] Step 3: Import CSS and JavaScript
- [ ] Step 4: Add components
- [ ] Step 5: Use components
- [ ] Step 6: Add a dark mode toggle
- [ ] Step 7: Verify

---

## Step 1: Create the app and install

Skip the first command in an existing app.

```sh
npm create vite@latest my-app -- --template react-ts
cd my-app
npx shadcn-bootstrap init -y
```

`init` (shadcn-bootstrap 0.0.8+) does Step 3 for you: it writes `components.json`, copies `tokens.css`, `bridge.css` and an empty `components/index.css` into `src/styles/`, writes `src/lib/utils.ts`, installs Bootstrap, and adds the CSS imports and `import "bootstrap";` to `src/main.tsx`, above the template's own CSS import. It's idempotent; `--base slate` picks another base color, `--no-install` prints the install command instead of running it. Where the by-hand steps below load the bundle (`shadcn-bootstrap`), `init` loads its own copies instead: `tokens.css`, `bridge.css` and `components/index.css`, which `add` fills with each component's CSS. Then do Step 2 and go to Step 4.

From 0.0.9, `init` stops when `package.json` has Bootstrap 5. Ask the user, then pass `--bootstrap 6` (moves the project, as this skill describes) or `--bootstrap 5` (stays on 5.3: follow https://shadcn-bootstrap.pages.dev/docs/v5/ for its class names and setup).

Without the CLI, install both packages and do Steps 2 and 3 by hand:

```sh
npm install --save-exact bootstrap@6.0.0-alpha.2 shadcn-bootstrap
```

Both packages are pre-1.0, so keep exact versions. Bootstrap's peer dependencies (`@floating-ui/dom`, `vanilla-calendar-pro`) are installed with it by npm 7+.

---

## Step 2: Add the `@/` alias

The components import `cn` from `@/lib/utils` and each other from `@/components/ui/<name>`. Point `@` at `src`. (Without the alias, `npx shadcn-bootstrap add` rewrites those imports to relative paths in the files it copies; add the alias before `add` to keep `@/`.)

`vite.config.ts`:

```ts
import path from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
});
```

Add the same mapping to `compilerOptions` in `tsconfig.json` and `tsconfig.app.json` (install `@types/node` if `node:path` doesn't type-check):

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": { "@/*": ["./src/*"] }
  }
}
```

---

## Step 3: Import CSS and JavaScript

In `src/main.tsx`, import Bootstrap's CSS first, then shadcn-bootstrap, then Bootstrap's JavaScript. Without server rendering, Bootstrap can load at the top level. It handles clicks, focus and hover from `document`, so `data-bs-toggle`, `data-bs-dismiss` and similar attributes work in everything React renders later. A few Bootstrap plugins (OTP input, range, Combobox, nav overflow, password strength, scrollspy) only scan the page once, when it loads. The components built on one (Input OTP, Combobox's control, Nav Overflow, Password Strength, Scrollspy, Carousel, Calendar) start it themselves when they mount; for markup you write by hand, call the plugin's `getOrCreateInstance()` after it renders.

```tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "shadcn-bootstrap";
import "bootstrap";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

`import "shadcn-bootstrap"` loads the bundle (tokens, bridge and the CSS of every component in the version you installed). If you would rather own the CSS files, copy `node_modules/shadcn-bootstrap/dist/css/tokens.css` and `bridge.css` to `src/styles/`, plus each component's `<name>.css` from `dist/registry/<name>/` into `src/styles/components/`, and import them in that order instead of the bundle:

```tsx
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/tokens.css";
import "./styles/bridge.css";
import "./styles/components/index.css"; // @import "./button.css"; and so on
```

That is the layout `npx shadcn-bootstrap init` writes. Remove the Vite template's `index.css` import if its styles fight the tokens.

---

## Step 4: Add components

```sh
npx shadcn-bootstrap add button card input label
```

`add` copies each component and its `registryDependencies` into `src/components/ui/`, their CSS into `src/styles/components/` (imported from `src/styles/components/index.css`), and won't overwrite a file you edited unless you pass `--overwrite`. `npx shadcn-bootstrap diff` lists your changes against the registry.

Blocks install the same way (CLI, shadcn-bootstrap 0.0.8+): `npx shadcn-bootstrap add login-01`. They're written as Next.js App Router pages, so in a Vite app the page lands in `src/app/login/page.tsx` and its parts in `src/components/`; import the page's default export into a route of your router. Blocks use no `next/*` API. `add` installs the npm packages a block imports (`lucide-react`). Images point at `/placeholder.svg`: add one to `public/` or replace them. Blocks that write the same file (login-01 to login-05) need `--overwrite` to replace each other.

Without the CLI, copy by hand from the package:

```sh
mkdir -p src/components/ui src/lib
cp node_modules/shadcn-bootstrap/dist/registry/lib/utils.ts src/lib/utils.ts
for c in button card input label; do
  cp node_modules/shadcn-bootstrap/dist/registry/$c/react/*.tsx src/components/ui/
done
```

Copy each component's `registryDependencies` too (listed in `dist/registry/<name>/<name>.json`). Only components in the version you installed are in the package; `ls node_modules/shadcn-bootstrap/dist/registry` shows them. See `shadcn-bootstrap-components` for dependencies, props and behavior.

---

## Step 5: Use components

`src/App.tsx`:

```tsx
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function App() {
  return (
    <Card style={{ width: "22rem" }}>
      <CardHeader>
        <CardTitle>Create project</CardTitle>
        <CardDescription>Deploy your new project in one click.</CardDescription>
      </CardHeader>
      <CardContent>
        <Label htmlFor="name">Name</Label>
        <Input id="name" placeholder="Name of your project" />
      </CardContent>
      <CardFooter className="justify-content-between">
        <Button variant="outline">Cancel</Button>
        <Button>Deploy</Button>
      </CardFooter>
    </Card>
  );
}
```

`className` accepts Bootstrap 6 utilities (`justify-content-between`, `gap-3`, `md:d-flex`), not Tailwind classes. Every docs component page shows its examples in the **React / Next.js** tab.

---

## Step 6: Add a dark mode toggle

Tokens follow the OS by default. The toggle sets Bootstrap's `data-bs-theme` on `<html>` for Light or Dark, removes it for System, and remembers the choice.

`src/components/mode-toggle.tsx`:

```tsx
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

type Mode = "light" | "dark" | "system";

const modes: { value: Mode; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];

export function ModeToggle() {
  const [mode, setMode] = useState<Mode>("system");

  // Read the saved choice after mounting, so the server render and the first client render match.
  useEffect(() => {
    const saved = localStorage.getItem("color-mode");
    if (saved === "light" || saved === "dark") setMode(saved);
  }, []);

  function choose(next: Mode) {
    const root = document.documentElement;
    if (next === "system") {
      root.removeAttribute("data-bs-theme");
      localStorage.removeItem("color-mode");
    } else {
      root.setAttribute("data-bs-theme", next);
      localStorage.setItem("color-mode", next);
    }
    setMode(next);
  }

  return (
    <div role="group" aria-label="Color mode" className="d-flex gap-1">
      {modes.map(({ value, label }) => (
        <Button
          key={value}
          size="sm"
          variant={mode === value ? "secondary" : "ghost"}
          aria-pressed={mode === value}
          onClick={() => choose(value)}
        >
          {label}
        </Button>
      ))}
    </div>
  );
}
```

To restore the saved mode without a flash, add this to `index.html`'s `<head>`, before the module script:

```html
<script>try{const m=localStorage.getItem("color-mode");if(m)document.documentElement.setAttribute("data-bs-theme",m)}catch(e){}</script>
```

To set a mode on part of a page (`<section data-bs-theme="dark">`), add `build: { cssTarget: ["chrome123", "firefox120", "safari17.5"] }` to `vite.config.ts`. Without it Vite 8's production build rewrites `light-dark()` and the section keeps the page's colors. A mode on `<html>` needs nothing.

---

## Step 7: Verify

1. `npm run dev` and open the app. The Deploy button is a flat near-black fill and Cancel an outline button; if they look like stock Bootstrap, check the CSS order in `main.tsx`.
2. `npx tsc -b` (or `npm run build`) passes, which confirms the `@/` alias resolves in both Vite and TypeScript.
3. A `data-bs-toggle="collapse"` button opens its target, so Bootstrap's JavaScript is running.
4. The toggle switches light and dark, and a reload keeps the choice without a flash.
5. Tab through the card: inputs and buttons show the 3px focus ring.
