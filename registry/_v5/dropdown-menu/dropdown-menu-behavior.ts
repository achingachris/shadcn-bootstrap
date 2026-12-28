import type { Dropdown as BootstrapDropdown } from "bootstrap";

// What Bootstrap 5's Dropdown doesn't do and these menus need: submenus, arrow keys that stay in one
// menu, Home and End, focus back on the trigger once an item is chosen, and these options on the trigger:
//   data-bs-placement="bottom-end"               a side (top, bottom, start, end), optionally -start or -end
//   data-bs-placement="bottom-start md:end-end"  a different one from a breakpoint up
//   data-bs-strategy="fixed"                     position: fixed, so a scrolling parent doesn't clip the menu
// In a navbar Bootstrap places menus with CSS and skips these options.

type PopperConfig = Extract<BootstrapDropdown.Options["popperConfig"], (...args: never[]) => unknown>;

const toggle = '[data-bs-toggle="dropdown"]';
const submenuToggle = `.submenu > ${toggle}`;
const breakpoints: Record<string, number> = { sm: 576, md: 768, lg: 992, xl: 1200, xxl: 1400, "2xl": 1400 };

const isRtl = (element: Element) => getComputedStyle(element).direction === "rtl";

/** Popper's sides are physical, and so is the alignment of a menu above or below its trigger. */
function toPopperPlacement(value: string, rtl: boolean) {
  let placement = "";
  for (const option of value.trim().split(/\s+/)) {
    const [name = "", prefix] = option.split(":").reverse();
    if (!prefix || window.innerWidth >= (breakpoints[prefix] ?? Infinity)) placement = name;
  }
  const [side = "", align] = placement.split("-");
  const start = rtl ? "right" : "left";
  const end = rtl ? "left" : "right";
  if (side === "start" || side === "end") return [side === "start" ? start : end, align ?? "start"].join("-");
  if (!align || !rtl || side === "left" || side === "right") return placement;
  return `${side}-${align === "start" ? "end" : "start"}`;
}

function popperConfig(trigger: HTMLElement, defaultPlacement?: string): PopperConfig {
  return (config) => {
    const placement = trigger.getAttribute("data-bs-placement") ?? defaultPlacement;
    return {
      ...config,
      ...(placement && { placement: toPopperPlacement(placement, isRtl(trigger)) as typeof config.placement }),
      ...(trigger.getAttribute("data-bs-strategy") === "fixed" && { strategy: "fixed" }),
    };
  };
}

/**
 * Choosing an item with the keyboard closes the menu, and Bootstrap leaves focus in the hidden menu.
 * This moves it to `home` first. It runs before the item's own handlers, so whatever they focus
 * keeps it, and a dialog they open gives focus back to `home`. Returns the cleanup.
 */
function returnFocus(menu: HTMLElement, home: () => HTMLElement | null | undefined): () => void {
  const listener = (event: MouseEvent) => {
    // No detail: Enter, Space or a screen reader, not the pointer.
    const item = event.detail === 0 && (event.target as Element).closest<HTMLElement>(".dropdown-item");
    if (!item || item.matches(".submenu > *") || !menu.contains(item) || !item.contains(document.activeElement)) return;
    const target = home();
    target?.focus();
    // Still open (data-bs-auto-close="outside"): back to the item.
    setTimeout(() => {
      if (target && document.activeElement === target && item.checkVisibility()) item.focus();
    });
  };
  // On window: Bootstrap opens a data-bs-toggle="modal" item's dialog in document's capture phase.
  window.addEventListener("click", listener, true);
  return () => window.removeEventListener("click", listener, true);
}

/**
 * Call it on the element around a trigger and its .dropdown-menu, on the client. Returns the cleanup.
 * `home` is what gets focus once an item is chosen with the keyboard: the trigger, unless you say otherwise.
 */
export function connectMenu(root: HTMLElement, home: () => HTMLElement | null | undefined = () => root.querySelector<HTMLElement>(toggle)): () => void {
  const controller = new AbortController();
  controller.signal.addEventListener("abort", returnFocus(root, home));
  void import("bootstrap").then(({ Dropdown }) => {
    if (!controller.signal.aborted) attach(root, Dropdown, controller.signal);
  });
  return () => controller.abort();
}

