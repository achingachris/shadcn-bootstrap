// The script a plain-HTML page adds for behavior the React components carry
// themselves, as the Bootstrap 6 and 5.3 component pages show it. The docs run the same functions
// on every page and preview.
import { installComboboxHelper } from "./combobox-helper";
import { installContextMenuHelper } from "./context-menu-helper";
import { installHoverCardHelper } from "./hover-card-helper";

const helpers: Record<string, (doc: Document) => void> = {
  select: installComboboxHelper,
  combobox: installComboboxHelper,
  "context-menu": installContextMenuHelper,
  "hover-card": installHoverCardHelper,
};

/** The component's `<script>` for plain HTML, or "" when it needs none. */
export function htmlHelper(name: string): string {
  const fn = helpers[name];
  if (!fn) return "";
  const source = fn.toString().replace(/\t/g, "  ").split("\n").map((line, i) => (i === 0 ? line : `  ${line}`)).join("\n");
  return `<script>\n  (${source})(document);\n</script>`;
}
