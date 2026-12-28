// Arrow keys, Home and End for a Select or Combobox in plain HTML whose options aren't direct
// children of .menu: options in groups (.select-group), or a list under a search field
// (.combobox-list). Bootstrap 6 alpha.2's menu takes these keys on document in the capture phase
// and only looks at direct children, so focus never leaves the first option. It also gives the
// listbox role to the whole popup, search field included; this puts it back on the list. Enter
// in the search field no longer submits the form around it. Once
// Bootstrap handles nested options, this does the same and is safe to keep or remove. The React
// Select does the same itself. It's the snippet the Select and Combobox pages tell plain-HTML
// users to add; the docs load it so the examples and previews work.
// Self-contained (no imports, no outer references): frameDoc() embeds it with toString().
export function installComboboxHelper(doc: Document): void {
  // Bootstrap writes both attributes again on every update, so once a popup has opened, watch them.
  const watched = new WeakSet<Element>();
  doc.addEventListener("show.bs.combobox", (event) => {
    const trigger = event.target as HTMLElement;
    const menu = trigger.parentElement?.querySelector(":scope > .menu");
    const list = menu?.querySelector('[role="listbox"]');
    if (!menu || !list || watched.has(menu)) return;
    watched.add(menu);
    list.id ||= `${menu.id}-list`;
    const nameList = () => {
      if (menu.getAttribute("role") === "listbox") menu.removeAttribute("role");
      if (trigger.getAttribute("aria-controls") !== list.id) trigger.setAttribute("aria-controls", list.id);
    };
    nameList();
    const observer = new MutationObserver(nameList);
    observer.observe(menu, { attributes: true, attributeFilter: ["role"] });
    observer.observe(trigger, { attributes: true, attributeFilter: ["aria-controls"] });
  });

  // On window, so it runs before Bootstrap's handler on document.
  doc.defaultView?.addEventListener("keydown", (event) => {
    if (event.defaultPrevented || event.isComposing) return;
    if (event.key === "Enter" && (event.target as Element).matches?.(".menu .combobox-search-input")) event.preventDefault();
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    const current = (event.target as Element).closest?.<HTMLElement>(".menu-item[data-bs-value]");
    const menu = current?.closest(".menu");
    if (!current || !menu) return;
    event.preventDefault();
    event.stopPropagation();
    const items = [...menu.querySelectorAll<HTMLElement>(".menu-item[data-bs-value]:not(.disabled, :disabled)")].filter((item) => item.getClientRects().length > 0);
    const index = items.indexOf(current);
    const last = items.length - 1;
    const next = event.key === "Home" ? 0 : event.key === "End" ? last : event.key === "ArrowDown" ? (index < last ? index + 1 : 0) : index > 0 ? index - 1 : last;
    items[next]?.focus();
  }, true);
}
