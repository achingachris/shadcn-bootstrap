// Hand-written notes for a release, shown on /docs/changelog/ above the list release-please writes:
// under "Unreleased" until the version ships, then under the version itself. Items are HTML.
export interface ReleaseNotes {
  highlights: string[];
  /** What an existing project may have to change. */
  upgrade: string[];
}

export const releaseNotes: Record<string, ReleaseNotes> = {
  "0.0.9": {
    highlights: [
      `<strong>Bootstrap 5.3.</strong> The CSS, the tokens and themes, the CLI and 71 of the 78 components also work on stock Bootstrap 5.3: <code>npx shadcn-bootstrap init --bootstrap 5</code>, or import <code>shadcn-bootstrap/v5</code>. Blocks and seven components need Bootstrap 6. Start with the <a href="/docs/v5/">Bootstrap 5.3 docs</a>.`,
      `<strong>Vue and Angular blocks.</strong> Every block on <a href="/docs/blocks/">UI Blocks</a> now has a Vue and an Angular version, next to React and plain HTML.`,
      `<strong>Chart blocks.</strong> Each of the 71 charts in the <a href="/docs/charts/area/">chart galleries</a> installs on its own, such as <code>npx shadcn-bootstrap add chart-area-default</code>.`,
      `<strong>Input Group.</strong> New <code>InputGroupButton</code>, <code>InputGroupText</code>, <code>InputGroupInput</code> and <code>InputGroupTextarea</code>, and <code>align</code> now decides where an addon goes.`,
      `<strong>Fixes</strong> from testing in real React, Next.js, Vue and Angular apps: Angular's Accordion opens, picked dates reach Angular forms, controlled Tabs in React respect a refused value, and Escape closes a Hover Card.`,
    ],
    upgrade: [
      `<strong>Renamed CSS variables.</strong> Variables for things Bootstrap doesn't define are now <code>--sb-*</code>, not <code>--bs-*</code>: those of Attachment, Bubble, Chart, Command, Data Table, Footer, Marker, Message, Message Scroller, Questionnaire, Resizable and Trace, plus <code>--bs-table-hover-bg</code> and <code>--bs-table-active-bg</code>. If your CSS sets one, change the prefix: <code>--bs-footer-bg</code> is now <code>--sb-footer-bg</code>. For <code>--bs-chart-1</code> to <code>--bs-chart-5</code>, use the theme's <code>--chart-1</code> to <code>--chart-5</code>. <code>--sb-select-caret</code> is now <code>--bs-control-select-bg</code>, with <code>--bs-control-select-bg-dark</code> for dark mode.`,
      `<strong>Input Group addons.</strong> <code>&lt;InputGroupAddon&gt;</code> without <code>align</code> now sits before the input, as in shadcn/ui, even when it's written after it. Add <code>align="inline-end"</code> to keep it at the end. Plain HTML without <code>data-align</code> doesn't change.`,
      `<strong>Vue components.</strong> Helpers moved from <code>index.ts</code> to a new <code>utils.ts</code>. Your imports stay the same. To update a component you already have, run <code>add &lt;name&gt; --overwrite</code> so it gets every file.`,
      `<strong>CLI.</strong> <code>init</code> used to move a Bootstrap 5 project to Bootstrap 6. It now stops and asks for <code>--bootstrap 5</code> or <code>--bootstrap 6</code>.`,
    ],
  },
};
