// Writes the chart galleries' markup: registry/chart/<type>.example.html for area, bar, line,
// pie, radar, radial and tooltip, the charts on /charts/<type>/, and the small charts at the
// top of registry/chart/chart.example.html. A CSS chart repeats every value in its segments,
// bars, sectors and tooltips, so the markup is generated from the small data sets below
// (shadcn's own). The output is committed; run `npm run build:charts` after changing the data
// or the options here.
//
// Each gallery chart is also a block, registry/blocks/chart-<type>-<variant>/: a React component
// (components/chart-area-default.tsx, as shadcn/ui's chart blocks install) converted from the
// same markup by the docs' own converter, and a plain HTML page. Their entries in
// registry/catalog.json `blocks` are kept in step here too.
import { readdir, readFile, rm } from "node:fs/promises";
import { join } from "node:path";
import { toFrameworks } from "../docs/src/lib/frameworks.ts";
import { pkg, root, write } from "./lib.mjs";

// ------------------------------------------------------------------------------------------
// Data
// ------------------------------------------------------------------------------------------

const months = ["January", "February", "March", "April", "May", "June"];
const sixRows = (desktop, mobile = [], other = []) =>
  months.map((label, i) => ({ label, tick: label.slice(0, 3), desktop: desktop[i], mobile: mobile[i], other: other[i] }));

const six = sixRows([186, 305, 237, 73, 209, 214], [80, 200, 120, 190, 130, 140], [45, 100, 150, 50, 100, 160]);

// April 1 to June 30, 2024: [desktop, mobile].
const DAYS = [
  [222, 150], [97, 180], [167, 120], [242, 260], [373, 290], [301, 340], [245, 180], [409, 320], [59, 110], [261, 190],
  [327, 350], [292, 210], [342, 380], [137, 220], [120, 170], [138, 190], [446, 360], [364, 410], [243, 180], [89, 150],
  [137, 200], [224, 170], [138, 230], [387, 290], [215, 250], [75, 130], [383, 420], [122, 180], [315, 240], [454, 380],
  [165, 220], [293, 310], [247, 190], [385, 420], [481, 390], [498, 520], [388, 300], [149, 210], [227, 180], [293, 330],
  [335, 270], [197, 240], [197, 160], [448, 490], [473, 380], [338, 400], [499, 420], [315, 350], [235, 180], [177, 230],
  [82, 140], [81, 120], [252, 290], [294, 220], [201, 250], [213, 170], [420, 460], [233, 190], [78, 130], [340, 280],
  [178, 230], [178, 200], [470, 410], [103, 160], [439, 380], [88, 140], [294, 250], [323, 370], [385, 320], [438, 480],
  [155, 200], [92, 150], [492, 420], [81, 130], [426, 380], [307, 350], [371, 310], [475, 520], [107, 170], [341, 290],
  [408, 450], [169, 210], [317, 270], [480, 530], [132, 180], [141, 190], [434, 380], [448, 490], [149, 200], [103, 160],
  [446, 400],
];
const day = (i) => new Date(Date.UTC(2024, 3, 1 + i));
const short = (d) => d.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
const long = (d) => d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
// Range options: 1 everything, 2 the last 30 days (from May 31), 3 the last 7 (from June 23).
const RANGE = { 60: 2, 83: 3 };
const days = DAYS.map(([desktop, mobile], i) => ({
  label: long(day(i)),
  tick: short(day(i)),
  // Which range options show this day's tick: every 8th day of three months, every 4th of
  // the last 30, every day of the last week.
  ticks: [i % 8 === 0 && 1, i >= 60 && (i - 60) % 4 === 0 && 2, i >= 83 && 3].filter(Boolean),
  desktop,
  mobile,
}));
const sum = (rows, key) => rows.reduce((s, r) => s + r[key], 0);

const BROWSERS = [
  ["chrome", "Chrome", 1],
  ["safari", "Safari", 2],
  ["firefox", "Firefox", 3],
  ["edge", "Edge", 4],
  ["other", "Other", 5],
];
const browsers = (values) => BROWSERS.map(([key, name, c], i) => ({ key, label: name, tick: name, visitors: values[i], color: `var(--chart-${c})` }));

const fiveMonths = ["January", "February", "March", "April", "May"].map((label, i) => ({
  key: label.toLowerCase(),
  label,
  desktop: [186, 305, 237, 173, 209][i],
  mobile: [80, 200, 120, 190, 130][i],
  color: `var(--chart-${i + 1})`,
}));

const activities = [
  ["2024-07-15", 450, 300], ["2024-07-16", 380, 420], ["2024-07-17", 520, 120],
  ["2024-07-18", 140, 550], ["2024-07-19", 600, 350], ["2024-07-20", 480, 400],
].map(([date, running, swimming]) => {
  const d = new Date(`${date}T00:00:00Z`);
  return {
    date,
    tick: d.toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" }),
    long: d.toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }),
    running,
    swimming,
  };
});

const SERIES = {
  desktop: { name: "Desktop", color: "var(--chart-1)" },
  mobile: { name: "Mobile", color: "var(--chart-2)" },
  other: { name: "Other", color: "var(--chart-3)" },
  running: { name: "Running", color: "var(--chart-1)" },
  swimming: { name: "Swimming", color: "var(--chart-2)" },
};

// Lucide icons (ISC), as shadcn's examples use them.
const svg = (body, size = 16) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
const ICONS = {
  up: svg('<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>'),
  down: svg('<polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/>'),
  arrowDown: svg('<path d="M19 3H5"/><path d="M12 21V7"/><path d="m6 15 6 6 6-6"/>'),
  arrowUp: svg('<path d="m18 9-6-6-6 6"/><path d="M12 3v14"/><path d="M5 21h14"/>'),
  footprints: svg('<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/><path d="M16 17h4"/><path d="M4 13h4"/>'),
  waves: svg('<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>'),
  commit: svg('<path d="M12 3v6"/><circle cx="12" cy="12" r="3"/><path d="M12 15v6"/>', 24),
};

// ------------------------------------------------------------------------------------------
// Helpers
// ------------------------------------------------------------------------------------------

const round = (n) => Math.round(n * 1000) / 1000;
const fmt = (n) => n.toLocaleString("en-US");
/** Indents every line of a block by n spaces. */
const pad = (s, n) => s.split("\n").map((l) => (l ? " ".repeat(n) + l : l)).join("\n");
const attrs = (o) => Object.entries(o).filter(([, v]) => v != null && v !== false).map(([k, v]) => (v === true ? ` ${k}` : ` ${k}="${v}"`)).join("");
const style = (...decls) => decls.filter(Boolean).join("; ") || null;

/**
 * Tooltip content, as shadcn's ChartTooltipContent renders it.
 * rows: { name, value, color, show, icon, unit }. indicator: dot, line, dashed or none.
 * With one row and a line or dashed indicator, the label sits in the row (nested).
 */
function tooltip({ label, rows, indicator = "dot", hideLabel = false, width, total, unit }) {
  const nest = !hideLabel && label && rows.length === 1 && indicator !== "dot" && indicator !== "none";
  const value = (v) => `<span class="chart-tooltip-value">${typeof v === "number" ? fmt(v) : v}${unit ? `<span class="chart-tooltip-unit">${unit}</span>` : ""}</span>`;
  const item = (r) => {
    const mark = r.icon
      ? r.icon
      : indicator === "none"
        ? ""
        : `<span class="chart-tooltip-indicator chart-tooltip-indicator-${indicator}" style="--chart-indicator: ${r.color}"></span>`;
    const name = nest ? `<span class="chart-tooltip-name"><span class="chart-tooltip-label">${label}</span><span>${r.name}</span></span>` : `<span class="chart-tooltip-name">${r.name}</span>`;
    return `<div class="chart-tooltip-item"${attrs({ "data-chart-show": r.show })}>\n${pad([mark, name, value(r.value)].filter(Boolean).join("\n"), 2)}\n</div>`;
  };
  const lines = [
    !hideLabel && label && !nest && `<div class="chart-tooltip-label">${label}</div>`,
    ...rows.map(item),
    total && `<div class="chart-tooltip-total">\n  <span>${total.name}</span>\n  ${value(total.value)}\n</div>`,
  ].filter(Boolean);
  return `<div class="chart-tooltip">
  <div class="chart-tooltip-content"${attrs({ style: width && `width: ${width}` })}>
${pad(lines.join("\n"), 4)}
  </div>
</div>`;
}

