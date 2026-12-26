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
      `<strong>WCAG AA contrast.</strong> Focus rings and input borders now reach 3:1, and muted text reaches 4.5:1 on muted surfaces, as does <code>danger</code> and <code>success</code> text on its own tint, in every base color, light and dark. See <a href="/docs/accessibility/#color-contrast">Accessibility</a>.`,
      `<strong>Accessibility fixes</strong> in components and blocks: the arrow keys move through grouped options in Select and through Combobox's matches, Context Menu opens with Shift+F10 or the Menu key, a carousel's slides take focus, and small controls got 24px targets. The blocks got the landmarks, headings and names they lacked. <a href="/docs/accessibility/">Accessibility</a> has the details.`,
      `<strong>Your shadcn/ui theme.</strong> <code>npx shadcn-bootstrap theme theme.css</code> converts a shadcn/ui theme (light values in <code>:root</code>, dark ones in <code>.dark</code>) and writes it to <code>tokens.css</code>. From then on <code>init</code> keeps your theme. See <a href="/docs/cli/#theme">the CLI page</a>.`,
      `<strong>Django.</strong> The CLI recognizes a Django project by its <code>manage.py</code>, puts the CSS in your static folder and prints the <code>{% static %}</code> tags for your base template. Button, Card, Dialog and Table come as templates, and <code>add django-forms</code> renders Django's forms with their errors. Start with <a href="/docs/frameworks/django/">the guide</a>.`,
      `<strong>Support.</strong> A <a href="/docs/support/">new page</a> lists the frameworks, browsers and Bootstrap versions, says how settled each component is, and sets out what a new version can change.`,
    ],
    upgrade: [
      `<strong>Vue and Angular are gone.</strong> 0.0.9 is the last version with those components and blocks: stay on it with <code>npx shadcn-bootstrap@0.0.9</code>. The files already in your project keep working.`,
      `<strong>Darker rings, input borders and muted text.</strong> <code>--ring</code>, <code>--input</code> and <code>--muted-foreground</code> have new values, rings are drawn solid, also the red one of an invalid field, and <code>--input</code> only colors borders now: the faint fill of inputs and outline buttons is mixed from <code>--foreground</code>. With the bundle, the new look comes with the update. With the CLI, your project stays on the version in <code>components.json</code> until you move it: run <code>npx shadcn-bootstrap@0.2.0 init --registry https://cdn.jsdelivr.net/npm/shadcn-bootstrap@0.2.0/dist/registry</code> for the tokens and the bridge, then <code>npx shadcn-bootstrap@0.2.0 add &lt;name&gt;</code> for your components. Both leave the files you've edited alone: <a href="/docs/cli/#update-your-copies">Update your copies</a> says how to update those. To keep shadcn/ui's lighter values, set Contrast to "shadcn/ui" in the <a href="/themes/">theme generator</a> (the <code>contrast: "shadcn"</code> option) and use the CSS it writes.`,
      `<strong>A ring on focused menu items.</strong> In menus, Select, Combobox and Command, the item you reach with the keyboard now has a ring inside its edge next to the fill. Set <code>--sb-menu-ring-opacity</code> to <code>0%</code> for the fill alone.`,
      `<strong>A theme of your own.</strong> If you set <code>--ring</code> or <code>--input</code> yourself, your values stay, but the ring is no longer drawn at half strength. Check both at 3:1 against the page and your cards.`,
      `<strong>Scripts for plain HTML.</strong> <a href="/docs/components/select/#notes">Select</a> with groups and <a href="/docs/components/combobox/#notes">Combobox</a> need a short script for the arrow keys, and the one for <a href="/docs/components/context-menu/#notes">Context Menu</a> now handles the keyboard: copy them from the Notes on each page. The React components have this built in, so add them again.`,
      `<strong>Markup you copied.</strong> In plain HTML, add what the examples have now. Context Menu: <code>tabindex="0"</code>, <code>role="group"</code>, <code>aria-keyshortcuts="Shift+F10"</code> and an <code>aria-label</code> on the trigger. Carousel on Bootstrap 6: <code>tabindex="0"</code>, <code>role="group"</code> and an <code>aria-label</code> on <code>.carousel-inner</code>. Date Picker: <code>role="combobox"</code>, <code>aria-haspopup="dialog"</code> and <code>aria-expanded="false"</code> on the field. Select: <code>role="presentation"</code> on <code>.menu-divider</code>. Pie and radial charts: <code>role="img"</code> on each labeled sector.`,
      `<strong>Context Menu in React.</strong> The trigger takes focus now, so give it an <code>aria-label</code> that says what the menu acts on.`,
      `<strong>A dark section on a light page.</strong> Production builds with Vite 8 and Next.js 16 rewrite <code>light-dark()</code>, and a <code>data-bs-theme</code> inside the page stops working. One setting fixes it: see <a href="/docs/dark-mode/">Dark mode</a>. <code>init</code> now prints it too.`,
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
