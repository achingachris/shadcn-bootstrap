// Writes the chart galleries' markup: registry/chart/area.example.html, the ten area charts
// on /charts/area/. A CSS chart repeats every value in its segments and tooltips, so the
// markup is generated from the small data sets below. The output is committed; run
// `npm run build:charts` after changing the data or the options here.
import { join } from "node:path";
import { root, write } from "./lib.mjs";

const six = [
  ["January", 186, 80, 45],
  ["February", 305, 200, 100],
  ["March", 237, 120, 150],
  ["April", 73, 190, 50],
  ["May", 209, 130, 100],
  ["June", 214, 140, 160],
].map(([label, desktop, mobile, other]) => ({ label, tick: label.slice(0, 3), desktop, mobile, other }));

const june = [
  [178, 200], [470, 410], [103, 160], [439, 380], [88, 140], [294, 250], [323, 370], [385, 320], [438, 480], [155, 200],
  [92, 150], [492, 420], [81, 130], [426, 380], [307, 350], [371, 310], [475, 520], [107, 170], [341, 290], [408, 450],
  [169, 210], [317, 270], [480, 530], [132, 180], [141, 190], [434, 380], [448, 490], [149, 200], [103, 160], [446, 400],
].map(([desktop, mobile], i) => ({ label: `June ${i + 1}, 2024`, tick: (i + 1) % 5 === 0 ? `Jun ${i + 1}` : null, desktop, mobile }));

const SERIES = {
  desktop: { name: "Desktop", color: "var(--chart-1)" },
  mobile: { name: "Mobile", color: "var(--chart-2)" },
  other: { name: "Other", color: "var(--chart-3)" },
};

const ICONS = {
  up: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',
  down: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/></svg>',
};

const round = (n) => Math.round(n * 10) / 10;
/** Indents every line of a block by n spaces. */
const pad = (s, n) => s.split("\n").map((l) => (l ? " ".repeat(n) + l : l)).join("\n");

/**
 * A .chart: grid, one .chart-series per key, one .chart-point (tick + tooltip) per row of data.
 * keys: series from the bottom of the stack up. stacked: each series sits on the one before.
 * expand: the stack as shares of 100. ranges: { index: n } marks the point (and segment) where
 * the .chart-range select's nth option starts.
 */
function chart(o) {
  const { data, keys, curve = "smooth", stacked = false, expand = false, max, indicator = "dot", hideLabel = false } = o;
  // Top of each series at each point (cumulative when stacked).
  const tops = data.map((d) => {
    const total = keys.reduce((s, k) => s + d[k], 0);
    let sum = 0;
    return keys.map((k) => {
      sum = stacked ? sum + d[k] : d[k];
      return expand ? round((sum / total) * 100) : sum;
    });
  });
  const smooth = curve === "smooth";
  const seg = (s, i) => {
    const v = (j, offset = 0) => tops[j]?.[s - offset];
    const vars = [`--chart-from: ${v(i)}`, `--chart-to: ${v(i + 1)}`];
    if (smooth && i > 0) vars.splice(0, 0, `--chart-prev: ${v(i - 1)}`);
    if (smooth && i + 2 < data.length) vars.push(`--chart-next: ${v(i + 2)}`);
    if (stacked && s > 0) {
      if (smooth && i > 0) vars.push(`--chart-base-prev: ${v(i - 1, 1)}`);
      vars.push(`--chart-base-from: ${v(i, 1)}`, `--chart-base-to: ${v(i + 1, 1)}`);
      if (smooth && i + 2 < data.length) vars.push(`--chart-base-next: ${v(i + 2, 1)}`);
    }
    const range = o.ranges?.[i] ? ` data-chart-range="${o.ranges[i]}"` : "";
    return `<span class="chart-segment"${range} style="${vars.join("; ")}"></span>`;
  };
  const series = keys
    .map((k, s) => `<div class="chart-series" style="--chart-color: ${SERIES[k].color}">\n${data.slice(1).map((_, i) => "  " + seg(s, i)).join("\n")}\n</div>`)
    .join("\n");
  const item = (d, k) =>
    `<div class="chart-tooltip-item">
  <span class="chart-tooltip-indicator chart-tooltip-indicator-${indicator}" style="--chart-indicator: ${SERIES[k].color}"></span>
  <span class="chart-tooltip-name">${SERIES[k].name}</span>
  <span class="chart-tooltip-value">${d[k]}</span>
</div>`;
  const point = (d, i) => {
    const range = o.ranges?.[i] ? ` data-chart-range="${o.ranges[i]}"` : "";
    const focus = o.focusable === false ? "" : ' tabindex="0"';
    const tick = d.tick ? `  <span class="chart-tick"${hideLabel ? "" : ' aria-hidden="true"'}>${d.tick}</span>\n` : "";
    const label = hideLabel ? "" : `      <div class="chart-tooltip-label">${d.label}</div>\n`;
    return `<div class="chart-point" role="listitem"${focus}${range}>
${tick}  <div class="chart-tooltip">
    <div class="chart-tooltip-content">
${label}${pad(keys.map((k) => item(d, k)).join("\n"), 6)}
    </div>
  </div>
</div>`;
  };
  const areaClasses = ["chart-area", curve !== "linear" && `chart-area-${curve}`, o.gradient && "chart-area-gradient"].filter(Boolean).join(" ");
  const areaStyle = [`--chart-max: ${max}`, o.gridLines && `--bs-chart-grid-lines: ${o.gridLines}`].filter(Boolean).join("; ");
  const yAxis = o.yTicks ? `\n<div class="chart-axis-y" aria-hidden="true">\n${o.yTicks.map((t) => `  <span>${t}</span>`).join("\n")}\n</div>` : "";
  const legend = o.legend
    ? `\n  <div class="chart-legend">
    <div class="chart-legend-content">
${[...keys].reverse().map((k) => `      <div class="chart-legend-item">
        ${o.legend === "icons" ? ICONS[k === "desktop" ? "down" : "up"] : `<span class="chart-legend-swatch" style="background-color: ${SERIES[k].color}"></span>`}
        ${SERIES[k].name}
      </div>`).join("\n")}
    </div>
  </div>`
    : "";
  return `<div class="chart"${o.chartStyle ? ` style="${o.chartStyle}"` : ""}>
  <div class="chart-plot" role="group" aria-label="${o.label}">
    <div class="${areaClasses}" style="${areaStyle}">
      <div class="chart-grid"></div>${pad(yAxis, 6)}
${pad(series, 6)}
      <div class="chart-points" role="list">
${pad(data.map(point).join("\n"), 8)}
      </div>
    </div>
  </div>${legend}
</div>`;
}

