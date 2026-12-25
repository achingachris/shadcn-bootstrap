// Code for the framework guides. Kept in TypeScript rather than inline in MDX, because
// MDX strips leading spaces from multi-line strings inside indented JSX attributes.
// Each guide renders the HTML these produce, so every snippet shows its output.
import { bootstrap, bootstrap5, VERSION } from "./build-info";
import { addBlockOutput, addOutput } from "./cli-output";
import login01 from "../../../registry/blocks/login-01/login-01.json";
import { toFrameworks } from "./frameworks";

const indent = (s: string, n: number) => s.split("\n").map((l) => (l.trim() ? " ".repeat(n) + l : l)).join("\n");

// --save-exact: both are pre-1.0, so the docs tell readers to pin exact versions.
export const installCommand = `npm install --save-exact bootstrap@${bootstrap.version} shadcn-bootstrap@${VERSION}`;
export const installOutput = "added 6 packages, and audited 7 packages in 2s\n\n2 packages are looking for funding\n  run `npm fund` for details\n\nfound 0 vulnerabilities";
export const addCommand = "npx shadcn-bootstrap add button card input label";

/** What the guides' example page renders (plain HTML, also the HTML-project version). */
export const demoHtml = `<div class="card" style="width: 22rem">
  <div class="card-header">
    <h3 class="card-title">Create project</h3>
    <p class="card-description">Deploy your new project in one click.</p>
  </div>
  <div class="card-body">
    <label class="form-label" for="name">Name</label>
    <input class="form-control" id="name" placeholder="Name of your project">
  </div>
  <div class="card-footer justify-content-between">
    <button type="button" class="btn btn-outline">Cancel</button>
    <button type="button" class="btn btn-solid theme-primary">Deploy</button>
  </div>
</div>`;

const demo = toFrameworks(demoHtml).parts;

/** Uses Bootstrap's data API, so it only works once Bootstrap's JavaScript is loaded. */
export const jsDemoHtml = `<div style="width: 20rem">
  <button type="button" class="btn btn-outline" data-bs-toggle="collapse" data-bs-target="#details" aria-expanded="false" aria-controls="details">
    Show details
  </button>
  <div class="collapse" id="details">
    <div class="alert mt-3" role="status">
      <div class="alert-title">Bootstrap's JavaScript is running</div>
      <div class="alert-description">This panel opened through data-bs-toggle="collapse".</div>
    </div>
  </div>
</div>`;

/**
 * Plain-JS mode toggle: Light, Dark or System. The HTML version on /docs/dark-mode/, and the
 * preview of each framework guide's ModeToggle. System removes data-bs-theme, so the page
 * follows prefers-color-scheme again.
 */
export const modeToggleHtml = `<div role="group" aria-label="Color mode" class="d-flex gap-1">
  <button type="button" class="btn btn-sm btn-text" data-mode="light">Light</button>
  <button type="button" class="btn btn-sm btn-text" data-mode="dark">Dark</button>
  <button type="button" class="btn btn-sm btn-text" data-mode="system">System</button>
</div>
<script>
  const root = document.documentElement;
  const buttons = document.querySelectorAll("[data-mode]");

  function show(mode) {
    for (const button of buttons) {
      const on = button.dataset.mode === mode;
      button.setAttribute("aria-pressed", String(on));
      button.className = "btn btn-sm " + (on ? "btn-solid theme-secondary" : "btn-text");
    }
  }

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const mode = button.dataset.mode;
      if (mode === "system") root.removeAttribute("data-bs-theme");
      else root.setAttribute("data-bs-theme", mode);
      try {
        if (mode === "system") localStorage.removeItem("color-mode");
        else localStorage.setItem("color-mode", mode);
      } catch {}
      show(mode);
    });
  }

  show(root.getAttribute("data-bs-theme") ?? "system");
</script>`;

/** The `choose()` body shared by the framework ModeToggles. */
const chooseBody = (n: number) =>
  indent(
    `const root = document.documentElement;
if (next === "system") {
  root.removeAttribute("data-bs-theme");
  localStorage.removeItem("color-mode");
} else {
  root.setAttribute("data-bs-theme", next);
  localStorage.setItem("color-mode", next);
}`,
    n,
  );

const reactModeToggle = (useClient: boolean) => `${useClient ? `"use client";\n\n` : ""}import { useEffect, useState } from "react";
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
${chooseBody(4)}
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
}`;

