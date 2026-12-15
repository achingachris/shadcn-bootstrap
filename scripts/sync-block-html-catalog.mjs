#!/usr/bin/env node
// Sets frameworks.html to "built" for every block that has html/<name>.html and a
// matching html file entry in its manifest. Run after adding HTML block versions.
// Edits catalog.json as text, inside each block's entry, so its formatting stays as written.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const catalogPath = join(root, "registry/catalog.json");
let catalogText = readFileSync(catalogPath, "utf8");
const catalog = JSON.parse(catalogText);

let updated = 0;
let missingManifest = 0;
const stillPlanned = [];

for (const block of catalog.blocks ?? []) {
  const htmlPath = join(root, "registry/blocks", block.name, "html", `${block.name}.html`);
  const jsonPath = join(root, "registry/blocks", block.name, `${block.name}.json`);
  if (!existsSync(htmlPath)) {
    if (block.frameworks?.react === "built" && block.frameworks?.html !== "built") {
      stillPlanned.push(block.name);
    }
    continue;
  }
  if (!existsSync(jsonPath)) {
    missingManifest++;
    continue;
  }
  const manifest = JSON.parse(readFileSync(jsonPath, "utf8"));
  const hasHtmlFile = (manifest.files ?? []).some((f) => f.framework === "html");
  if (!hasHtmlFile) {
    stillPlanned.push(`${block.name} (html file but no manifest entry)`);
    continue;
  }
  if (block.frameworks.html !== "built") {
    const at = catalogText.indexOf(`"name": "${block.name}"`);
    const next = catalogText.indexOf(`"name": "`, at + 1);
    const end = next < 0 ? catalogText.length : next;
    const entry = catalogText.slice(at, end).replace(/"html":\s*"planned"/, '"html": "built"');
    catalogText = catalogText.slice(0, at) + entry + catalogText.slice(end);
    updated++;
  }
}

writeFileSync(catalogPath, catalogText);
console.log(`Updated frameworks.html → built: ${updated}`);
console.log(`Still without HTML: ${stillPlanned.length}`);
if (stillPlanned.length && stillPlanned.length <= 40) console.log(stillPlanned.join("\n"));
else if (stillPlanned.length) console.log(stillPlanned.slice(0, 20).join("\n") + `\n… +${stillPlanned.length - 20} more`);
if (missingManifest) console.log(`Missing manifests: ${missingManifest}`);