function legend(items, { icons, basis } = {}) {
  return `<div class="chart-legend">
  <div class="chart-legend-content"${attrs({ style: basis && `--sb-chart-legend-item-basis: ${basis}` })}>
${items.map((it) => `    <div class="chart-legend-item">
      ${icons ? it.icon : `<span class="chart-legend-swatch" style="background-color: ${it.color}"></span>`}
      ${it.name}
    </div>`).join("\n")}
  </div>
</div>`;
}

const trend = `<div class="d-flex align-items-center gap-2 lh-1 fw-medium">
  Trending up by 5.2% this month
  ${ICONS.up}
</div>`;

/**
 * A card around a chart. footer: a line under the trend (or false for none).
 * center: header and footer centered (pie, radar and radial charts).
 * header: replaces the whole header (interactive charts).
 */
function card({ title, description, body, footer, center = false, action = "", header }) {
  const foot = footer
    ? `
  <div class="card-footer">
    <div class="d-flex flex-column ${center ? "align-items-center" : "align-items-start"} gap-2 small w-100">
${pad(trend, 6)}
      <div class="lh-1 fg-3">${footer}</div>
    </div>
  </div>`
    : "";
  const head =
    header ??
    `<div class="card-header${center ? " text-center" : ""}${action ? " border-bottom" : ""}">
  <h3 class="card-title">${title}</h3>
  <p class="card-description">${description}</p>${action ? "\n" + pad(action, 2) : ""}
</div>`;
  return `<div class="card">
${pad(head, 2)}
  <div class="card-body">
${pad(body, 4)}
  </div>${foot}
</div>`;
}

/** A card header with .chart-tabs, one per series (Desktop / Mobile), with their totals. */
function tabsHeader(title, description, name, tabs) {
  return `<div class="card-header">
  <div>
    <h3 class="card-title">${title}</h3>
    <p class="card-description">${description}</p>
  </div>
  <div class="chart-tabs" role="radiogroup" aria-label="Series">
${tabs.map((t, i) => `    <label class="chart-tab">
      <input type="radio" name="${name}" value="${t.value}"${i === 0 ? " checked" : ""}>
      <span class="chart-tab-label">${t.label}</span>
      <span class="chart-tab-value">${fmt(t.total)}</span>
    </label>`).join("\n")}
  </div>
</div>`;
}

const chartWrap = (plot, { chartStyle, after = "", label, bare } = {}) =>
  `<div class="chart"${attrs({ style: chartStyle })}>
  <div class="chart-plot" role="${bare ? "img" : "group"}" aria-label="${label}">
${pad(plot, 4)}
  </div>${after ? "\n" + pad(after, 2) : ""}
</div>`;

/**
 * An x-axis tick. The tooltip names the point too, so the tick is hidden from assistive tech
 * unless the tooltip has no label. rangeTicks: data-chart-ticks lists the range options that
 * show it. tickIf(d, i): only some points get one.
 */
function tickFor(o, d, i) {
  if (!d.tick || o.hideTicks) return "";
  if (o.rangeTicks && !d.ticks.length) return "";
  if (o.tickIf && !o.tickIf(d, i)) return "";
  return `<span class="chart-tick"${attrs({ "data-chart-ticks": o.rangeTicks && d.ticks.join(" "), "aria-hidden": o.hideLabel ? null : "true" })}>${d.tick}</span>`;
}

// ------------------------------------------------------------------------------------------
// Area and line charts
// ------------------------------------------------------------------------------------------

/**
 * keys: series from the bottom of the stack up. stacked: each series sits on the one before.
 * expand: the stack as shares of 100. ranges: { index: n } marks the point (and segment)
 * where the .chart-range select's nth option starts. show: { key: n } for .chart-tabs.
 */
function xy(o) {
  const { type = "area", data, keys, curve = "smooth", stacked = false, expand = false, max, indicator = "dot", hideLabel = false } = o;
  const tops = data.map((d) => {
    const total = keys.reduce((s, k) => s + d[k], 0);
    let acc = 0;
    return keys.map((k) => {
      acc = stacked ? acc + d[k] : d[k];
      return expand ? round((acc / total) * 100) : acc;
    });
  });
  const smooth = curve === "smooth";
  const seg = (s, i) => {
    const v = (j, offset = 0) => tops[j]?.[s - offset];
    const vars = [`--chart-from: ${v(i)}`, `--chart-to: ${v(i + 1)}`];
    if (smooth && i > 0) vars.unshift(`--chart-prev: ${v(i - 1)}`);
    if (smooth && i + 2 < data.length) vars.push(`--chart-next: ${v(i + 2)}`);
    if (stacked && s > 0) {
      if (smooth && i > 0) vars.push(`--chart-base-prev: ${v(i - 1, 1)}`);
      vars.push(`--chart-base-from: ${v(i, 1)}`, `--chart-base-to: ${v(i + 1, 1)}`);
      if (smooth && i + 2 < data.length) vars.push(`--chart-base-next: ${v(i + 2, 1)}`);
    }
    return `<span class="chart-segment"${attrs({ "data-chart-range": o.ranges?.[i] })} style="${vars.join("; ")}"></span>`;
  };
  const color = (k) => o.lineColor ?? SERIES[k].color;
  const series = keys
    .map((k, s) => `<div class="chart-series"${attrs({ "data-chart-show": o.show?.[k] })} style="--chart-color: ${color(k)}">\n${data.slice(1).map((_, i) => "  " + seg(s, i)).join("\n")}\n</div>`)
    .join("\n");
  const point = (d, i) => {
    const tick = tickFor(o, d, i);
    const dots = keys
      .filter((k) => !(o.bare && !o.dots) && (!o.dotsFor || o.dotsFor.includes(k)))
      .map((k, s) => {
        const dotColor = o.dotColors ? d.color : color(k);
        const inner = o.dotIcon ? `\n  ${o.dotIcon}\n` : o.labels?.[k] ? `<span class="chart-label">${o.labels[k](d)}</span>` : "";
        return `<span class="chart-dot"${attrs({ "data-chart-show": o.show?.[k] })} style="--chart-value: ${tops[i][keys.indexOf(k)]}; --chart-color: ${dotColor}">${inner}</span>`;
      });
    const rows = keys.map((k) => ({
      name: o.rowName ?? SERIES[k].name,
      value: d[k],
      color: o.indicatorColor?.(d) ?? SERIES[k].color,
      show: o.show?.[k],
    }));
    const tip = o.bare ? "" : tooltip({ label: o.tooltipLabel ? o.tooltipLabel(d) : d.label, rows: o.tooltipKeys ? rows.filter((_, j) => o.tooltipKeys.includes(keys[j])) : rows, indicator, hideLabel, width: o.tooltipWidth });
    return `<div class="chart-point" role="listitem"${o.focusable === false || o.bare ? "" : ' tabindex="0"'}${attrs({ "data-chart-range": o.ranges?.[i] })}>
${pad([...dots, tick].filter(Boolean).join("\n"), 2)}${tip ? "\n" + pad(tip, 2) : ""}
</div>`;
  };
  const cls = [
    type === "line" ? "chart-line" : "chart-area",
    curve !== "linear" && `chart-${curve}`,
    o.gradient && "chart-gradient",
    o.dots && "chart-dots",
    o.cursor && "chart-cursor",
  ].filter(Boolean).join(" ");
  const yAxis = o.yTicks ? `\n<div class="chart-axis-y" aria-hidden="true">\n${o.yTicks.map((t) => `  <span>${t}</span>`).join("\n")}\n</div>` : "";
  const plot = `<div class="${cls}" style="${style(`--chart-max: ${max}`, o.gridLines && `--sb-chart-grid-lines: ${o.gridLines}`, o.plotStyle)}">
  <div class="chart-grid"></div>${pad(yAxis, 2)}
${pad(series, 2)}
  <div class="chart-points" role="list">
${pad(data.map(point).join("\n"), 4)}
  </div>
</div>`;
  const leg = o.legend
    ? legend([...keys].reverse().map((k) => ({ name: SERIES[k].name, color: SERIES[k].color, icon: ICONS[k === "desktop" ? "down" : "up"] })), { icons: o.legend === "icons" })
    : "";
  return chartWrap(plot, { chartStyle: o.chartStyle, after: leg, label: o.label, bare: o.bare });
}

