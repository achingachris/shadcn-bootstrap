// Focus after an item is chosen with the keyboard, for menus in plain HTML on Bootstrap 6. Bootstrap
// closes the menu and leaves focus in it, hidden, so the next Tab starts from the top of the page.
// This moves focus to the menu's button. The React components do the same themselves. It's the
// snippet the Dropdown Menu and Menubar pages tell plain-HTML users to add; the docs load it so the
// examples and previews work. Context Menu's script does this for its own menus.
// Self-contained (no imports, no outer references): frameDoc() embeds it with toString().
export function installMenuFocusHelper(doc: Document): void {
  // While the click is on its way down, so before the item's own handlers: whatever they focus keeps
  // it, and a dialog they open gives focus back to the button. On window, since Bootstrap opens a
  // data-bs-toggle="dialog" item's dialog in document's capture phase.
  doc.defaultView!.addEventListener("click", (event) => {
    // No detail: Enter, Space or a screen reader, not the pointer.
    const item = event.detail === 0 && (event.target as Element).closest<HTMLElement>(".menu-item:not([role=option])");
    if (!item || item.matches(".submenu > *") || !item.contains(doc.activeElement)) return;
    const open = [...doc.querySelectorAll<HTMLElement>('[data-bs-toggle="menu"][aria-expanded="true"]')];
    const button = open.find((el) => el.parentElement?.contains(item)) ?? open[0];
    if (!button || button.tabIndex < 0) return;
    button.focus();
    // Still open (data-bs-auto-close="outside"): back to the item.
    setTimeout(() => {
      if (doc.activeElement === button && item.checkVisibility()) item.focus();
    });
  }, true);
}
