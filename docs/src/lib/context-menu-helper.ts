// Opens a Context Menu in plain HTML: at the pointer on a right click, and over the focused element
// on Shift+F10 or the Menu key. Bootstrap's menu can't open at a point from markup, so each
// .context-menu holds a hidden 0x0 toggle (.context-menu-anchor) that this moves and clicks. When
// the menu closes, focus goes back to where it was instead of staying on that toggle. The React
// ContextMenuTrigger does the same itself. It's the snippet the Context Menu pages tell plain-HTML
// users to add, on Bootstrap 6 and 5.3; the docs load it so the examples and previews work.
// Self-contained (no imports, no outer references): frameDoc() embeds it with toString().
export function installContextMenuHelper(doc: Document): void {
  const win = doc.defaultView!;
  const triggerOf = (event: Event) => (event.target as Element | null)?.closest<HTMLElement>(".context-menu-trigger:not([data-disabled])");
  const anchorOf = (trigger: Element) => trigger.closest(".context-menu")?.querySelector<HTMLElement>(":scope > .context-menu-anchor");
  let returnTo: HTMLElement | undefined;

  const open = (anchor: HTMLElement, x: number, y: number, focused: HTMLElement) => {
    anchor.style.left = anchor.style.top = "0px";
    const origin = anchor.getBoundingClientRect(); // corrects for transformed ancestors
    anchor.style.left = `${x - origin.left}px`;
    anchor.style.top = `${y - origin.top}px`;
    if (anchor.getAttribute("aria-expanded") === "true") anchor.click(); // close, then reopen at the new point
    returnTo = focused;
    anchor.click();
  };

  doc.addEventListener("contextmenu", (event) => {
    const trigger = triggerOf(event);
    const anchor = trigger && anchorOf(trigger);
    if (!anchor || event.defaultPrevented) return; // the React component handles its own
    event.preventDefault();
    open(anchor, event.clientX, event.clientY, trigger);
  });

  doc.addEventListener("keydown", (event) => {
    if (event.key !== "ContextMenu" && !(event.key === "F10" && event.shiftKey)) return;
    const trigger = triggerOf(event);
    const anchor = trigger && anchorOf(trigger);
    if (!anchor || event.defaultPrevented) return;
    event.preventDefault();
    anchor.setAttribute("data-focus-first", "");
    const focused = event.target as HTMLElement;
    const box = focused.getBoundingClientRect();
    open(anchor, box.left + box.width / 2, (Math.max(box.top, 0) + Math.min(box.bottom, win.innerHeight)) / 2, focused);
    // Some browsers also send contextmenu for these keys, on Windows only once the key is up. It
    // would now reach the menu's item and open the browser's own menu on top.
    const controller = new AbortController();
    const options = { capture: true, signal: controller.signal };
    win.addEventListener("contextmenu", (late) => (late.preventDefault(), late.stopPropagation()), options);
    win.addEventListener("keyup", () => setTimeout(() => controller.abort(), 100), options);
  });

  // Choosing an item with the keyboard closes the menu. Focus moves back before the item's own
  // handlers run, so whatever they focus keeps it, and a dialog they open gives focus back here.
  // On window, since Bootstrap opens an item's dialog in document's capture phase.
  win.addEventListener("click", (event) => {
    const item = event.detail === 0 && (event.target as Element).closest<HTMLElement>(".context-menu > :is(.menu, .dropdown-menu) :is(.menu-item, .dropdown-item)");
    if (!item || item.matches(".submenu > *") || !item.contains(doc.activeElement)) return;
    if (item.closest(".context-menu")!.contains(returnTo ?? null)) returnTo!.focus({ preventScroll: true });
  }, true);

  const inMenu = (anchor: Element) => doc.activeElement === anchor || !!doc.activeElement?.closest(".menu, .dropdown-menu");
  const onShown = (event: Event) => {
    const anchor = event.target as HTMLElement;
    if (!anchor.matches("[data-focus-first]")) return;
    anchor.removeAttribute("data-focus-first");
    // The area can hold a menu of its own, such as a Dropdown Menu: only look in the one after it.
    anchor.parentElement?.querySelector<HTMLElement>(":scope > :is(.menu, .dropdown-menu) :is(.menu-item, .dropdown-item):not(.disabled, :disabled)")?.focus();
  };
  const onHide = (event: Event) => {
    const anchor = event.target as HTMLElement;
    if (!anchor.matches(".context-menu-anchor")) return;
    anchor.toggleAttribute("data-restore-focus", inMenu(anchor));
  };
  const onHidden = (event: Event) => {
    const anchor = event.target as HTMLElement;
    if (!anchor.matches("[data-restore-focus]")) return;
    win.requestAnimationFrame(() => {
      anchor.removeAttribute("data-restore-focus");
      const lost = !doc.activeElement || doc.activeElement === doc.body || inMenu(anchor);
      if (lost && anchor.getAttribute("aria-expanded") !== "true" && anchor.parentElement?.contains(returnTo ?? null)) returnTo?.focus({ preventScroll: true });
    });
  };
  for (const kind of ["menu", "dropdown"]) {
    doc.addEventListener(`shown.bs.${kind}`, onShown);
    doc.addEventListener(`hide.bs.${kind}`, onHide);
    doc.addEventListener(`hidden.bs.${kind}`, onHidden);
  }
}
