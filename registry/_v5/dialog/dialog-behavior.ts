import type { Modal as BootstrapModal, Offcanvas as BootstrapOffcanvas } from "bootstrap";

// What Bootstrap 5's Modal and Offcanvas leave to the page: focus on the first control instead of the
// container, focus back to the control that opened it from code or from a menu, and the scroll lock
// and backdrop when a component is removed while it is open.

const focusable = "a[href], button:enabled, input:enabled, select:enabled, textarea:enabled, summary, [tabindex], [contenteditable='true']";

/** Call it on a .modal or .offcanvas, on the client. Returns the cleanup: call it once the element is removed. */
export function connectDialog(element: HTMLElement): () => void {
  const name = element.matches('[class*="offcanvas"]') ? "offcanvas" : "modal";
  const controller = new AbortController();
  const { signal } = controller;
  let plugin: typeof BootstrapModal | typeof BootstrapOffcanvas | undefined;
  let open = false;
  let opener: Element | null = null;

  void import("bootstrap").then(({ Modal, Offcanvas }) => {
    plugin = name === "modal" ? Modal : Offcanvas;
  });

  const on = (type: string, listener: () => void) =>
    element.addEventListener(`${type}.bs.${name}`, (event) => event.target === element && listener(), { signal });

  on("show", () => {
    open = true;
    opener = document.activeElement;
  });

  on("shown", () => {
    if (document.activeElement !== element && element.contains(document.activeElement)) return;
    const controls = [...element.querySelectorAll<HTMLElement>(focusable)].filter((el) => el.tabIndex >= 0 && el.checkVisibility());
    (controls.find((el) => el.matches("[autofocus]")) ?? controls[0])?.focus();
  });

  on("hidden", () => {
    open = false;
    // The browser may not have noticed yet that the control with focus is hidden with the dialog.
    const lost = document.activeElement === document.body || element.contains(document.activeElement);
    if (!lost || !(opener instanceof HTMLElement)) return;
    // A menu item is hidden again by now: go back to its menu's trigger.
    const target = opener.checkVisibility() ? opener : opener.closest(".dropdown")?.querySelector<HTMLElement>('[data-bs-toggle="dropdown"]');
    target?.focus();
  });

  // Escape closes a native popover inside the dialog first, not both at once.
  element.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Escape" && element.querySelector(":popover-open")) event.stopPropagation();
    },
    { capture: true, signal },
  );

  // Bootstrap sets role="dialog" while it is open; an alert dialog keeps its own.
  const role = element.getAttribute("role");
  const observer = new MutationObserver(() => {
    if (role && element.getAttribute("role") !== role) element.setAttribute("role", role);
  });
  observer.observe(element, { attributeFilter: ["role"] });

  return () => {
    observer.disconnect();
    const instance = plugin?.getInstance(element);
    if (!instance || !open) {
      instance?.dispose();
      controller.abort();
      return;
    }
    // Bootstrap unlocks the page at the end of the exit transition. A modal that is still opening
    // ignores hide() until it is shown, and puts a removed element back in the page.
    const removed = !element.isConnected;
    on("shown", () => instance.hide());
    on("hidden", () => {
      instance.dispose();
      if (removed) element.remove();
      controller.abort();
    });
    instance.hide();
  };
}
