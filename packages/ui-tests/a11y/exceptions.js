// Known results axe gets wrong. Everything else it reports fails the suite: fix the component, or add
// an entry here with the measurement that shows the result is wrong.
//
// An entry names pages (as in the test titles), one rule and a selector the reported element matches.
// There is no way to turn a rule off everywhere, and an entry a page no longer needs fails that page.

const RADAR = ["default", "dots", "grid-circle-fill", "grid-custom", "grid-fill", "grid-none", "icons", "label-custom", "legend", "lines-only", "multiple"];

/** @type {{ pages: string[], rule: string, selector: string, reason: string }[]} */
export const violations = [
  {
    pages: ["6/chart/radar", "6/chart/chart", "5/chart/chart", "blocks/chart-17", ...RADAR.map((name) => `blocks/chart-radar-${name}`)],
    rule: "color-contrast",
    selector: ".chart-radar :is(.chart-tick, .chart-tick *)",
    reason: "axe measures the labels against the polygon's fill, but they sit outside its clip-path, on the page background.",
  },
];

/** Triggers that open nothing on their page, by their label in the failure message. */
/** @type {{ pages: string[], triggers: string[], reason: string }[]} */
export const unopened = [
  {
    pages: ["blocks/sidebar-08", "blocks/sidebar-16"],
    triggers: ["Playground", "Models", "Documentation", "Settings"].map((name) => `tooltip "${name}"`),
    reason: "Sidebar tooltips only show while a sidebar is collapsed to icons (_sidebar.scss), and this one collapses off the page.",
  },
  {
    pages: ["blocks/dashboard-01"],
    triggers: ["Quick Create", "Dashboard", "Lifecycle", "Analytics", "Projects", "Team"].map((name) => `tooltip "${name}"`),
    reason: "Sidebar tooltips only show while a sidebar is collapsed to icons (_sidebar.scss), and this one collapses off the page.",
  },
];