// ------------------------------------------------------------------------------------------
// Bar charts
// ------------------------------------------------------------------------------------------

/**
 * keys: one bar per key in each point (side by side, or stacked). horizontal: rows.
 * colorOf(d): a color per row (mixed and active charts). labels: { key, inside, text(d) }.
 */
function bars(o) {
  const { data, keys, max, min, indicator = "dot", hideLabel = false } = o;
  const cls = ["chart-bars", o.horizontal && "chart-bars-horizontal", o.stacked && "chart-bars-stacked", o.cursor && "chart-cursor"].filter(Boolean).join(" ");
  const point = (d, i) => {
    const barsHtml = keys.map((k) => {
      const color = o.colorOf?.(d, k) ?? SERIES[k]?.color;
      const labels = (o.labels ?? []).filter((l) => !l.key || l.key === k)
        .map((l) => `<span class="chart-label${l.inside ? " chart-label-inside" : ""}">${l.text(d, k)}</span>`);
      const cls = ["chart-bar", o.active === i && "active"].filter(Boolean).join(" ");
      return `<span class="${cls}"${attrs({ "data-chart-show": o.show?.[k] })} style="${style(`--chart-value: ${d[k]}`, color !== "var(--chart-1)" && `--chart-color: ${color}`)}">${labels.length ? "\n" + pad(labels.join("\n"), 2) + "\n" : ""}</span>`;
    });
    const tick = tickFor(o, d, i);
    const rows = keys.map((k) => ({
      name: o.rowName ?? SERIES[k].name,
      value: d[k],
      color: o.colorOf?.(d, k) ?? SERIES[k].color,
      show: o.show?.[k],
      icon: o.tooltipIcons?.[k],
    }));
    const tip = o.bare ? "" : o.tooltip ? o.tooltip(d, rows) : tooltip({ label: o.tooltipLabel ? o.tooltipLabel(d) : d.label, rows, indicator, hideLabel, width: o.tooltipWidth });
    const pcls = ["chart-point", o.activeTooltip === i && "active"].filter(Boolean).join(" ");
    return `<div class="${pcls}" role="listitem"${o.focusable === false || o.bare ? "" : ' tabindex="0"'}>
${pad([...barsHtml, tick].filter(Boolean).join("\n"), 2)}${tip ? "\n" + pad(tip, 2) : ""}
</div>`;
  };
  const grid = o.grid === false ? "" : `  <div class="chart-grid"></div>\n`;
  const plot = `<div class="${cls}" style="${style(min != null && `--chart-min: ${min}`, `--chart-max: ${max}`, o.gridLines && `--sb-chart-grid-lines: ${o.gridLines}`, o.plotStyle)}">
${grid}  <div class="chart-points" role="list">
${pad(data.map(point).join("\n"), 4)}
  </div>
</div>`;
  const leg = o.legend ? legend(keys.map((k) => ({ name: SERIES[k].name, color: SERIES[k].color }))) : "";
  return chartWrap(plot, { chartStyle: o.chartStyle, after: leg, label: o.label, bare: o.bare });
}

// ------------------------------------------------------------------------------------------
// Pie and radial charts: sectors
// ------------------------------------------------------------------------------------------

/**
 * sectors: { from, to, inner, outer, color, name, value, label, active, activeOption, tip }.
 * type: pie or radial. track: draw each sector's whole range behind it.
 */
function polar(o) {
  const { type = "pie", sectors } = o;
  const cls = [`chart-${type}`, o.labelLines && "chart-label-lines", o.grid && "chart-radial-grid"].filter(Boolean).join(" ");
  const point = (s) => {
    const vars = style(
      s.from != null && `--chart-from: ${s.from}`,
      `--chart-to: ${s.to}`,
      s.inner != null && `--chart-inner: ${s.inner}`,
      s.outer != null && `--chart-outer: ${s.outer}`,
      s.corner && `--chart-corner: ${s.corner}`,
      `--chart-color: ${s.color}`,
    );
    const label = s.label ? `\n  <span class="chart-label${s.labelInside ? " chart-label-inside" : ""}"${s.labelClass ? "" : ""}>${s.label}</span>` : "";
    const track = o.track ? `\n  <span class="chart-track"></span>` : "";
    const tip = s.tip ?? (o.tooltip === false || o.bare ? "" : tooltip({ label: s.tooltipLabel, rows: s.rows ?? [{ name: s.name, value: s.value, color: s.color }], indicator: o.indicator ?? "dot", hideLabel: o.hideLabel ?? true }));
    return `<div class="chart-point" role="listitem"${attrs({ "data-chart-active": s.activeOption, style: vars })}>${track}
  <span class="${["chart-sector", s.active && "active"].filter(Boolean).join(" ")}"${o.bare ? "" : ' tabindex="0"'} aria-label="${s.aria ?? `${s.name}: ${fmt(s.value)}`}"></span>${label}${tip ? "\n" + pad(tip, 2) : ""}
</div>`;
  };
  const ring = (o.rings ?? []).map((r) => `<div class="chart-ring" style="--chart-inner: ${r[0]}; --chart-outer: ${r[1]}"></div>`).join("\n");
  const center = o.center ? `\n<div class="chart-center"${attrs({ style: o.centerStyle })}>\n${pad(o.center, 2)}\n</div>` : "";
  const plot = `<div class="${cls}" style="${style(o.min != null && `--chart-min: ${o.min}`, `--chart-max: ${o.max}`, o.start != null && `--chart-start-angle: ${o.start}`, o.end != null && `--chart-end-angle: ${o.end}`, o.plotStyle)}">${ring ? "\n" + pad(ring, 2) : ""}
  <div class="chart-points" role="list">
${pad(sectors.map(point).join("\n"), 4)}
  </div>${pad(center, 2)}
</div>`;
  return chartWrap(plot, { chartStyle: o.chartStyle, after: o.after, label: o.label, bare: o.bare });
}

/** A pie's sectors from rows of values: each starts where the one before ends. */
function slices(rows, key, extra = () => ({})) {
  let acc = 0;
  return rows.map((r, i) => {
    const from = acc;
    acc += r[key];
    return { from: i === 0 ? null : from, to: acc, color: r.color, name: r.label, value: r[key], ...extra(r, i) };
  });
}

const centerText = (value, size) => `<span class="chart-center-value"${size ? ` style="font-size: ${size}"` : ""}>${value}</span>\n<span class="chart-center-label">Visitors</span>`;

// ------------------------------------------------------------------------------------------
// Radar charts
// ------------------------------------------------------------------------------------------

/**
 * keys: series, drawn in order. grid: polygon (default), circle, fill, circle-fill or none.
 * spokes: draw the lines from the center. ticks(d): an axis label's content (false: none).
 */