/** Inline <head> script that applies the saved mode before first paint. */
export const noFlashScript = `try{const m=localStorage.getItem("color-mode");if(m)document.documentElement.setAttribute("data-bs-theme",m)}catch(e){}`;

/** What `init` prints: the files it copies, the Bootstrap install, then the entry-file edits. */
const initOutput = (framework: string, styles: string, utils: string | null, edits: string[], after: string[] = []) =>
  [
    `✔ Detected: ${framework}`,
    `? Base color: zinc`,
    `✔ Created ${styles}/tokens.css`,
    `✔ Created ${styles}/bridge.css`,
    `✔ Created ${styles}/components/index.css`,
    ...(utils ? [`✔ Created ${utils}`] : []),
    `✔ Wrote components.json`,
    `$ npm install --save-exact bootstrap@${bootstrap.version}`,
    `✔ Installed bootstrap@${bootstrap.version}`,
    ...edits,
    ...after,
    ``,
    `Next: npx shadcn-bootstrap add button card`,
  ].join("\n");

// --- Next.js ----------------------------------------------------------------

export const next = {
  init: initOutput("Next.js", "styles", "lib/utils.ts", ["✔ Created components/bootstrap-client.tsx", "✔ Updated app/layout.tsx"]),
  add: addOutput(["button", "card", "input", "label"], "react"),
  layout: `import type { Metadata } from "next";
import { BootstrapClient } from "@/components/bootstrap-client";
import "bootstrap/dist/css/bootstrap.min.css";
import "@/styles/tokens.css";
import "@/styles/bridge.css";
import "@/styles/components/index.css";

export const metadata: Metadata = { title: "My app" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: \`${noFlashScript}\` }} />
      </head>
      <body>
        {children}
        <BootstrapClient />
      </body>
    </html>
  );
}`,
  bootstrapClient: `"use client";

import { useEffect } from "react";

export function BootstrapClient() {
  useEffect(() => {
    import("bootstrap");
  }, []);
  return null;
}`,
  page: `${demo.reactImports.join("\n")}

export default function Page() {
  return (
${indent(demo.reactMarkup, 4)}
  );
}`,
  modeToggle: reactModeToggle(true),
};

// --- React (Vite) -----------------------------------------------------------

export const react = {
  // A stock Vite project has no "@/*" alias, so init says it writes relative imports.
  init: initOutput("React (Vite)", "src/styles", "src/lib/utils.ts", ["✔ Updated src/main.tsx"], [
    ``,
    `No "@/*" path alias found in tsconfig.json, so components import each other through relative paths.`,
  ]),
  // A Vite project keeps everything under src/ (the shared output is Next.js's layout).
  add: addOutput(["button", "card", "input", "label"], "react").replaceAll("components/ui/", "src/components/ui/").replaceAll("styles/components/", "src/styles/components/"),
  // A block's page and parts land under src/ too, and add says how to render the page without Next.js.
  addBlock: [
    addBlockOutput(login01, "react").replace(/^(✔ Created )/gm, "$1src/").replace(" from styles/", " from src/styles/"),
    "",
    "Blocks are written as Next.js App Router pages. In a Vite app, render the page's default export from your router.",
  ].join("\n"),
  main: `import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/tokens.css";
import "./styles/bridge.css";
import "./styles/components/index.css";
import "bootstrap";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);`,
  app: `${demo.reactImports.join("\n")}

export default function App() {
  return (
${indent(demo.reactMarkup, 4)}
  );
}`,
  modeToggle: reactModeToggle(false),
};

// --- Vue --------------------------------------------------------------------

