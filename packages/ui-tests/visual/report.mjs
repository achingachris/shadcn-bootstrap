// The visual run's results as a page to look through (index.html, images next to it) and a table for
// a CI job summary or a pull request comment (summary.md).
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const escapeHtml = (text) => String(text).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const ORDER = ["changed", "new", "removed"];

export function writeReport(dir, shots, { base }) {
  const of = (status) => shots.filter((s) => s.status === status);
  const listed = ORDER.flatMap((status) => of(status).sort((a, b) => b.share - a.share || a.page.localeCompare(b.page)));
  const counts = `${of("changed").length} changed, ${of("new").length} new, ${of("removed").length} removed, ${of("same").length} the same`;
  const percent = (shot) => (shot.status === "changed" ? `${(100 * shot.share).toFixed(2)}%` : "");

  const rows = listed.map((s) => `| ${s.page} | ${s.mode.replaceAll("|", "\\|")} | ${s.status} | ${percent(s)} |`);
  const table = rows.length ? `\n| Page | Mode | Result | Pixels |\n| --- | --- | --- | --- |\n${rows.slice(0, 200).join("\n")}\n${rows.length > 200 ? `\nand ${rows.length - 200} more in the report.\n` : ""}` : "";
  writeFileSync(join(dir, "summary.md"), `## Visual changes since ${base}\n\n${shots.length} screenshots: ${counts}.\n${table}`);

  const figure = (shot, kind) => (shot.images[kind] ? `<figure><figcaption>${kind}</figcaption><a href="${shot.images[kind]}"><img loading="lazy" src="${shot.images[kind]}" alt="${kind}"></a></figure>` : "");
  const section = (s) =>
    `<section><h2>${escapeHtml(s.page)} <small>${escapeHtml(s.mode)}: ${s.status} ${percent(s)}</small></h2><div>${["expected", "actual", "diff"].map((kind) => figure(s, kind)).join("")}</div></section>`;
  writeFileSync(
    join(dir, "index.html"),
    `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Visual changes</title>
<style>body{font:14px system-ui;margin:2rem;color-scheme:light dark}h2{font-size:1rem}small{font-weight:400}section>div{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;align-items:start}figure{margin:0}img{max-width:100%;border:1px solid gray}</style>
<h1>Visual changes since ${escapeHtml(base)}</h1><p>${shots.length} screenshots: ${counts}. Expected is ${escapeHtml(base)}, actual is this build.</p>${listed.map(section).join("\n") || "<p>Nothing changed.</p>"}</html>`,
  );
}