function radar(o) {
  const { data, keys, max, grid = "polygon", spokes = true, indicator = "dot", hideLabel = false } = o;
  const gcls = ["chart-radar-grid", grid.includes("circle") && "chart-radar-grid-circle", grid.includes("fill") && "chart-radar-grid-fill", !spokes && "chart-radar-grid-no-spokes"].filter(Boolean).join(" ");
  const gridHtml = grid === "none" ? "" : `\n  <div class="${gcls}"${attrs({ style: o.gridStyle })}>\n${data.map(() => "    <span></span>").join("\n")}\n  </div>`;
  const series = keys.map((k) => `  <div class="chart-series" style="${style(`--chart-color: ${SERIES[k].color}`, o.opacity?.[k] != null && `--sb-chart-fill-opacity: ${o.opacity[k]}`, ...data.map((d, i) => `--chart-v${i + 1}: ${d[k]}`))}"></div>`).join("\n");
  const radius = o.radiusTicks
    ? `\n  <div class="chart-axis-radius" style="--chart-angle: ${o.radiusAngle}" aria-hidden="true">\n${o.radiusTicks.map((t) => `    <span style="--chart-value: ${t}">${t}</span>`).join("\n")}\n  </div>`
    : "";
  const point = (d, i) => {
    const dots = o.dots ? keys.map((k) => `<span class="chart-dot" style="--chart-value: ${d[k]}; --chart-color: ${SERIES[k].color}"></span>`) : [];
    const tick = o.ticks === false ? "" : `<span class="chart-tick"${attrs({ style: o.tickStyle?.(i) })}>${o.ticks ? o.ticks(d) : d.label}</span>`;
    const rows = keys.map((k) => ({ name: SERIES[k].name, value: d[k], color: SERIES[k].color }));
    const tip = o.bare ? "" : tooltip({ label: o.noTooltipLabel ? null : d.label, rows, indicator, hideLabel });
    return `<div class="chart-point" role="listitem"${o.bare ? "" : ' tabindex="0"'}>
${pad([...dots, tick].filter(Boolean).join("\n"), 2)}${tip ? "\n" + pad(tip, 2) : ""}
</div>`;
  };
  const cls = ["chart-radar", o.dots && "chart-dots", o.lines && "chart-radar-lines"].filter(Boolean).join(" ");
  const plot = `<div class="${cls}" style="${style(`--chart-axes: ${data.length}`, `--chart-max: ${max}`, o.plotStyle)}">${gridHtml}
${series}${radius}
  <div class="chart-points" role="list">
${pad(data.map(point).join("\n"), 4)}
  </div>
</div>`;
  const leg = o.legend ? legend(keys.map((k) => ({ name: SERIES[k].name, color: SERIES[k].color, icon: k === "desktop" ? ICONS.arrowDown : ICONS.arrowUp })), { icons: o.legend === "icons" }) : "";
  return chartWrap(plot, { after: leg, label: o.label, bare: o.bare });
}

// ------------------------------------------------------------------------------------------
// Galleries. One <!-- example: Title --> section per chart, in shadcn's order.
// ------------------------------------------------------------------------------------------

const lastSix = "Showing total visitors for the last 6 months";
const janJun = "January - June 2024";
const visitors = (who) => `${who} visitors, January to June 2024`;
const tall = "--sb-chart-aspect-ratio: auto; --sb-chart-min-height: 15.625rem";

const rangeSelect = `<div class="card-action">
  <select class="form-control form-control-sm chart-range" aria-label="Time range">
    <option value="90d">Last 3 months</option>
    <option value="30d">Last 30 days</option>
    <option value="7d">Last 7 days</option>
  </select>
</div>`;

const area = [
  ["Interactive", card({
    title: "Area Chart - Interactive",
    description: "Showing total visitors for the last 3 months",
    action: rangeSelect,
    body: xy({
      data: days, keys: ["mobile", "desktop"], stacked: true, gradient: true, max: 1100, legend: true, focusable: false,
      ranges: RANGE, rangeTicks: true, chartStyle: tall, label: "Desktop and mobile visitors per day, April to June 2024",
    }),
  })],
  ["Default", card({ title: "Area Chart", description: lastSix, footer: janJun, body: xy({ data: six, keys: ["desktop"], max: 320, indicator: "line", label: visitors("Desktop") }) })],
  ["Linear", card({ title: "Area Chart - Linear", description: lastSix, footer: janJun, body: xy({ data: six, keys: ["desktop"], curve: "linear", max: 320, hideLabel: true, label: visitors("Desktop") }) })],
  ["Step", card({ title: "Area Chart - Step", description: lastSix, footer: janJun, body: xy({ data: six, keys: ["desktop"], curve: "step", max: 320, hideLabel: true, label: visitors("Desktop") }) })],
  ["Legend", card({ title: "Area Chart - Legend", description: lastSix, footer: janJun, body: xy({ data: six, keys: ["mobile", "desktop"], stacked: true, max: 600, indicator: "line", legend: true, label: visitors("Desktop and mobile") }) })],
  ["Stacked", card({ title: "Area Chart - Stacked", description: lastSix, footer: janJun, body: xy({ data: six, keys: ["mobile", "desktop"], stacked: true, max: 600, label: visitors("Desktop and mobile") }) })],
  ["Stacked expanded", card({ title: "Area Chart - Stacked Expanded", description: lastSix, footer: janJun, body: xy({ data: six, keys: ["other", "mobile", "desktop"], stacked: true, expand: true, max: 100, indicator: "line", label: "Desktop, mobile and other visitors as shares of the total, January to June 2024" }) })],
  ["Icons", card({ title: "Area Chart - Icons", description: lastSix, footer: janJun, body: xy({ data: six, keys: ["mobile", "desktop"], stacked: true, max: 600, indicator: "line", legend: "icons", label: visitors("Desktop and mobile") }) })],
  ["Gradient", card({ title: "Area Chart - Gradient", description: lastSix, footer: janJun, body: xy({ data: six, keys: ["mobile", "desktop"], stacked: true, gradient: true, max: 600, label: visitors("Desktop and mobile") }) })],
  ["Axes", card({ title: "Area Chart - Axes", description: lastSix, footer: janJun, body: xy({ data: six, keys: ["mobile", "desktop"], stacked: true, max: 600, yTicks: [0, 150, 300, 450, 600], label: visitors("Desktop and mobile") }) })],
];

const dayTabs = (name) => [
  { value: "desktop", label: "Desktop", total: sum(days, "desktop") },
  { value: "mobile", label: "Mobile", total: sum(days, "mobile") },
];

const bar = [
  ["Interactive", card({
    header: tabsHeader("Bar Chart - Interactive", "Showing total visitors for the last 3 months", "bar-interactive-series", dayTabs()),
    body: bars({
      data: days, keys: ["desktop", "mobile"], max: 600, cursor: true, focusable: false, rangeTicks: false,
      colorOf: (d, k) => (k === "desktop" ? "var(--chart-2)" : "var(--chart-1)"),
      show: { desktop: 1, mobile: 2 }, rowName: "Page Views", tooltipWidth: "150px",
      plotStyle: "--sb-chart-padding-x: 0.75rem; --sb-chart-bar-radius: 0", chartStyle: tall,
      label: "Page views per day, April to June 2024", tickIf: (_, i) => i % 8 === 0,
    }),
  })],
  ["Default", card({ title: "Bar Chart", description: janJun, footer: lastSix, body: bars({ data: six, keys: ["desktop"], max: 320, hideLabel: true, label: visitors("Desktop") }) })],
  ["Horizontal", card({ title: "Bar Chart - Horizontal", description: janJun, footer: lastSix, body: bars({ data: six, keys: ["desktop"], max: 320, horizontal: true, grid: false, hideLabel: true, plotStyle: "--sb-chart-bar-radius: 5px", label: visitors("Desktop") }) })],
  ["Multiple", card({ title: "Bar Chart - Multiple", description: janJun, footer: lastSix, body: bars({ data: six, keys: ["desktop", "mobile"], max: 320, indicator: "dashed", plotStyle: "--sb-chart-bar-radius: 4px", label: visitors("Desktop and mobile") }) })],
  ["Stacked + Legend", card({ title: "Bar Chart - Stacked + Legend", description: janJun, footer: lastSix, body: bars({ data: six, keys: ["desktop", "mobile"], max: 600, stacked: true, cursor: true, legend: true, hideLabel: true, plotStyle: "--sb-chart-bar-radius: 4px", label: visitors("Desktop and mobile") }) })],
  ["Label", card({ title: "Bar Chart - Label", description: janJun, footer: lastSix, body: bars({ data: six, keys: ["desktop"], max: 320, hideLabel: true, labels: [{ text: (d) => d.desktop }], plotStyle: "margin-block-start: 1.25rem", label: visitors("Desktop") }) })],
  ["Custom label", card({
    title: "Bar Chart - Custom Label", description: janJun, footer: lastSix,
    body: bars({
      data: six, keys: ["desktop"], max: 320, horizontal: true, hideTicks: true, indicator: "line",
      colorOf: () => "var(--chart-2)",
      labels: [{ inside: true, text: (d) => d.label }, { text: (d) => d.desktop }],
      plotStyle: "--sb-chart-bar-radius: 4px; --sb-chart-label-offset: 0.5rem; margin-inline-end: 1rem", label: visitors("Desktop"),
    }),
  })],
  ["Mixed", card({
    title: "Bar Chart - Mixed", description: janJun, footer: lastSix,
    body: bars({ data: browsers([275, 200, 187, 173, 90]), keys: ["visitors"], max: 300, horizontal: true, grid: false, hideLabel: true, rowName: "Visitors", colorOf: (d) => d.color, plotStyle: "--sb-chart-bar-radius: 5px; --sb-chart-axis-width: 3.75rem", label: "Visitors by browser, January to June 2024" }),
  })],
  ["Active", card({
    title: "Bar Chart - Active", description: janJun, footer: lastSix,
    body: bars({ data: browsers([187, 200, 275, 173, 90]), keys: ["visitors"], max: 300, active: 2, hideLabel: true, rowName: "Visitors", colorOf: (d) => d.color, label: "Visitors by browser, January to June 2024" }),
  })],
  ["Negative", card({
    title: "Bar Chart - Negative", description: janJun, footer: lastSix,
    body: bars({
      data: sixRows([186, 205, -207, 173, -209, 214]).map((d) => ({ ...d, visitors: d.desktop })), keys: ["visitors"], min: -240, max: 240,
      hideTicks: true, hideLabel: true, indicator: "none", rowName: "Visitors", plotStyle: "--sb-chart-bar-radius: 0; margin-block: 1.25rem",
      colorOf: (d) => (d.visitors > 0 ? "var(--chart-1)" : "var(--chart-2)"), labels: [{ text: (d) => d.label }],
      label: "Change in visitors per month, January to June 2024",
    }),
  })],
];