function attach(root: HTMLElement, Dropdown: typeof BootstrapDropdown, signal: AbortSignal) {
  const trigger = root.querySelector<HTMLElement>(toggle);
  if (!trigger) return;
  const menu = Dropdown.getOrCreateInstance(trigger, { popperConfig: popperConfig(trigger) });
  const submenus = new Map<HTMLElement, BootstrapDropdown>();
  let hoverTimer: number | undefined;

  /** Close the open submenus, except the ones around `keep`. */
  const closeSubmenus = (keep?: Element) => {
    for (const [opener, submenu] of submenus) {
      const wrapper = opener.parentElement;
      if (!opener.classList.contains("show") || (keep && wrapper?.contains(keep))) continue;
      if (wrapper?.contains(document.activeElement)) opener.focus();
      submenu.hide();
    }
  };

  const disconnectSubmenus = () => {
    window.clearTimeout(hoverTimer);
    closeSubmenus();
    for (const submenu of submenus.values()) submenu.dispose();
    submenus.clear();
  };

  root.addEventListener("show.bs.dropdown", (event) => {
    if (event.target !== trigger) return;
    for (const opener of root.querySelectorAll<HTMLElement>(submenuToggle)) {
      // shadcn lines up the first item with its trigger: 4px is the menu's padding.
      submenus.set(opener, Dropdown.getOrCreateInstance(opener, { offset: [-4, 0], popperConfig: popperConfig(opener, "end-start") }));
    }
  }, { signal });

  root.addEventListener("hidden.bs.dropdown", (event) => {
    if (event.target === trigger) disconnectSubmenus();
  }, { signal });

  // A click on a submenu's trigger must not close the menus it is in.
  root.addEventListener("hide.bs.dropdown", (event) => {
    const clicked = (event as Event & { clickEvent?: MouseEvent }).clickEvent?.target;
    if (!(clicked instanceof Element) || !clicked.closest(submenuToggle)) return;
    if ((event.target as Element).parentElement?.contains(clicked)) event.preventDefault();
  }, { signal });

  root.addEventListener("pointerover", (event) => {
    const item = (event.target as Element).closest<HTMLElement>(".dropdown-item");
    if (event.pointerType !== "mouse" || !item) return;
    window.clearTimeout(hoverTimer);
    // With a submenu open, wait: the pointer may cross other items on its way into it.
    const delay = [...submenus.keys()].some((opener) => opener.classList.contains("show")) ? 250 : 50;
    hoverTimer = window.setTimeout(() => {
      closeSubmenus(item);
      submenus.get(item)?.show();
    }, delay);
  }, { signal });

  // Bootstrap's own key handling runs in document's capture phase, so this one goes before it.
  window.addEventListener("keydown", (event) => {
    const item = event.target as HTMLElement;
    if (!root.contains(item) || !item.matches(".dropdown-item")) return;
    const level = item.closest<HTMLElement>(".dropdown-menu");
    if (!level) return;
    const itemsOf = (list: Element) =>
      [...list.querySelectorAll<HTMLElement>(".dropdown-item:not(.disabled, :disabled)")].filter((el) => el.closest(".dropdown-menu") === list);
    const items = itemsOf(level);
    const index = items.indexOf(item);
    const [enter, leave] = isRtl(level) ? ["ArrowLeft", "ArrowRight"] : ["ArrowRight", "ArrowLeft"];
    const submenu = submenus.get(item);
    const opener = [...submenus.keys()].find((el) => el.nextElementSibling === level);

    let next = item;
    if (submenu && [enter, "Enter", " "].includes(event.key)) {
      submenu.show();
      next = (item.nextElementSibling && itemsOf(item.nextElementSibling)[0]) ?? item;
    } else if (opener && event.key === leave) {
      submenus.get(opener)?.hide();
      next = opener;
    } else if (event.key === "ArrowDown") {
      next = items[index + 1] ?? item;
    } else if (event.key === "ArrowUp") {
      next = items[index - 1] ?? item;
    } else if (event.key === "Home") {
      next = items[0] ?? item;
    } else if (event.key === "End") {
      next = items.at(-1) ?? item;
    } else {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    next.focus();
    closeSubmenus(next);
  }, { capture: true, signal });

  signal.addEventListener("abort", () => {
    disconnectSubmenus();
    menu.hide();
    menu.dispose();
  });
}
