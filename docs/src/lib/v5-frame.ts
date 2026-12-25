// Previews of Bootstrap 5.3 markup: a frame with Bootstrap 5 and dist/css/v5, since the site runs on
// Bootstrap 6. Kept apart from build-info.ts so only the v5 pages need a build of dist/.
import bootstrapCss from "bootstrap5/dist/css/bootstrap.min.css?url";
import bootstrapJs from "bootstrap5/dist/js/bootstrap.bundle.min.js?url";
import shadcnBootstrapCss from "../../../dist/css/v5/shadcn-bootstrap.min.css?url";
import { frameDocV5 } from "./build-info";

// Bootstrap 5 leaves starting these to the page.
const init = `for (const name of ["Tooltip", "Popover"]) document.querySelectorAll('[data-bs-toggle="' + name.toLowerCase() + '"]').forEach((el) => new bootstrap[name](el));`;

/** `css` is a stylesheet of the example, or one with an id for a script on the page to replace. */
export function v5Frame(html: string, css: string | { id: string; css: string } = ""): string {
  const style = typeof css === "string" ? css && `<style>${css}</style>` : `<style id="${css.id}">${css.css}</style>`;
  return frameDocV5(html, { css: [bootstrapCss, shadcnBootstrapCss], js: bootstrapJs, init, style });
}
/** Room for what opens over the page: a frame clips it. */
export const v5FrameHeight = (html: string) =>
  /data-bs-toggle="(?:modal|offcanvas)"/.test(html) ? "30rem" : /data-bs-toggle="(?:dropdown|popover)"|popovertarget/.test(html) ? "24rem" : "10rem";