const line = [
  ["Interactive", card({
    header: tabsHeader("Line Chart - Interactive", "Showing total visitors for the last 3 months", "line-interactive-series", dayTabs()),
    body: xy({
      type: "line", data: days, keys: ["desktop", "mobile"], max: 600, cursor: true, focusable: false,
      show: { desktop: 1, mobile: 2 }, rowName: "Page Views", tooltipWidth: "150px", chartStyle: tall,
      label: "Page views per day, April to June 2024", tickIf: (_, i) => i % 8 === 0,
    }),
  })],
  ["Default", card({ title: "Line Chart", description: janJun, footer: lastSix, body: xy({ type: "line", data: six, keys: ["desktop"], max: 320, hideLabel: true, label: visitors("Desktop") }) })],
  ["Linear", card({ title: "Line Chart - Linear", description: janJun, footer: lastSix, body: xy({ type: "line", data: six, keys: ["desktop"], curve: "linear", max: 320, hideLabel: true, label: visitors("Desktop") }) })],
  ["Step", card({ title: "Line Chart - Step", description: janJun, footer: lastSix, body: xy({ type: "line", data: six, keys: ["desktop"], curve: "step", max: 320, hideLabel: true, label: visitors("Desktop") }) })],
  ["Multiple", card({ title: "Line Chart - Multiple", description: janJun, footer: lastSix, body: xy({ type: "line", data: six, keys: ["desktop", "mobile"], max: 320, label: visitors("Desktop and mobile") }) })],
  ["Dots", card({ title: "Line Chart - Dots", description: janJun, footer: lastSix, body: xy({ type: "line", data: six, keys: ["desktop"], max: 320, dots: true, hideLabel: true, plotStyle: "--sb-chart-active-dot-size: 12px", label: visitors("Desktop") }) })],
  ["Custom dots", card({ title: "Line Chart - Custom Dots", description: janJun, footer: lastSix, body: xy({ type: "line", data: six, keys: ["desktop"], max: 320, dots: true, dotIcon: ICONS.commit, hideLabel: true, label: visitors("Desktop") }) })],
  ["Dots colors", card({
    title: "Line Chart - Dots Colors", description: janJun, footer: lastSix,
    body: xy({
      type: "line", data: browsers([275, 200, 187, 173, 90]).map((d) => ({ ...d, tick: null })), keys: ["visitors"], max: 300, dots: true, dotColors: true,
      lineColor: "var(--chart-2)", indicator: "line", hideLabel: true, rowName: "Visitors", indicatorColor: (d) => d.color,
      plotStyle: "--sb-chart-padding-x: 1.5rem; --sb-chart-dot-size: 10px; --sb-chart-active-dot-size: 10px; margin-block-start: 1.5rem",
      label: "Visitors by browser, January to June 2024",
    }),
  })],
  ["Label", card({
    title: "Line Chart - Label", description: janJun, footer: lastSix,
    body: xy({ type: "line", data: six, keys: ["desktop"], max: 320, dots: true, indicator: "line", labels: { desktop: (d) => d.desktop }, plotStyle: "--sb-chart-active-dot-size: 12px; margin-block-start: 1.25rem", label: visitors("Desktop") }),
  })],
  ["Custom label", card({
    title: "Line Chart - Custom Label", description: janJun, footer: lastSix,
    body: xy({
      type: "line", data: browsers([275, 200, 187, 173, 90]).map((d) => ({ ...d, tick: null })), keys: ["visitors"], max: 300, dots: true,
      lineColor: "var(--chart-2)", indicator: "line", hideLabel: true, rowName: "Visitors", indicatorColor: (d) => d.color,
      labels: { visitors: (d) => d.label },
      plotStyle: "--sb-chart-padding-x: 1.5rem; --sb-chart-active-dot-size: 12px; margin-block-start: 1.5rem",
      label: "Visitors by browser, January to June 2024",
    }),
  })],
];

const pieRows = browsers([275, 200, 187, 173, 90]);
const pieCard = (title, body, footer = lastSix) => card({ title, description: janJun, center: true, footer, body });
const visitorsRow = (s) => [{ name: "Visitors", value: s.value, color: s.color }];