export const vue = {
  init: initOutput("Vue (Vite)", "src/styles", "src/lib/utils.ts", ["✔ Updated src/main.ts"]),
  add: addOutput(["button", "card", "input", "label"], "vue"),
  main: `import { createApp } from "vue";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/tokens.css";
import "./styles/bridge.css";
import "./styles/components/index.css";
import "bootstrap";
import App from "./App.vue";

createApp(App).mount("#app");`,
  app: `<script setup lang="ts">
import { ref } from "vue";
${demo.vueImports.join("\n")}

const name = ref("");
</script>

<template>
${indent(demo.vueMarkup.replace('placeholder="Name of your project" />', 'placeholder="Name of your project" v-model="name" />'), 2)}
</template>`,
  modeToggle: `<script setup lang="ts">
import { onMounted, ref } from "vue";
import { Button } from "@/components/ui/button";

type Mode = "light" | "dark" | "system";

const modes: { value: Mode; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];

const mode = ref<Mode>("system");

onMounted(() => {
  const saved = localStorage.getItem("color-mode");
  if (saved === "light" || saved === "dark") mode.value = saved;
});

function choose(next: Mode) {
${chooseBody(2)}
  mode.value = next;
}
</script>

<template>
  <div role="group" aria-label="Color mode" class="d-flex gap-1">
    <Button
      v-for="{ value, label } in modes"
      :key="value"
      size="sm"
      :variant="mode === value ? 'secondary' : 'ghost'"
      :aria-pressed="mode === value"
      @click="choose(value)"
    >
      {{ label }}
    </Button>
  </div>
</template>`,
  nuxtConfig: `export default defineNuxtConfig({
  // Each component's index.ts would otherwise register under the same name as its .vue file.
  components: [{ path: "~/components", ignore: ["ui/**/index.ts"] }],
  css: [
    "bootstrap/dist/css/bootstrap.min.css",
    "~/assets/css/tokens.css",
    "~/assets/css/bridge.css",
    "~/assets/css/components/index.css",
  ],
});`,
  nuxtPlugin: `export default defineNuxtPlugin(async () => {
  await import("bootstrap");
});`,
};

// --- Angular ----------------------------------------------------------------

export const angular = {
  init: initOutput("Angular", "src/styles", null, ["✔ Updated angular.json (styles)", "✔ Updated src/app/app.ts"]),
  add: addOutput(["button", "card", "input", "label"], "angular"),
  styles: `"styles": [
  "node_modules/bootstrap/dist/css/bootstrap.min.css",
  "src/styles/tokens.css",
  "src/styles/bridge.css",
  "src/styles/components/index.css",
  "src/styles.css"
]`,
  app: `import { Component, afterNextRender } from "@angular/core";
import { RouterOutlet } from "@angular/router";

@Component({
  selector: "app-root",
  imports: [RouterOutlet],
  template: \`<router-outlet />\`,
})
export class App {
  constructor() {
    afterNextRender(() => import("bootstrap"));
  }
}`,
  createProject: `import { Component } from "@angular/core";
${demo.angularImports.join("\n")}

@Component({
  selector: "app-create-project",
  imports: [${demo.angularNames.join(", ")}],
  template: \`
${indent(demo.angularMarkup, 4)}
  \`,
})
export class CreateProject {}`,
  modeToggle: `import { Component, afterNextRender, signal } from "@angular/core";
import { SbButton } from "./ui/button";

type Mode = "light" | "dark" | "system";

@Component({
  selector: "app-mode-toggle",
  imports: [SbButton],
  template: \`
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
  \`,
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
${chooseBody(4)}
    this.mode.set(next);
  }
}`,
};

// --- Plain HTML and Bootstrap 5.3 -------------------------------------------

/** What `init` prints in a plain HTML project, which links Bootstrap from the CDN. */
export const htmlInit = `✔ Detected: Plain HTML
? Base color: zinc
✔ Created css/tokens.css
✔ Created css/bridge.css
✔ Created css/components/index.css
✔ Wrote components.json
✔ Updated index.html

Next: npx shadcn-bootstrap add button card`;

const installed = (spec: string, flag = "") => `$ npm install ${flag}${spec}\n✔ Installed ${spec}`;

/**
 * `init --bootstrap 5` prints the same, plus the version it settled on and the packages
 * Bootstrap 5's JavaScript needs: Popper, and types in a TypeScript project.
 */
const onBootstrap5 = (output: string) =>
  output
    .replace("\n", `\n✔ Bootstrap: ${bootstrap5.version}\n`)
    .replace(
      installed(`bootstrap@${bootstrap.version}`, "--save-exact "),
      [
        installed(`bootstrap@${bootstrap5.version}`, "--save-exact "),
        installed("@popperjs/core@^2.11.8"),
        installed("@types/bootstrap@^5.2.10", "--save-dev "),
      ].join("\n"),
    );

export const initV5 = {
  next: onBootstrap5(next.init),
  vue: onBootstrap5(vue.init),
  angular: onBootstrap5(angular.init),
  html: onBootstrap5(htmlInit),
};
