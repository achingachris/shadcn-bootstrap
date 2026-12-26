// Hand-written notes for a release, shown on /docs/changelog/ above the list release-please writes:
// under "Unreleased" until the version ships, then under the version itself. Items are HTML.
export interface ReleaseNotes {
  highlights: string[];
  /** What an existing project may have to change. */
  upgrade: string[];
}

export const releaseNotes: Record<string, ReleaseNotes> = {
  "0.2.0": {
    highlights: [
      `<strong>The version number.</strong> 0.1.0 was published by mistake and is deprecated. 0.2.0 is the next release after 0.0.9. From here on, versions follow <a href="/docs/support/#versions">semantic versioning</a>.`,
      `<strong>WCAG AA contrast.</strong> Focus rings and input borders now reach 3:1, and muted text reaches 4.5:1 on muted surfaces, in every base color, light and dark. See <a href="/docs/accessibility/#color-contrast">Accessibility</a>.`,
      `<strong>Accessibility fixes</strong> in components and blocks: Select and Combobox work from the keyboard with groups and a search box, Context Menu opens from the keyboard, and many blocks got the names, headings and landmarks they lacked.`,
      `<strong>Your shadcn/ui theme.</strong> <code>npx shadcn-bootstrap theme theme.css</code> converts a shadcn/ui theme (light values in <code>:root</code>, dark ones in <code>.dark</code>) and writes it to <code>tokens.css</code>.`,
      `<strong>Django.</strong> The CLI recognizes a Django project by its <code>manage.py</code>, puts the CSS in your static folder and prints the <code>{% static %}</code> tags for your base template.`,
      `<strong>Support.</strong> A <a href="/docs/support/">new page</a> lists the frameworks, browsers and Bootstrap versions, says how settled each component is, and sets out what a new version can change.`,
    ],
    upgrade: [
      `<strong>Vue and Angular are gone.</strong> 0.0.9 is the last version with those components and blocks: stay on it with <code>npx shadcn-bootstrap@0.0.9</code>. The files already in your project keep working.`,
      `<strong>Darker rings, input borders and muted text.</strong> <code>--ring</code>, <code>--input</code> and <code>--muted-foreground</code> have new values, rings are drawn solid, and <code>--input</code> only colors borders now, not fills. With the bundle, the new look comes with the update. With the CLI, your project stays on the version in <code>components.json</code> until you move it: run <code>npx shadcn-bootstrap@0.2.0 init --overwrite --registry https://cdn.jsdelivr.net/npm/shadcn-bootstrap@0.2.0/dist/registry</code> for the tokens and the bridge, then <code>npx shadcn-bootstrap@0.2.0 add &lt;name&gt; --overwrite</code> for your components. Both replace your edits, so commit first. To keep shadcn/ui's lighter values, set Contrast to "shadcn/ui" in the <a href="/themes/">theme generator</a> (the <code>contrast: "shadcn"</code> option) and use the CSS it writes.`,
      `<strong>A theme of your own.</strong> If you set <code>--ring</code> or <code>--input</code> yourself, your values stay, but the ring is no longer drawn at half strength. Check both at 3:1 against the page and your cards.`,
      `<strong>Bootstrap version.</strong> The package now accepts Bootstrap 5.3 and exactly <code>6.0.0-alpha.2</code>. npm stops with a peer dependency error next to any other Bootstrap 6 version, because each alpha renames things: run <code>npm install --save-exact bootstrap@6.0.0-alpha.2</code>.`,
    ],
  },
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