const pie = [
  ["Simple", pieCard("Pie Chart", polar({ max: 925, sectors: slices(pieRows, "visitors"), label: "Visitors by browser" }))],
  ["Separator none", pieCard("Pie Chart - Separator None", polar({ max: 925, plotStyle: "--sb-chart-sector-gap: 0px", sectors: slices(pieRows, "visitors"), label: "Visitors by browser" }))],
  ["Label", pieCard("Pie Chart - Label", polar({ max: 925, labelLines: true, sectors: slices(pieRows, "visitors", (r) => ({ label: r.visitors })), label: "Visitors by browser" }))],
  ["Custom label", pieCard("Pie Chart - Custom Label", polar({ max: 925, sectors: slices(pieRows, "visitors", (r) => ({ label: r.visitors, rows: visitorsRow({ value: r.visitors, color: r.color }) })), label: "Visitors by browser" }))],
  ["Label list", pieCard("Pie Chart - Label List", polar({ max: 925, sectors: slices(pieRows, "visitors", (r) => ({ label: r.label, labelInside: true, rows: visitorsRow({ value: r.visitors, color: r.color }) })), label: "Visitors by browser" }))],
  ["Legend", card({
    title: "Pie Chart - Legend", description: janJun, center: true,
    body: polar({
      max: 925, tooltip: false, sectors: slices(pieRows, "visitors"), label: "Visitors by browser",
      after: legend(pieRows.map((r) => ({ name: r.label, color: r.color })), { basis: "25%" }),
    }),
  })],
  ["Donut", pieCard("Pie Chart - Donut", polar({ max: 925, sectors: slices(pieRows, "visitors", () => ({ inner: 0.48 })), label: "Visitors by browser" }))],
  ["Donut active", pieCard("Pie Chart - Donut Active", polar({ max: 925, plotStyle: "--sb-chart-sector-gap: 5px", sectors: slices(pieRows, "visitors", (_, i) => ({ inner: 0.48, active: i === 0 })), label: "Visitors by browser" }))],
  ["Donut with text", (() => {
    const rows = browsers([275, 200, 287, 173, 190]);
    const total = sum(rows, "visitors");
    return pieCard("Pie Chart - Donut with Text", polar({ max: total, plotStyle: "--sb-chart-sector-gap: 5px", sectors: slices(rows, "visitors", () => ({ inner: 0.48 })), center: centerText(fmt(total)), label: "Visitors by browser" }));
  })()],
  ["Stacked", pieCard("Pie Chart - Stacked", (() => {
    const desktop = slices(fiveMonths, "desktop", (r) => ({ outer: 0.48, rows: [{ name: r.label, value: r.desktop, color: r.color }], tooltipLabel: "Desktop" }));
    const mobile = slices(fiveMonths, "mobile", (r) => ({ inner: 0.56, outer: 0.72, rows: [{ name: r.label, value: r.mobile, color: r.color }], tooltipLabel: "Mobile" }));
    const dTotal = sum(fiveMonths, "desktop");
    const mTotal = sum(fiveMonths, "mobile");
    // Two rings on one scale of 100: each ring's values as shares of its own total.
    const share = (s, t) => ({ ...s, from: s.from == null ? null : round((s.from / t) * 100), to: round((s.to / t) * 100) });
    return polar({
      max: 100, hideLabel: false, indicator: "line",
      sectors: [...desktop.map((s) => share(s, dTotal)), ...mobile.map((s) => share(s, mTotal))].map((s) => ({ ...s, aria: `${s.tooltipLabel}, ${s.rows[0].name}: ${s.rows[0].value}` })),
      label: "Desktop and mobile visitors by month",
    });
  })())],
  ["Interactive", card({
    header: `<div class="card-header">
  <h3 class="card-title">Pie Chart - Interactive</h3>
  <p class="card-description">${janJun}</p>
  <div class="card-action">
    <select class="form-control form-control-sm chart-select" aria-label="Month">
${fiveMonths.map((m) => `      <option value="${m.key}">${m.label}</option>`).join("\n")}
    </select>
  </div>
</div>`,
    body: polar({
      max: sum(fiveMonths, "desktop"), chartStyle: "--sb-chart-polar-size: 18.75rem",
      plotStyle: "--sb-chart-polar-size: 18.75rem; --sb-chart-sector-gap: 5px; --sb-chart-active-offset: 0.0667; --sb-chart-active-ring: 0.0867",
      sectors: slices(fiveMonths, "desktop", (_, i) => ({ inner: 0.4, activeOption: i + 1 })),
      center: fiveMonths.map((m, i) => `<span class="chart-center-value" data-chart-active="${i + 1}">${fmt(m.desktop)}</span>`).join("\n") + `\n<span class="chart-center-label">Visitors</span>`,
      label: "Desktop visitors by month",
    }),
  })],
];

const radarCard = (title, body) => card({ title, description: lastSix, center: true, footer: janJun, body });
const radarSix = sixRows([186, 305, 237, 273, 209, 214]);
const radarFill = sixRows([186, 285, 237, 203, 209, 264]);
const radarCircle = sixRows([186, 305, 237, 203, 209, 214]);
const radarTwo = sixRows([186, 305, 237, 73, 209, 214], [80, 200, 120, 190, 130, 140]);
const radarLines = sixRows([186, 185, 207, 173, 160, 174], [160, 170, 180, 160, 190, 204]);

const radarChart = [
  ["Default", radarCard("Radar Chart", radar({ data: radarSix, keys: ["desktop"], max: 320, label: visitors("Desktop") }))],
  ["Dots", radarCard("Radar Chart - Dots", radar({ data: radarSix, keys: ["desktop"], max: 320, dots: true, label: visitors("Desktop") }))],
  ["Lines only", radarCard("Radar Chart - Lines Only", radar({ data: radarLines, keys: ["desktop", "mobile"], max: 240, lines: true, spokes: false, indicator: "line", label: visitors("Desktop and mobile") }))],
  ["Custom label", radarCard("Radar Chart - Custom Label", radar({
    data: radarTwo, keys: ["desktop", "mobile"], max: 320, indicator: "line", opacity: { mobile: 1 }, plotStyle: "--chart-radius: 0.736",
    ticks: (d) => `<span class="fw-medium" style="font-size: 0.8125rem; color: var(--foreground)">${d.desktop}<span class="fg-3">/</span>${d.mobile}</span>\n<span>${d.label}</span>`,
    tickStyle: (i) => (i === 0 ? "margin-block-start: -0.625rem" : null),
    label: visitors("Desktop and mobile"),
  }))],
  ["Grid custom", radarCard("Radar Chart - Grid Custom", radar({ data: radarSix, keys: ["desktop"], max: 320, spokes: false, hideLabel: true, gridStyle: "--sb-chart-grid-lines: 1; --sb-chart-grid-size: 0.9", label: visitors("Desktop") }))],
  ["Grid none", radarCard("Radar Chart - Grid None", radar({ data: radarSix, keys: ["desktop"], max: 320, grid: "none", dots: true, hideLabel: true, label: visitors("Desktop") }))],
  ["Grid circle", radarCard("Radar Chart - Grid Circle", radar({ data: radarSix, keys: ["desktop"], max: 320, grid: "circle", dots: true, hideLabel: true, label: visitors("Desktop") }))],
  ["Grid circle no lines", radarCard("Radar Chart - Grid Circle - No lines", radar({ data: radarCircle, keys: ["desktop"], max: 320, grid: "circle", spokes: false, dots: true, hideLabel: true, label: visitors("Desktop") }))],
  ["Grid circle filled", radarCard("Radar Chart - Grid Circle Filled", radar({ data: radarFill, keys: ["desktop"], max: 320, grid: "circle-fill", opacity: { desktop: 0.5 }, label: visitors("Desktop") }))],
  ["Grid filled", radarCard("Radar Chart - Grid Filled", radar({ data: radarFill, keys: ["desktop"], max: 320, grid: "fill", opacity: { desktop: 0.5 }, hideLabel: true, label: visitors("Desktop") }))],
  ["Multiple", radarCard("Radar Chart - Multiple", radar({ data: radarTwo, keys: ["desktop", "mobile"], max: 320, indicator: "line", opacity: { mobile: 1 }, label: visitors("Desktop and mobile") }))],
  ["Legend", radarCard("Radar Chart - Legend", radar({ data: radarTwo, keys: ["desktop", "mobile"], max: 320, indicator: "line", opacity: { mobile: 1 }, legend: true, label: visitors("Desktop and mobile") }))],
  ["Icons", radarCard("Radar Chart - Icons", radar({ data: radarTwo, keys: ["desktop", "mobile"], max: 320, indicator: "line", opacity: { mobile: 1 }, legend: "icons", label: visitors("Desktop and mobile") }))],
  ["Radius axis", radarCard("Radar Chart - Radius Axis", radar({
    data: radarTwo, keys: ["desktop", "mobile"], max: 320, indicator: "line", opacity: { mobile: 1 }, ticks: false, noTooltipLabel: true,
    radiusTicks: [0, 80, 160, 240, 320], radiusAngle: 60, label: visitors("Desktop and mobile"),
  }))],
];

// Radial bars: one ring per row from the inside out, each its share of the band between
// the inner and outer radius less a 10% gap on both sides (Recharts' barCategoryGap).
const rings = (rows, inner, outer) => {
  const band = (outer - inner) / rows.length;
  return rows.map((r, i) => ({ inner: round(inner + band * i + band * 0.1), outer: round(inner + band * (i + 1) - band * 0.1) }));
};
const radialCard = (title, body) => card({ title, description: janJun, center: true, footer: lastSix, body });
const radialRows = browsers([275, 200, 187, 173, 90]);
const radialSectors = (inner, outer, extra = () => ({})) =>
  rings(radialRows, inner, outer).map((b, i) => ({ ...b, to: radialRows[i].visitors, color: radialRows[i].color, name: radialRows[i].label, value: radialRows[i].visitors, ...extra(radialRows[i]) }));

