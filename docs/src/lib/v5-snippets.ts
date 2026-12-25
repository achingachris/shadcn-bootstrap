// Snippets shared by the Bootstrap 5.3 guides. The leading underscore keeps this file out of the routes.
// Components have the same names and props on both Bootstrap versions, so the framework code comes from
// lib/framework-snippets.ts. What differs is the markup underneath and the color mode: Bootstrap 5.3
// doesn't follow the operating system, so "System" has to look it up.
import { bootstrap5, V5_PACKAGE } from "./build-info";
import { addOutput, type CliFramework } from "./cli-output";
import { angular, initV5, next, noFlashScript, react, vue } from "./framework-snippets";

export const installCommand = `npm install --save-exact bootstrap@${bootstrap5.version} shadcn-bootstrap@${V5_PACKAGE}
npm install @popperjs/core@^2.11.8`;
export const typesCommand = "npm install --save-dev @types/bootstrap@^5.2.10";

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
    <button type="button" class="btn btn-outline-secondary">Cancel</button>
    <button type="button" class="btn btn-primary">Deploy</button>
  </div>
</div>`;

/** Uses Bootstrap's data API, so it only works once Bootstrap's JavaScript is loaded. */
export const jsDemoHtml = `<div style="width: 20rem">
  <button type="button" class="btn btn-outline-secondary" data-bs-toggle="collapse" data-bs-target="#details" aria-expanded="false" aria-controls="details">
    Show details
  </button>
  <div class="collapse" id="details">
    <div class="alert mt-3" role="status">
      <div class="alert-title">Bootstrap's JavaScript is running</div>
      <div class="alert-description">This panel opened through data-bs-toggle="collapse".</div>
    </div>
  </div>
</div>`;

const demoComponents = ["button", "card", "input", "label"];
const addDemo = (framework: CliFramework) => addOutput(demoComponents, framework, 5);

export const init = {
  ...initV5,
  react: initV5.vue
    .replace("Vue (Vite)", "React (Vite)")
    .replace("src/main.ts", "src/main.tsx")
    .replace("\n\nNext:", `\n\nNo "@/*" path alias found in tsconfig.json, so components import each other through relative paths.\n\nNext:`),
};
export const add = {
  next: addDemo("react"),
  react: addDemo("react").replaceAll("components/ui/", "src/components/ui/").replaceAll("styles/components/", "src/styles/components/"),
  vue: addDemo("vue"),
  angular: addDemo("angular"),
  html: addDemo("html"),
};

// --- Color mode -------------------------------------------------------------

/** For <head>: applies the saved mode or the system's before the first paint, and follows the system while nothing is saved. */
export const headScript = `<script>
  try {
    const dark = matchMedia("(prefers-color-scheme: dark)");
    const apply = () =>
      document.documentElement.setAttribute(
        "data-bs-theme",
        localStorage.getItem("color-mode") ?? (dark.matches ? "dark" : "light"),
      );
    apply();
    dark.addEventListener("change", apply);
  } catch {}
</script>`;

/** The same script on one line, for the Next.js layout. */
const headScriptInline = `try{const d=matchMedia("(prefers-color-scheme: dark)"),a=()=>document.documentElement.setAttribute("data-bs-theme",localStorage.getItem("color-mode")??(d.matches?"dark":"light"));a();d.addEventListener("change",a)}catch(e){}`;

export const nextLayout = next.layout.replace(noFlashScript, headScriptInline);

export const modeToggleHtml = `<div role="group" aria-label="Color mode" class="d-flex gap-1">
  <button type="button" class="btn btn-sm btn-text" data-mode="light">Light</button>
  <button type="button" class="btn btn-sm btn-text" data-mode="dark">Dark</button>
  <button type="button" class="btn btn-sm btn-text" data-mode="system">System</button>
</div>
<script>
  const buttons = document.querySelectorAll("[data-mode]");

  function show(mode) {
    for (const button of buttons) {
      const on = button.dataset.mode === mode;
      button.setAttribute("aria-pressed", String(on));
      button.className = "btn btn-sm " + (on ? "btn-secondary" : "btn-text");
    }
  }

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const mode = button.dataset.mode;
      const dark = matchMedia("(prefers-color-scheme: dark)").matches;
      const theme = mode === "system" ? (dark ? "dark" : "light") : mode;
      document.documentElement.setAttribute("data-bs-theme", theme);
      try {
        if (mode === "system") localStorage.removeItem("color-mode");
        else localStorage.setItem("color-mode", mode);
      } catch {}
      show(mode);
    });
  }

  let saved = null;
  try {
    saved = localStorage.getItem("color-mode");
  } catch {}
  show(saved ?? "system");
</script>`;

/** A framework's ModeToggle with the body of choose() that Bootstrap 5.3 needs. */
function toggle(source: string): string {
  const body = /^( *)const root = document\.documentElement;\n[\s\S]*?setItem\("color-mode", next\);\n *\}/m;
  if (!body.test(source)) throw new Error("The ModeToggle in lib/framework-snippets.ts changed: update lib/v5-snippets.ts.");
  return source.replace(body, (_, indent: string) =>
    [
      `const dark = matchMedia("(prefers-color-scheme: dark)").matches;`,
      `const theme = next === "system" ? (dark ? "dark" : "light") : next;`,
      `document.documentElement.setAttribute("data-bs-theme", theme);`,
      `if (next === "system") localStorage.removeItem("color-mode");`,
      `else localStorage.setItem("color-mode", next);`,
    ]
      .map((line) => indent + line)
      .join("\n"),
  );
}

export const modeToggle = {
  next: toggle(next.modeToggle),
  react: toggle(react.modeToggle),
  vue: toggle(vue.modeToggle),
  angular: toggle(angular.modeToggle),
};
