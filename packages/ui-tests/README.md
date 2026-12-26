# Browser tests

Three suites that need a real browser. They run in headless Firefox through WebdriverIO, one test per Firefox at a time and several Firefoxes at once. No other browser is used or downloaded. `npm test` at the root doesn't run them; what it does run is `test/`, which needs no browser: HTML blocks carry the docs' current helper scripts, and their `<style>` never restyles a class of Bootstrap or shadcn-bootstrap by itself.

| Command | What it checks |
| --- | --- |
| `npm run test:browser` | `behavior/` and `a11y/`, after building the CSS and the registry |
| `npm run test:browser -- behavior` | Keyboard and focus behavior: Dialog, Sheet, Drawer, Dropdown Menu, Menubar, Context Menu, Select, Combobox, Tabs, Toast, Tooltip, Hover Card. React components and plain HTML, Bootstrap 6 and 5.3 |
| `npm run test:browser -- a11y` | axe-core on every `*.example.html` (6 and 5.3) and every HTML block that isn't a copy of a gallery chart, light and dark, as loaded at 1280px and 375px and with each overlay open |
| `npm run test:browser -- focus` | Every control in every `*.example.html` (6 and 5.3) shows a focus indicator of 3:1 or more: with a real Tab key in light, dark and forced colors and at 375px, then inside each menu, dialog and panel in forced colors |
| `npm run test:browser -- forced` | The selected item of each component takes the system's selection colors in forced colors |
| `npm run test:visual` | Screenshots of this checkout against those of a base build |

Add `-t <text>` to run some tests: `npm run test:browser -- a11y -t 6/select`, `npm run test:visual -- -t blocks/login-03`.

`SHARD=2/4 npm run test:browser` runs the second of four parts, which is how CI spreads the suites over runners. Every list of pages or targets goes through `shard()` in `src/pages.mjs`; a new suite that doesn't runs in full on each of them.

## Firefox and geckodriver

Both must be installed. They are looked up in this order:

| Variable | Default |
| --- | --- |
| `FIREFOX_BIN` | `firefox` on the `PATH` |
| `GECKODRIVER_PATH` | `$GECKOWEBDRIVER/geckodriver` (set on GitHub's runners), then `geckodriver` on the `PATH` |
| `FIREFOX_COUNT` | One Firefox per CPU, at least two |

GitHub's `ubuntu-latest` has both, so CI needs no setup.

## Behavior

Every example is served as a page of its own. The React ones are made from the same HTML examples with the converter the docs use, on the sources in `registry/` laid out as the CLI installs them, and compiled by Vite into `.stage/`. `fixtures/` adds React pages for what no example shows, such as a dialog opened from a menu. They run in React's StrictMode and render after the page has loaded, as anything a real app shows later does. Plain HTML pages load the scripts the docs tell people to add (`docs/src/lib/html-helpers.ts`).

Keys and pointer moves are real browser input, except for the context menu key: WebDriver's keys don't reach the part of Firefox that turns it into a `contextmenu` event, so `pressContextMenuKey()` sends that event.

## Accessibility

Rules tagged `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22a` and `wcag22aa`, plus `target-size`, which axe leaves off by default. Any violation fails.

On each page the test finds everything that opens something (`src/client.js`): menus and submenus, dialogs, drawers, tooltips, popovers, hover cards, context menus, comboboxes, date pickers, collapses, tabs, `<details>`. It opens them one by one, including those inside others, and scans what appeared. Triggers with the same markup are opened once. Then the page is scanned again at 375px, where a table can scroll or text wrap, and whatever couldn't be opened at 1280px is tried there, which covers drawers only phones have. A trigger that opens nothing fails the page, so an overlay can't drop out of the suite unnoticed. So does a script error, at load or later.

`a11y/exceptions.js` holds results axe gets wrong (`violations`: pages, one rule, a selector and the reason) and triggers that rightly open nothing (`unopened`). An entry that a page no longer needs fails that page.

`npm run build:charts` writes the `chart-<type>-<variant>` blocks from the same markup as the galleries, so scanning both would test each chart twice. `distinctBlockPages()` compares them and leaves a block out only while its chart is in the gallery as it is.

### Focus and forced colors

`a11y/focus.test.js` compares pixels, not styles: two pictures of each control, with and without focus. A control passes when enough of them differ by 3:1, so a ring that something clips (a mask, `overflow: hidden`), fades or covers fails like a missing one. It looks at one control of each kind per page and mode.

Firefox has no command for forced colors, so `page.open(path, { forcedColors: true })` sets the preference behind its "Contrast Control" setting. That needs system access, which `src/firefox.mjs` asks for through `MOZ_REMOTE_ALLOW_SYSTEM_ACCESS`.

## Visual

There are no stored screenshots: fonts and rendering differ from machine to machine. `test:visual` builds a base in `.visual/base`, a git worktree with the dependencies of its own lockfile, takes every picture from both builds in the same Firefox, and compares them.

```bash
npm run test:visual                         # against origin/dev
npm run test:visual -- --base v0.0.9        # against any commit, tag or branch (or VISUAL_BASE)
npm run test:visual -- --base-dir ../other  # against a checkout that is already built (or VISUAL_BASE_DIR)
```

Covered: every component on both Bootstrap versions in light, dark, right to left and at 375px, each overlay open, and the blocks listed in `visual/blocks.js`. The clock, random numbers, animations and carets are frozen, and scrollbars are hidden.

A page that looks different fails, with the expected, actual and diff pictures in `.visual/report/index.html` and a table in `.visual/report/summary.md`. A change that is meant to change the look fails too: look through the report, and merge if it shows what you wanted. Pages that only one side has are listed as new or removed and don't fail.

To see what a Bootstrap update changes, bump it in `package.json`, run `npm install`, then `npm run test:visual`.

## Why not Vitest's browser mode

The tests run in Vitest, in Node, and drive Firefox from outside. Vitest's browser mode with its WebdriverIO provider does not fit:

- It runs one page at a time (`supportsParallelism` is false in `@vitest/browser-webdriverio`), so the accessibility suite would take about as many times longer as there are CPUs.
- It puts tests in an iframe of its own page. Block pages are whole documents with their own `<head>`, `data-bs-theme` and `dir`; Bootstrap listens on `document`; Bootstrap 5 and 6 can't share a page. Here each example is a top-level page, as it is for users.