const radial = [
  ["Simple", radialCard("Radial Chart", polar({ type: "radial", max: 275, track: true, sectors: radialSectors(0.24, 0.88), label: "Visitors by browser" }))],
  ["Label", radialCard("Radial Chart - Label", polar({ type: "radial", max: 275, start: -90, end: 380, track: true, sectors: radialSectors(0.24, 0.88, (r) => ({ label: r.key })), label: "Visitors by browser" }).replace(/class="chart-label"/g, 'class="chart-label text-capitalize"'))],
  ["Grid", radialCard("Radial Chart - Grid", polar({ type: "radial", max: 275, grid: true, plotStyle: "--chart-inner: 0.24; --chart-outer: 0.8", sectors: radialSectors(0.24, 0.8), label: "Visitors by browser" }))],
  ["Text", radialCard("Radial Chart - Text", polar({
    type: "radial", max: 200, end: 250, track: true, rings: [[0.64, 0.72]],
    sectors: [{ inner: 0.64, outer: 0.72, corner: 0.08, to: 200, color: "var(--chart-2)", name: "Safari", value: 200 }],
    center: centerText("200", "2.25rem"), label: "Safari visitors",
  }))],
  ["Shape", radialCard("Radial Chart - Shape", polar({
    type: "radial", max: 1260, end: 100, track: true, rings: [[0.592, 0.688]],
    sectors: [{ inner: 0.52, outer: 0.76, to: 1260, color: "var(--chart-2)", name: "Safari", value: 1260 }],
    center: centerText("1,260", "2.25rem"), label: "Safari visitors",
  }))],
  ["Stacked", radialCard("Radial Chart - Stacked", (() => {
    const rows = [{ name: "Mobile", value: 570, color: "var(--chart-2)" }, { name: "Desktop", value: 1260, color: "var(--chart-1)" }];
    const tip = tooltip({ rows, hideLabel: true });
    return polar({
      type: "radial", max: 1830, end: 180, plotStyle: "--sb-chart-sector-gap: 2px",
      sectors: [
        { inner: 0.64, outer: 0.88, corner: 0.04, to: 570, color: "var(--chart-2)", name: "Mobile", value: 570, tip },
        { inner: 0.64, outer: 0.88, corner: 0.04, from: 570, to: 1830, color: "var(--chart-1)", name: "Desktop", value: 1260, tip },
      ],
      center: `<span class="chart-center-value" style="font-size: 1.5rem">1,830</span>\n<span class="chart-center-label">Visitors</span>`,
      centerStyle: "--sb-chart-center-offset: -1.25rem", label: "Desktop and mobile visitors",
    });
  })())],
];

// Tooltips: one stacked bar chart, a tooltip open on Tuesday, a different tooltip each.
const activity = (o) =>
  bars({
    data: activities, keys: ["running", "swimming"], max: 1000, stacked: true, grid: false, activeTooltip: 1,
    plotStyle: "--sb-chart-bar-radius: 4px", label: "Running and swimming calories, July 15 to 20, 2024",
    tooltipLabel: (d) => d.date, ...o,
  });
const tipCard = (title, description, body) => card({ title, description, body });
const kcalRows = (d) => [{ name: "Running", value: d.running, color: SERIES.running.color }, { name: "Swimming", value: d.swimming, color: SERIES.swimming.color }];

const tooltips = [
  ["Default", tipCard("Tooltip - Default", "Default tooltip with ChartTooltipContent.", activity({}))],
  ["Line indicator", tipCard("Tooltip - Line Indicator", "Tooltip with line indicator.", activity({ indicator: "line" }))],
  ["Dashed indicator", tipCard("Tooltip - Dashed Indicator", "Tooltip with dashed indicator.", activity({ indicator: "dashed" }))],
  ["No indicator", tipCard("Tooltip - No Indicator", "Tooltip with no indicator.", activity({ indicator: "none" }))],
  ["Custom label", tipCard("Tooltip - Custom label", "Tooltip with custom label from chartConfig.", activity({ indicator: "line", tooltipLabel: () => "Activities" }))],
  ["Label formatter", tipCard("Tooltip - Label Formatter", "Tooltip with label formatter.", activity({ tooltipLabel: (d) => d.long }))],
  ["No label", tipCard("Tooltip - No Label", "Tooltip with no label.", activity({ indicator: "none", hideLabel: true }))],
  ["Formatter", tipCard("Tooltip - Formatter", "Tooltip with custom formatter.", activity({ tooltip: (d) => tooltip({ rows: kcalRows(d), indicator: "none", hideLabel: true, unit: "kcal", width: "9.5rem" }) }))],
  ["Icons", tipCard("Tooltip - Icons", "Tooltip with icons.", activity({ hideLabel: true, tooltipIcons: { running: ICONS.footprints, swimming: ICONS.waves } }))],
  ["Advanced", tipCard("Tooltip - Advanced", "Tooltip with custom formatter and total.", activity({
    tooltip: (d) => tooltip({ rows: kcalRows(d), hideLabel: true, unit: "kcal", width: "180px", total: { name: "Total", value: d.running + d.swimming } }),
  }))],
];

// ------------------------------------------------------------------------------------------

const galleries = { area, bar, line, pie, radar: radarChart, radial, tooltip: tooltips };
const header = "<!-- Generated by scripts/build-chart-examples.mjs (npm run build:charts). Edit the data and options there, not this file. -->\n\n";
const sections = (examples) => examples.map(([title, html]) => `<!-- example: ${title} -->\n${html}\n`).join("\n");
for (const [type, examples] of Object.entries(galleries)) {
  await write(join(root, `registry/chart/${type}.example.html`), header + sections(examples));
  console.log(`✓ registry/chart/${type}.example.html: ${examples.length} charts`);
}

// The smallest chart of each type, without tooltips, for the Chart component's page and the
// "How it works" section of each gallery (slug <type>-chart). They replace the sections of
// the same title in registry/chart/chart.example.html; its other sections are hand-written.
const minimal = [
  ["Area chart", xy({ bare: true, data: six, keys: ["desktop"], max: 320, label: visitors("Desktop") })],
  ["Bar chart", bars({ bare: true, data: six, keys: ["desktop", "mobile"], max: 320, legend: true, plotStyle: "--sb-chart-bar-radius: 4px", label: visitors("Desktop and mobile") })],
  ["Line chart", xy({ bare: true, type: "line", data: six, keys: ["desktop", "mobile"], max: 320, label: visitors("Desktop and mobile") })],
  ["Pie chart", polar({ bare: true, max: 925, sectors: slices(pieRows, "visitors", () => ({ inner: 0.48 })), label: "Visitors by browser: Chrome 275, Safari 200, Firefox 187, Edge 173, other 90", after: legend(pieRows.map((r) => ({ name: r.label, color: r.color }))) })],
  ["Radar chart", radar({ bare: true, data: radarSix, keys: ["desktop"], max: 320, dots: true, label: visitors("Desktop") })],
  ["Radial chart", polar({ type: "radial", bare: true, max: 275, track: true, sectors: radialSectors(0.24, 0.88), label: "Visitors by browser: Chrome 275, Safari 200, Firefox 187, Edge 173, other 90" })],
];
const own = join(root, "registry/chart/chart.example.html");
const titles = new Set(minimal.map(([t]) => t));
const kept = (await readFile(own, "utf8"))
  .split(/(?=<!--\s*example:)/)
  .filter((s) => !titles.has(s.match(/<!--\s*example:\s*(.+?)\s*-->/)?.[1]))
  .join("")
  .trim();
await write(own, `${sections(minimal)}\n${kept}\n`);
console.log(`✓ registry/chart/chart.example.html: ${minimal.length} small charts`);

// ------------------------------------------------------------------------------------------
// Chart blocks: one per gallery chart, chart-<type>-<variant>
// ------------------------------------------------------------------------------------------

