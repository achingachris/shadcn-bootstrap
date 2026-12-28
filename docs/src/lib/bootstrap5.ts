// What the docs say about Bootstrap 5.3, read from registry/_v5: the components that have a
// version for it, the alternatives for those that don't, and the markup of the live preview.
import hints from "../../../registry/_v5/unsupported.json";
import { bootstrap, bootstrap5, shadcnBootstrapCdn, V5_PACKAGE } from "./build-info";
import { catalog, components, getExamples, getManifest, PAGE_SECTION_IDS, splitExamples, type CatalogEntry, type ExampleSection, type Manifest } from "./catalog";
import { lightDarkNote, nextBrowserslist } from "./framework-snippets";

const modules = import.meta.glob<Manifest>("../../../registry/_v5/*/*.json", { eager: true, import: "default" });
const manifests = new Map(Object.values(modules).map((m) => [m.name, m]));

export const supportsV5 = (name: string) => manifests.has(name);
export const getManifestV5 = (name: string): Manifest | undefined => manifests.get(name);

const exampleModules = import.meta.glob<string>("../../../registry/_v5/*/*.example.html", { eager: true, query: "?raw", import: "default" });
const examples = new Map(Object.entries(exampleModules).map(([path, raw]) => [path.split("/").at(-2)!, raw]));

/** A component's Bootstrap 5.3 examples: its own file, or the Bootstrap 6 one when the manifest shares it. */
export const getExamplesV5 = (name: string): ExampleSection[] =>
  examples.has(name) ? splitExamples(examples.get(name), PAGE_SECTION_IDS) : getExamples(name);

/** What to use on Bootstrap 5.3 in place of a component that needs Bootstrap 6, as the CLI says it. */
export const v5Alternative = (name: string): string =>
  (hints as Record<string, string>)[name] ?? "It has no Bootstrap 5 version yet.";

export const v5Components: CatalogEntry[] = components.filter((c) => supportsV5(c.name));
export const v6OnlyComponents: CatalogEntry[] = components.filter((c) => !supportsV5(c.name));

/** The class a component's Bootstrap 5.3 markup starts from. */
export const v5Base = (name: string) => manifests.get(name)!.bootstrap.classes[0];

/** Variants whose classes differ between the two versions, by component. */
export const variantChanges = v5Components.flatMap((component) => {
  const v6 = new Map(getManifest(component.name)?.variants?.map((v) => [v.name, v.classes]));
  return (manifests.get(component.name)!.variants ?? [])
    .filter((v) => v6.has(v.name) && v6.get(v.name) !== v.classes)
    .map((v) => ({ component, name: v.name, v5: v.classes, v6: v6.get(v.name)! }));
});

/** What `add <names>` prints in a Bootstrap 5 project for names that need Bootstrap 6. */
export function refusedOutput(names: string[]): string {
  const lines = names.map((n) =>
    catalog.components.some((c) => c.name === n) ? `  ${n}: ${v5Alternative(n)}` : `  ${n}: blocks are built with Bootstrap 6 markup.`,
  );
  return ["✖ Bootstrap 6 only, and this project uses Bootstrap 5:", ...lines, "  Nothing was changed."].join("\n");
}

/** What plain `init` prints in a project whose package.json has Bootstrap 5. */
export const stopOutput = `✔ Detected: Next.js
✖ package.json has bootstrap ^${bootstrap5.version}. Say which version to set up:
  npx shadcn-bootstrap init --bootstrap 5   components for Bootstrap 5.3
  npx shadcn-bootstrap init --bootstrap 6   moves the project to Bootstrap 6
  Nothing was changed.`;

/** What `init --bootstrap 5 --overwrite` prints in a Bootstrap 6 page with button, card, select and login-01. */
export const switchTo5Output = `✔ Framework: Plain HTML
✔ Bootstrap: ${bootstrap5.version}
✔ Updated css/tokens.css
✔ Updated css/bridge.css
✔ Updated components.json
! index.html links Bootstrap ${bootstrap.version}'s CSS: moved to ${bootstrap5.version}.
! index.html links Bootstrap ${bootstrap.version}'s JavaScript: moved to ${bootstrap5.version}.
✔ Updated index.html

! select is Bootstrap 6 only. ${v5Alternative("select")}
    Its files are still there: css/components/select.css
    If you delete them, take @import "./select.css"; out of css/components/index.css too.
! login-01 is Bootstrap 6 only.
    Its files are still there: login.html
Next: copy your components for Bootstrap 5: npx shadcn-bootstrap add button card label input --overwrite`;

/** What `init --bootstrap 6 --overwrite` prints in a Bootstrap 5 Next.js project with button and card. */
export const switchTo6Output = `✔ Framework: Next.js
✔ Bootstrap: ${bootstrap.version}
✔ Updated styles/tokens.css
✔ Updated styles/bridge.css
✔ Updated components.json
! package.json has bootstrap ${bootstrap5.version}, and shadcn-bootstrap needs bootstrap ${bootstrap.version}.
$ npm install --save-exact bootstrap@${bootstrap.version}
✔ Installed bootstrap@${bootstrap.version}
✔ Updated components/bootstrap-client.tsx
${lightDarkNote("Next.js", "package.json", nextBrowserslist).join("\n")}

Next: copy your components for Bootstrap 6: npx shadcn-bootstrap add button card --overwrite`;

export const addAgainOutput = `✔ Resolved button, card
✔ Updated styles/components/button.css
✔ Updated components/ui/button.tsx
✔ Updated styles/components/card.css
✔ Updated components/ui/card.tsx`;

/** The markup of the introduction's live preview. */
export const demoBody = `<div class="card">
  <div class="card-header">
    <h2 class="card-title">Create project</h2>
    <p class="card-description">Deploy your new project in one click.</p>
  </div>
  <div class="card-body vstack gap-3">
    <div>
      <label class="form-label" for="name">Name</label>
      <input class="form-control" id="name" placeholder="Name of your project">
    </div>
    <div class="form-check form-switch">
      <input class="form-check-input" type="checkbox" role="switch" id="public" checked>
      <label class="form-check-label" for="public">Public</label>
    </div>
  </div>
  <div class="card-footer d-flex flex-wrap gap-2">
    <button type="button" class="btn btn-primary">Deploy</button>
    <div class="dropup">
      <button type="button" class="btn btn-outline-secondary dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">Options</button>
      <ul class="dropdown-menu">
        <li><button type="button" class="dropdown-item">Duplicate</button></li>
        <li><button type="button" class="dropdown-item">Archive</button></li>
      </ul>
    </div>
    <button type="button" class="btn btn-text" data-bs-toggle="tooltip" data-bs-title="Free for public projects">Pricing</button>
  </div>
</div>`;

/** Bootstrap 5 leaves starting tooltips to the page. */
const tooltipScript = `document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((el) => new bootstrap.Tooltip(el));`;

const indent = (code: string, by: number) => code.replace(/^(?=.)/gm, " ".repeat(by));

/** The same markup as a page that links everything from the CDN. */
export const cdnPage = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="${bootstrap5.css.href}"
        integrity="${bootstrap5.css.integrity}" crossorigin="anonymous">
  <link rel="stylesheet" href="${shadcnBootstrapCdn("dist/css/v5/shadcn-bootstrap.min.css", V5_PACKAGE)}">
</head>
<body class="p-4">
${indent(demoBody, 2)}
  <script src="${bootstrap5.js.src}"
          integrity="${bootstrap5.js.integrity}" crossorigin="anonymous"></script>
  <script>
    ${tooltipScript}
  </script>
</body>
</html>`;