function card({ title, description, body, footer = true, action = "" }) {
  const foot = footer
    ? `
  <div class="card-footer">
    <div class="d-grid gap-2 small">
      <div class="d-flex align-items-center gap-2 lh-1 fw-medium">
        Trending up by 5.2% this month
        ${ICONS.up}
      </div>
      <div class="lh-1 fg-3">${footer === true ? "January - June 2024" : footer}</div>
    </div>
  </div>`
    : "";
  return `<div class="card">
  <div class="card-header${action ? " border-bottom" : ""}">
    <h3 class="card-title">${title}</h3>
    <p class="card-description">${description}</p>${action ? "\n" + pad(action, 4) : ""}
  </div>
  <div class="card-body">
${pad(body, 4)}
  </div>${foot}
</div>`;
}

// One <!-- example: Title --> section per chart. The first is shown full width.
const six6 = "Showing total visitors for the last 6 months";
const visitors = (who) => `${who} visitors, January to June 2024`;

const examples = [
  ["Interactive", card({
    title: "Area Chart - Interactive",
    description: "Showing total visitors for the last 30 days",
    footer: false,
    action: `<div class="card-action">
  <select class="form-control form-control-sm chart-range" aria-label="Time range">
    <option value="30d">Last 30 days</option>
    <option value="14d">Last 14 days</option>
    <option value="7d">Last 7 days</option>
  </select>
</div>`,
    body: chart({
      data: june, keys: ["mobile", "desktop"], stacked: true, gradient: true, max: 1200, legend: true, focusable: false,
      // Option 2 (14 days) starts at June 17, option 3 (7 days) at June 24.
      ranges: { 16: 2, 23: 3 },
      chartStyle: "--bs-chart-aspect-ratio: auto; --bs-chart-min-height: 15.625rem",
      label: "Desktop and mobile visitors per day, June 2024",
    }),
  })],
  ["Default", card({ title: "Area Chart", description: six6, body: chart({ data: six, keys: ["desktop"], max: 340, indicator: "line", label: visitors("Desktop") }) })],
  ["Linear", card({ title: "Area Chart - Linear", description: six6, body: chart({ data: six, keys: ["desktop"], curve: "linear", max: 340, hideLabel: true, label: visitors("Desktop") }) })],
  ["Step", card({ title: "Area Chart - Step", description: six6, body: chart({ data: six, keys: ["desktop"], curve: "step", max: 340, hideLabel: true, label: visitors("Desktop") }) })],
  ["Legend", card({ title: "Area Chart - Legend", description: six6, body: chart({ data: six, keys: ["mobile", "desktop"], stacked: true, max: 600, indicator: "line", legend: true, label: visitors("Desktop and mobile") }) })],
  ["Stacked", card({ title: "Area Chart - Stacked", description: six6, body: chart({ data: six, keys: ["mobile", "desktop"], stacked: true, max: 600, label: visitors("Desktop and mobile") }) })],
  ["Stacked expanded", card({ title: "Area Chart - Stacked Expanded", description: six6, body: chart({ data: six, keys: ["other", "mobile", "desktop"], stacked: true, expand: true, max: 100, indicator: "line", label: "Desktop, mobile and other visitors as shares of the total, January to June 2024" }) })],
  ["Icons", card({ title: "Area Chart - Icons", description: six6, body: chart({ data: six, keys: ["mobile", "desktop"], stacked: true, max: 600, indicator: "line", legend: "icons", label: visitors("Desktop and mobile") }) })],
  ["Gradient", card({ title: "Area Chart - Gradient", description: six6, body: chart({ data: six, keys: ["mobile", "desktop"], stacked: true, gradient: true, max: 600, label: visitors("Desktop and mobile") }) })],
  ["Axes", card({ title: "Area Chart - Axes", description: six6, body: chart({ data: six, keys: ["mobile", "desktop"], stacked: true, max: 600, gridLines: 2, yTicks: [0, 300, 600], label: visitors("Desktop and mobile") }) })],
];

const header = "<!-- Generated by scripts/build-chart-examples.mjs (npm run build:charts). Edit the data and options there, not this file. -->\n\n";
const file = join(root, "registry/chart/area.example.html");
await write(file, header + examples.map(([title, html]) => `<!-- example: ${title} -->\n${html}\n`).join("\n"));
console.log(`✓ registry/chart/area.example.html: ${examples.length} charts`);
