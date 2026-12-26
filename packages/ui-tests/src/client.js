// Runs inside the page under test (?axe): finds what opens something, opens it, and runs axe-core.
// Kept as one classic script so the page's own modules and styles stay as they are.
window.uiTests = (() => {
  const TOGGLES = ["menu", "dropdown", "dialog", "modal", "drawer", "offcanvas", "tooltip", "popover", "combobox", "datepicker", "toggler", "collapse", "tab"];
  const TRIGGERS = [
    ...TOGGLES.map((name) => `[data-bs-toggle="${name}"]:not(.context-menu-anchor)`),
    ".context-menu-trigger",
    ".hover-card-trigger",
    ".sidebar-trigger-desktop:not([data-bs-toggle])",
    ".submenu > :first-child",
    "details > summary",
    "[popovertarget]",
  ].join(",");
  // Everything that shows up when a trigger is used.
  const LAYERS = [
    ".menu", ".dropdown-menu:not(:has(> .menu))", "dialog", "[role=dialog]", "[role=tooltip]", ".modal", ".drawer", ".offcanvas", ".tooltip", ".popover", "[popover]",
    ".collapse", ".tab-pane", "details > :not(summary)", ".vc", ".datepicker",
  ].join(",");

  const visible = (el) => {
    if (!el?.isConnected || !el.checkVisibility({ visibilityProperty: true, opacityProperty: true, contentVisibilityAuto: true })) return false;
    const { width, height } = el.getBoundingClientRect();
    return width > 1 && height > 1;
  };
  const disabled = (el) => el.matches(":disabled, .disabled, [aria-disabled=true], [data-disabled]");
  const kindOf = (el) => {
    if (el.matches(".context-menu-trigger")) return "context-menu";
    if (el.matches(".hover-card-trigger")) return "hover-card";
    if (el.matches("summary")) return "details";
    if (el.matches(".sidebar-trigger-desktop")) return "toggler";
    if (TOGGLES.includes(el.dataset.bsToggle)) return el.dataset.bsToggle;
    if (el.matches(".submenu > *")) return "submenu";
    return "popover";
  };
  const settle = (ms = 60) => new Promise((done) => setTimeout(() => requestAnimationFrame(() => done()), ms));
  const targetOf = (el) => {
    const id = el.getAttribute("popovertarget") || (el.dataset.bsTarget ?? el.getAttribute("href") ?? "").match(/^#([\w-]+)$/)?.[1];
    if (id || el.matches(".sidebar-trigger-desktop")) return document.getElementById(id || el.getAttribute("aria-controls"));
    return el.closest(".context-menu, .hover-card")?.querySelector(".menu, .dropdown-menu, .popover") ?? el.nextElementSibling;
  };
  /** Markup without its words and ids: two triggers with the same one open the same thing. */
  const shape = (el) =>
    !el
      ? ""
      : el.outerHTML
          .replace(/ (id|for|name|value|href|src|style|data-ui-trigger|data-value|data-bs-(?:target|title|value)|aria-(?:controls|labelledby|describedby))="[^"]*"/g, " $1")
          .replace(/ (aria-label|alt|title|placeholder)="[^"]+"/g, " $1")
          .replace(/<path[^>]*>|<\/path>|\s+/g, " ")
          .replace(/>[^<]+</g, "><")
          .slice(0, 20000);

  /** Numbers the page's triggers. The same page always gives the same numbers. */
  function triggers() {
    return [...document.querySelectorAll(TRIGGERS)].map((el, id) => {
      el.dataset.uiTrigger = id;
      const kind = kindOf(el);
      const words = (el.getAttribute("aria-label") || el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 40);
      return { id, kind, label: `${kind} "${words}"`, shape: `${kind} ${shape(el)} ${shape(targetOf(el))}`, visible: visible(el), disabled: disabled(el), open: isOpen(el, kind) };
    });
  }
  const find = (id) => document.querySelector(`[data-ui-trigger="${id}"]`);
  /** Already showing what it controls, so the page as loaded covers it. */
  function isOpen(el, kind) {
    if (kind === "details") return el.parentElement.open;
    if (kind === "collapse") return Boolean(targetOf(el)?.classList.contains("show"));
    if (kind === "datepicker") return el.dataset.bsInline === "true";
    if (kind === "tab") return el.classList.contains("active") || el.getAttribute("aria-selected") === "true";
    // A page can load with its dialog open. A sidebar's drawer is on the page at desktop widths without being open.
    return ["dialog", "modal", "drawer", "offcanvas"].includes(kind) && Boolean(targetOf(el)?.matches("[open], .show"));
  }

  let opened = []; // what the last open() brought up, with its trigger: what scan() looks at
  const snapshot = (el) => [...el.attributes].map((a) => `${a.name}=${a.value}`).join();

  /** Uses a trigger the way a person would. Returns whether something opened, and the triggers inside it. */
  async function open(id) {
    const el = find(id);
    const kind = kindOf(el);
    const before = new Set([...document.querySelectorAll(LAYERS)].filter(visible));
    const target = kind === "toggler" ? targetOf(el) ?? document.body : null;
    const was = target && snapshot(target);
    el.scrollIntoView({ block: "center" });
    await settle(0);
    const { left, top, width, height } = el.getBoundingClientRect();
    const at = { bubbles: true, cancelable: true, clientX: left + width / 2, clientY: top + height / 2 };
    if (kind === "context-menu") el.dispatchEvent(new MouseEvent("contextmenu", { ...at, button: 2 }));
    else if (kind === "tooltip" || kind === "hover-card") {
      el.focus({ focusVisible: true });
      el.dispatchEvent(new MouseEvent("mouseover", at));
      el.dispatchEvent(new MouseEvent("mouseenter", at));
    } else {
      // An editable combobox is a box around its field.
      const control = (kind === "combobox" && el.querySelector("input")) || el;
      control.focus({ focusVisible: true });
      control.click();
    }
    let layers = [];
    for (let tries = 0; tries < 25 && !layers.length; tries++) {
      await settle(tries ? 40 : 20);
      if (target && snapshot(target) !== was) layers = [document.documentElement];
      else layers = [...document.querySelectorAll(LAYERS)].filter((layer) => visible(layer) && !before.has(layer));
    }
    await settle(30); // Floating UI positions a menu one frame after it shows.
    // Where the page ends up scrolled depends on whether another panel closed before or after this one opened.
    if (["collapse", "details", "tab"].includes(kind)) el.scrollIntoView({ block: "center" });
    layers = layers.filter((layer) => layer.isConnected && !layers.some((other) => other !== layer && other.contains(layer)));
    opened = layers.length ? [...layers, el] : [];
    const inside = [...document.querySelectorAll("[data-ui-trigger]")].filter((t) => visible(t) && layers.some((layer) => layer.contains(t)));
    return { opened: layers.length > 0, inside: inside.map((t) => Number(t.dataset.uiTrigger)) };
  }

  const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"];
  /**
   * Runs axe in each color mode on the page, or on what open() just opened. `exceptions` are the page's
   * [{ rule, selector }]; returns the violations left and the indexes of the exceptions that were needed.
   */
  async function scan(exceptions) {
    const root = document.documentElement;
    const context = opened.length && opened[0] !== root ? { include: opened.filter((el) => el.isConnected) } : document;
    const found = [];
    const used = new Set();
    for (const mode of ["light", "dark"]) {
      root.dataset.bsTheme = mode;
      const { violations } = await axe.run(context, {
        runOnly: { type: "tag", values: TAGS },
        rules: { "target-size": { enabled: true } }, // off by default in axe-core
        resultTypes: ["violations"],
        elementRef: true,
        preload: false,
      });
      for (const { id, nodes } of violations) {
        for (const node of nodes) {
          const index = exceptions.findIndex((e) => e.rule === id && node.element?.matches(e.selector));
          if (index >= 0) used.add(index);
          else found.push({ rule: id, mode, shape: shape(node.element).slice(0, 200), target: node.target.flat().join(" "), html: node.html.slice(0, 160), why: [...node.any, ...node.all, ...node.none][0]?.message ?? "" });
        }
      }
    }
    return { found, used: [...used], errors: (window.pageErrors ?? []).splice(0) };
  }

  return { triggers, open, scan, settle };
})();