// Section slugs as the docs make them (slugify() in docs/src/lib/catalog.ts): /docs/charts/area/#stacked-expanded.
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
// shadcn/ui's chart block names where the section slug differs from them.
const BLOCK_VARIANTS = {
  area: { "stacked-expanded": "stacked-expand" },
  bar: { "stacked-legend": "stacked", "custom-label": "label-custom" },
  line: { "custom-dots": "dots-custom", "custom-label": "label-custom" },
  pie: { "custom-label": "label-custom", "donut-with-text": "donut-text" },
  radar: { "custom-label": "label-custom", "grid-circle-filled": "grid-circle-fill", "grid-filled": "grid-fill", "radius-axis": "radius" },
  radial: {},
  tooltip: { "line-indicator": "indicator-line", "dashed-indicator": "indicator-dashed", "no-indicator": "indicator-none", "custom-label": "label-custom", "no-label": "label-none" },
};
const TYPE_TITLE = { area: "Area chart", bar: "Bar chart", line: "Line chart", pie: "Pie chart", radar: "Radar chart", radial: "Radial chart", tooltip: "Tooltip" };
// The width the preview (/view/<name>/) and the HTML page give the card: the Interactive area,
// bar and line charts span the page, as on their gallery.
const previewWidth = (type, slug) => (slug === "interactive" && type !== "pie" ? "72rem" : "32rem");

const pascal = (name) => name.replace(/(^|-)([a-z0-9])/g, (_, __, c) => c.toUpperCase());
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"');

// Blocks ship in the release they were added in (catalog `release`); a new one in the next patch.
const catalogFile = join(root, "registry/catalog.json");
let catalogText = await readFile(catalogFile, "utf8");
const catalogBlocks = JSON.parse(catalogText).blocks ?? [];
const [major, minor, patch] = pkg.version.split(".").map(Number);
const nextRelease = `${major}.${minor}.${patch + 1}`;
const releaseOf = (name) => catalogBlocks.find((b) => b.name === name)?.release ?? nextRelease;

/** The plain HTML page: Bootstrap and shadcn-bootstrap from the CDN, the card centered. */
const htmlPage = ({ title, code, width, release }) => `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400..700&family=Geist+Mono:wght@400..600&display=swap">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/css/bootstrap.min.css" integrity="sha384-MKn5NWVBEuQXJE7TSKSgPUmMiSCmVTfCsR+VSSeQpHnoyJQZZFn/kBn+Ht5jZDPQ" crossorigin="anonymous">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/shadcn-bootstrap@${release}/dist/css/shadcn-bootstrap.min.css">
</head>
<body>
  <main class="d-flex justify-content-center p-7">
    <div class="w-100" style="max-width: ${width}">
${pad(code, 6)}
    </div>
  </main>
</body>
</html>
`;

/** The React component: the docs' conversion of the same markup, in a named export. */
function reactComponent(name, code) {
  const { parts } = toFrameworks(code);
  const markup = parts.reactMarkup;
  const imports = [...(markup.includes("React.") ? ['import * as React from "react";', ""] : []), ...parts.reactImports];
  const component = `export function ${pascal(name)}() {\n  return (\n${pad(markup, 4)}\n  );\n}\n`;
  const deps = parts.reactImports.map((l) => l.match(/@\/components\/ui\/([\w-]+)"/)[1]);
  return { source: `${imports.join("\n")}\n\n${component}`, deps };
}

/** The Vue component: the docs' conversion of the same markup, a <script setup> SFC. */
const vueComponent = (code) => `${toFrameworks(code).vue}\n`;

/** The Angular component: the same conversion, a standalone component with the Sb* imports. */
function angularComponent(name, code) {
  const { parts } = toFrameworks(code);
  const imports = parts.angularImports.map((l) => l.replace('from "./ui/', 'from "@/components/ui/'));
  const markup = parts.angularMarkup.replace(/[`\\]|\$\{/g, (m) => `\\${m}`);
  return `import { ChangeDetectionStrategy, Component } from "@angular/core";
${imports.join("\n")}

// d-contents: the host element adds no box, so the card lays out as the React and HTML versions do.
@Component({
  selector: "app-${name}",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [${parts.angularNames.join(", ")}],
  host: { class: "d-contents" },
  template: \`
${pad(markup, 4)}
  \`,
})
export class ${pascal(name)} {}
`;
}

const chartBlocks = [];
for (const [type, examples] of Object.entries(galleries)) {
  for (const [title, code] of examples) {
    const slug = slugify(title);
    const name = `chart-${type}-${BLOCK_VARIANTS[type][slug] ?? slug}`;
    const cardTitle = decode(code.match(/<h3 class="card-title">(.*?)<\/h3>/)[1]);
    const label = decode(code.match(/class="chart-plot" role="(?:group|img)" aria-label="([^"]*)"/)[1]);
    const width = previewWidth(type, slug);
    const release = releaseOf(name);
    const react = reactComponent(name, code);
    const manifest = {
      $schema: "../../schema.json#/$defs/block",
      name,
      type: "registry:block",
      title: `${TYPE_TITLE[type]}: ${title.toLowerCase()}`,
      description: `${cardTitle}: ${label}.`,
      categories: ["charts"],
      registryDependencies: [...new Set(["chart", ...react.deps])].sort(),
      dependencies: [],
      meta: { chart: `${type}/${slug}`, previewWidth: width },
      files: [
        { path: `react/${name}.tsx`, type: "component", framework: "react" },
        { path: `vue/${pascal(name)}.vue`, type: "component", framework: "vue" },
        { path: `angular/${name}.ts`, type: "component", framework: "angular" },
        { path: `html/${name}.html`, type: "page", framework: "html", target: `${name}.html` },
      ],
    };
    const dir = join(root, "registry/blocks", name);
    await write(join(dir, `${name}.json`), `${JSON.stringify(manifest, null, 2)}\n`);
    await write(join(dir, `react/${name}.tsx`), react.source);
    await write(join(dir, `vue/${pascal(name)}.vue`), vueComponent(code));
    await write(join(dir, `angular/${name}.ts`), angularComponent(name, code));
    await write(join(dir, `html/${name}.html`), htmlPage({ title: cardTitle, code, width, release }));
    chartBlocks.push({ name, title: manifest.title, release });
  }
}

// Folders of chart blocks no gallery makes any more.
const made = new Set(chartBlocks.map((b) => b.name));
const isChartBlock = (name) => new RegExp(`^chart-(${Object.keys(galleries).join("|")})-`).test(name);
for (const d of await readdir(join(root, "registry/blocks"), { withFileTypes: true })) {
  if (d.isDirectory() && isChartBlock(d.name) && !made.has(d.name)) {
    await rm(join(root, "registry/blocks", d.name), { recursive: true });
    console.log(`✓ removed registry/blocks/${d.name}`);
  }
}

// registry/catalog.json: drop the chart blocks' entries, then write them after the last other
// "charts" block, in gallery order. The rest of the file is left as it is.
const ENTRY = /\n    \{\n      "name": "([a-z0-9-]+)",[\s\S]*?\n    \},?(?=\n)/g;
catalogText = catalogText.replace(ENTRY, (entry, name) => (isChartBlock(name) ? "" : entry));
const entryText = (b) => `    {
      "name": "${b.name}",
      "title": ${JSON.stringify(b.title)},
      "category": "charts",
      "release": "${b.release}",
      "frameworks": { "react": "built", "vue": "built", "angular": "built", "html": "built" }
    }`;
const lastChart = [...catalogText.matchAll(ENTRY)].filter((m) => /"category": "charts"/.test(m[0])).at(-1);
if (!lastChart) throw new Error("registry/catalog.json: no \"charts\" block to put the chart blocks after");
const at = lastChart.index + lastChart[0].length;
const comma = catalogText[at - 1] === "," ? "" : ",";
catalogText = `${catalogText.slice(0, at)}${comma}\n${chartBlocks.map(entryText).join(",\n")}${comma ? "" : ","}${catalogText.slice(at)}`;
JSON.parse(catalogText);
await write(catalogFile, catalogText);
console.log(`✓ registry/blocks: ${chartBlocks.length} chart blocks, listed in registry/catalog.json`);
