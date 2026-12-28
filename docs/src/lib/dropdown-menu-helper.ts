// Keyboard for menus in plain HTML on Bootstrap 5.3, whose Dropdown knows one level and only the up
// and down arrows: Home and End, the arrow keys that open and close a submenu, and closing the whole
// menu once an item is chosen (a menu with submenus has data-bs-auto-close="outside", so Bootstrap
// leaves it open). The React components do the same themselves (dropdown-menu-behavior.ts). It's the
// snippet the 5.3 Dropdown Menu, Context Menu and Menubar pages tell plain-HTML users to add; the
// 5.3 previews load it so the examples work. Bootstrap 6's Menu needs none of it.
// Self-contained (no imports, no outer references): frameDocV5() embeds it with toString().
export function installDropdownMenuHelper(doc: Document): void {
  const toggle = '[data-bs-toggle="dropdown"]';
  const openerOf = (menu: Element | null) => {
    const before = menu?.previousElementSibling;
    // A Context Menu has its trigger area between the two.
    return before?.matches(toggle) ? (before as HTMLElement) : menu?.parentElement?.querySelector<HTMLElement>(`:scope > ${toggle}`);
  };
  const itemsOf = (menu: Element) =>
    [...menu.querySelectorAll<HTMLElement>(".dropdown-item:not(.disabled, :disabled)")].filter((item) => item.closest(".dropdown-menu") === menu);
  const isOpen = (opener: Element) => opener.classList.contains("show");

  // On window, so it runs before Bootstrap's own handling of the arrow keys.
  doc.defaultView!.addEventListener("keydown", (event) => {
    const item = event.target as HTMLElement;
    const menu = item.matches?.(".dropdown-item") ? item.closest(".dropdown-menu") : null;
    if (!menu || event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    const items = itemsOf(menu);
    const index = items.indexOf(item);
    const rtl = getComputedStyle(menu).direction === "rtl";
    const submenu = item.matches(`.submenu > ${toggle}`) ? item.nextElementSibling : null;
    const opener = openerOf(menu);

    let next: HTMLElement | undefined;
    if (submenu && [rtl ? "ArrowLeft" : "ArrowRight", "Enter", " "].includes(event.key)) {
      if (!isOpen(item)) item.click();
      next = itemsOf(submenu)[0];
    } else if (opener?.matches(".submenu > *") && event.key === (rtl ? "ArrowRight" : "ArrowLeft")) next = opener;
    else if (event.key === "ArrowDown") next = items[index + 1];
    else if (event.key === "ArrowUp") next = items[index - 1];
    else if (event.key === "Home") next = items[0];
    else if (event.key === "End") next = items[items.length - 1];
    else return;

    event.preventDefault();
    event.stopPropagation();
    next ??= item;
    next.focus();
    // Close the submenus focus is not in.
    for (const other of doc.querySelectorAll<HTMLElement>(`.submenu > ${toggle}.show`)) {
      if (other === next || !other.parentElement!.contains(next)) other.click();
    }
  }, true);

  // The button of the menu an item is in, at any level.
  const buttonOf = (item: Element) => {
    let menu = item.closest(".dropdown-menu");
    while (menu?.parentElement?.closest(".dropdown-menu")) menu = menu.parentElement.closest(".dropdown-menu");
    return openerOf(menu);
  };
  const itemOf = (event: Event) => {
    const item = (event.target as Element | null)?.closest?.(".dropdown-item");
    return item?.matches(toggle) ? null : item;
  };

  // Choosing an item closes the menu and its parents, and focus goes back to the button. It moves
  // before the item's own handlers run, so whatever they focus keeps it.
  // On window, since Bootstrap opens an item's dialog in document's capture phase.
  doc.defaultView!.addEventListener("click", (event) => {
    const item = itemOf(event);
    if (!item?.contains(doc.activeElement)) return;
    const button = buttonOf(item);
    if (button && button.tabIndex >= 0) button.focus(); // Context Menu's hidden toggle: its script does this
  }, true);
  doc.addEventListener("click", (event) => {
    const item = itemOf(event);
    const opener = item && buttonOf(item);
    if (opener && isOpen(opener)) opener.click();
  });

  // Bootstrap gives focus back to the item that opened a dialog, which is hidden by then, and to
  // nothing when code opened it. Use what had focus: the button, since the item was chosen.
  for (const kind of ["modal", "offcanvas"]) {
    doc.addEventListener(`show.bs.${kind}`, (event) => {
      const dialog = event.target as HTMLElement;
      const home = doc.activeElement as HTMLElement | null;
      dialog.addEventListener(`hidden.bs.${kind}`, () => {
        requestAnimationFrame(() => {
          if (doc.activeElement === doc.body || dialog.contains(doc.activeElement)) home?.focus();
        });
      }, { once: true });
    });
  }
}
