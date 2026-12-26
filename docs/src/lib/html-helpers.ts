// The script a plain HTML page adds for behavior the React components carry themselves (and for
// Code Block's copy button, which React leaves to a click handler), as the Bootstrap 6 and 5.3
// component pages show it. The docs run the same functions on every page and preview.
import { installCodeBlockCopyHelper } from "./code-block-copy-helper";
import { installComboboxHelper } from "./combobox-helper";
import { installContextMenuHelper } from "./context-menu-helper";
import { installDropdownMenuHelper } from "./dropdown-menu-helper";
import { installHoverCardHelper } from "./hover-card-helper";
import { installMenuFocusHelper } from "./menu-focus-helper";
import { installTabsHelper } from "./tabs-helper";
import { installTooltipHelper } from "./tooltip-helper";

type Helper = (doc: Document) => void;

const helpers: Record<string, Helper[]> = {
  "code-block": [installCodeBlockCopyHelper],
  select: [installComboboxHelper],
  combobox: [installComboboxHelper],
  "context-menu": [installContextMenuHelper],
  "dropdown-menu": [installMenuFocusHelper],
  menubar: [installMenuFocusHelper],
  "hover-card": [installHoverCardHelper],
  tabs: [installTabsHelper],
};

/** On Bootstrap 5.3, where these differ. */
const helpersV5: Record<string, Helper[]> = {
  "dropdown-menu": [installDropdownMenuHelper],
  "context-menu": [installContextMenuHelper, installDropdownMenuHelper],
  menubar: [installDropdownMenuHelper],
  tooltip: [installTooltipHelper],
};

/** The component's `<script>` for plain HTML, or "" when it needs none. */
export function htmlHelper(name: string, bootstrap: 5 | 6 = 6): string {
  const fns = (bootstrap === 5 ? helpersV5[name] : undefined) ?? helpers[name] ?? [];
  return fns.map(script).join("\n");
}

function script(fn: Helper): string {
  const source = fn.toString().replace(/\t/g, "  ").split("\n").map((line, i) => (i === 0 ? line : `  ${line}`)).join("\n");
  return `<script>\n  (${source})(document);\n</script>`;
}
