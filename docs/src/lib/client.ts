// Docs page behavior: color mode, copy buttons, per-example color mode,
// iframe auto-height, quick page jump, mobile sidebar, chart code dialogs.

import { installCodeBlockCopyHelper } from "./code-block-copy-helper";
import { installComboboxHelper } from "./combobox-helper";
import { installContextMenuHelper } from "./context-menu-helper";
import { installHoverCardHelper } from "./hover-card-helper";
import { installMenuFocusHelper } from "./menu-focus-helper";
import { pageMarkdown } from "./page-markdown";
import { installTabsHelper } from "./tabs-helper";

installComboboxHelper(document);
installContextMenuHelper(document);
installHoverCardHelper(document);
installMenuFocusHelper(document);
installTabsHelper(document);
installCodeBlockCopyHelper(document);

const root = document.documentElement;
const MODE_KEY = "sb-color-mode";

function setMode(mode: string) {
  if (mode === "light" || mode === "dark") root.setAttribute("data-bs-theme", mode);
  else root.removeAttribute("data-bs-theme");
  try {
    localStorage.setItem(MODE_KEY, mode);
  } catch {}
  syncModeButtons();
}

function syncModeButtons() {
  let saved = "system";
  try {
    saved = localStorage.getItem(MODE_KEY) ?? "system";
  } catch {}
  document.querySelectorAll<HTMLButtonElement>("[data-theme-set]").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.themeSet === saved));
  });
}
syncModeButtons();

function followPage(frame: HTMLIFrameElement) {
  const html = frame.contentDocument?.documentElement;
  if (!html) return;
  let page = root.getAttribute("data-bs-theme");
  // Bootstrap 5.3 doesn't follow the operating system, so its frames are told.
  if (!page && html.hasAttribute("data-explicit-mode")) page = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  if (page) html.setAttribute("data-bs-theme", page);
  else html.removeAttribute("data-bs-theme");
}

// Per-example mode: none pressed = follow the page.
function setExampleMode(figure: HTMLElement, mode: string | null) {
  const target = figure.querySelector<HTMLElement>(".docs-example-preview");
  const frame = figure.querySelector<HTMLIFrameElement>("iframe");
  const apply = (el: HTMLElement | null | undefined) => {
    if (!el) return;
    if (mode) el.setAttribute("data-bs-theme", mode);
    else el.removeAttribute("data-bs-theme");
  };
  apply(target);
  apply(frame?.contentDocument?.documentElement);
  // Frames follow the page mode when not overridden.
  if (frame && !mode) followPage(frame);
  figure.querySelectorAll<HTMLButtonElement>("[data-example-mode]").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.exampleMode === mode));
  });
  figure.dataset.mode = mode ?? "";
}

function syncFrames() {
  document.querySelectorAll<HTMLIFrameElement>(".docs-example-frame").forEach((frame) => {
    const figure = frame.closest<HTMLElement>("[data-example]");
    if (!figure?.dataset.mode) followPage(frame);
  });
}

document.addEventListener("click", async (event) => {
  const target = event.target as HTMLElement;

  const themeBtn = target.closest<HTMLButtonElement>("[data-theme-set]");
  if (themeBtn) {
    setMode(themeBtn.dataset.themeSet!);
    syncFrames();
    return;
  }

  const modeBtn = target.closest<HTMLButtonElement>("[data-example-mode]");
  if (modeBtn) {
    const figure = modeBtn.closest<HTMLElement>("[data-example]")!;
    const mode = modeBtn.dataset.exampleMode!;
    setExampleMode(figure, figure.dataset.mode === mode ? null : mode);
    return;
  }

  // "Copy page": the whole page as Markdown. Every copy-page control shows the check.
  if (target.closest("[data-copy-page]")) {
    try {
      await navigator.clipboard.writeText(pageMarkdown());
      document.querySelectorAll<HTMLElement>("[data-copy-page]").forEach((b) => b.classList.add("is-copied"));
      document.querySelectorAll<HTMLElement>("[data-copy-page-label]").forEach((l) => (l.textContent = "Copied"));
      setTimeout(() => {
        document.querySelectorAll<HTMLElement>("[data-copy-page]").forEach((b) => b.classList.remove("is-copied"));
        document.querySelectorAll<HTMLElement>("[data-copy-page-label]").forEach((l) => (l.textContent = "Copy page"));
      }, 1500);
    } catch {}
    return;
  }

  // "Open in" an assistant that can't take a prompt from a link: copy it to paste there.
  // The link itself still opens (no preventDefault).
  const aiLink = target.closest<HTMLAnchorElement>("[data-ai-prompt]");
  if (aiLink) {
    navigator.clipboard.writeText(aiLink.dataset.aiPrompt ?? "").catch(() => {});
    return;
  }

  const copyBtn = target.closest<HTMLButtonElement>("[data-copy]");
  if (copyBtn) {
    try {
      await navigator.clipboard.writeText(copyBtn.dataset.copy ?? "");
      copyBtn.classList.add("is-copied");
      setTimeout(() => copyBtn.classList.remove("is-copied"), 1500);
    } catch {}
    return;
  }

  const sidebarToggle = target.closest<HTMLButtonElement>("[data-sidebar-toggle]");
  if (sidebarToggle) {
    const open = document.body.classList.toggle("sidebar-open");
    sidebarToggle.setAttribute("aria-expanded", String(open));
    if (open) revealCurrentPage();
  }
});

// Sidebar: one open section at a time; scroll the current page's link into view on
// load and when the mobile sidebar opens. Only the sidebar scrolls.
function sidebarSections() {
  return document.querySelectorAll<HTMLDetailsElement>(".docs-sidebar-section");
}

function openSidebarSection(section: HTMLDetailsElement | null | undefined) {
  if (!section) return;
  sidebarSections().forEach((other) => {
    other.open = other === section;
  });
}

function revealCurrentPage() {
  const sidebar = document.querySelector<HTMLElement>(".docs-sidebar");
  const current = sidebar?.querySelector<HTMLElement>('[aria-current="page"]');
  if (!sidebar || !current) return;
  openSidebarSection(current.closest("details"));
  const offset = current.getBoundingClientRect().top - sidebar.getBoundingClientRect().top;
  if (offset > sidebar.clientHeight - current.offsetHeight) sidebar.scrollTop += offset - sidebar.clientHeight / 3;
}
revealCurrentPage();

document.querySelector(".docs-sidebar")?.addEventListener("toggle", (event) => {
  const section = event.target;
  if (!(section instanceof HTMLDetailsElement) || !section.classList.contains("docs-sidebar-section") || !section.open) return;
  sidebarSections().forEach((other) => {
    if (other !== section) other.open = false;
  });
});

// Code syntax: one choice for every example on the site, remembered across pages.
// Tabs only some groups have (the component pages' "AI prompt") switch their own group.
const SYNTAX_KEY = "sb-syntax";
const SHARED_SYNTAX = ["react", "html"];
function setSyntax(syntax: string, save = true, only?: HTMLElement) {
  const groups = only && !SHARED_SYNTAX.includes(syntax) ? [only] : document.querySelectorAll<HTMLElement>("[data-syntax-group]");
  groups.forEach((group) => {
    if (!group.querySelector(`[data-syntax-panel="${syntax}"]`)) return;
    group.querySelectorAll<HTMLButtonElement>("[data-syntax-tab]").forEach((tab) => {
      tab.setAttribute("aria-selected", String(tab.dataset.syntaxTab === syntax));
    });
    group.querySelectorAll<HTMLElement>("[data-syntax-panel]").forEach((panel) => {
      panel.hidden = panel.dataset.syntaxPanel !== syntax;
    });
  });
  if (save && SHARED_SYNTAX.includes(syntax)) {
    try {
      localStorage.setItem(SYNTAX_KEY, syntax);
    } catch {}
  }
}
function applySavedSyntax() {
  try {
    const saved = localStorage.getItem(SYNTAX_KEY);
    if (saved === "html") setSyntax(saved, false);
  } catch {}
}
applySavedSyntax();

document.addEventListener("click", (event) => {
  const tab = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-syntax-tab]");
  if (tab) setSyntax(tab.dataset.syntaxTab!, true, tab.closest<HTMLElement>("[data-syntax-group]")!);
});

// Chart galleries: a chart's code (a page fragment, see pages/docs/charts/[type]/[chart].astro)
// is fetched the first time its "View code" dialog opens.
document.addEventListener("click", (event) => {
  const trigger = (event.target as HTMLElement).closest<HTMLElement>("[data-code-src]");
  const slot = trigger && document.querySelector<HTMLElement>(`${trigger.dataset.bsTarget} [data-code-slot]`);
  if (!trigger || !slot || slot.dataset.loaded) return;
  slot.dataset.loaded = "true";
  fetch(trigger.dataset.codeSrc!)
    .then((response) => (response.ok ? response.text() : Promise.reject(new Error(String(response.status)))))
    .then((html) => {
      slot.innerHTML = html;
      applySavedSyntax();
    })
    .catch(() => {
      delete slot.dataset.loaded;
      slot.textContent = "The code didn't load. Close this dialog and open it again.";
    });
});

// Iframe previews report their height.
window.addEventListener("message", (event) => {
  if (!event.data?.sbFrame) return;
  document.querySelectorAll<HTMLIFrameElement>(".docs-example-frame, [data-sb-frame]").forEach((frame) => {
    if (frame.contentWindow === event.source) frame.style.height = `${Math.ceil(event.data.height)}px`;
  });
});

document.querySelectorAll<HTMLIFrameElement>(".docs-example-frame").forEach((frame) => {
  frame.addEventListener("load", syncFrames);
  // A frame that finished before this script ran has already reported its height.
  const doc = frame.contentDocument;
  if (doc?.readyState === "complete" && doc.body?.childElementCount) frame.style.height = `${doc.documentElement.scrollHeight}px`;
});
syncFrames();
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", syncFrames);

// Quick jump: pick a page title from the datalist to navigate.
document.querySelectorAll<HTMLFormElement>("[data-jump]").forEach((form) => {
  const input = form.querySelector("input")!;
  const options = [...form.querySelectorAll<HTMLOptionElement>("option")];
  const go = () => {
    const match = options.find((o) => o.value.toLowerCase() === input.value.trim().toLowerCase());
    if (match?.dataset.href) location.href = match.dataset.href;
  };
  input.addEventListener("change", go);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    go();
  });
});

export {};

// Block viewer (/docs/blocks/): screen size and landscape on the preview, and the code panel.
function applyBlockViewer(viewer: HTMLElement) {
  const code = viewer.querySelector<HTMLButtonElement>("[data-block-code]");
  const showingCode = code?.getAttribute("aria-pressed") === "true";
  viewer.querySelectorAll<HTMLElement>("[data-block-panel]").forEach((panel) => {
    panel.hidden = showingCode ? panel.dataset.blockPanel !== "code" : panel.dataset.blockPanel !== "preview";
  });
  const width = viewer.querySelector<HTMLInputElement>("[data-block-width]:checked");
  const orient = viewer.querySelector<HTMLButtonElement>("[data-block-orient]");
  const sizes = viewer.querySelector<HTMLElement>(".block-viewer-dock .toggle-group");
  const landscape = width?.dataset.landscape;
  if (sizes) sizes.hidden = showingCode;
  if (orient) orient.hidden = showingCode || !landscape;
  const frame = viewer.querySelector<HTMLElement>(".block-viewer-frame");
  if (!frame || !width) return;
  const wide = orient?.getAttribute("aria-pressed") === "true" && landscape;
  frame.style.setProperty("--block-frame", wide ? landscape : width.value);
  if (width.value === "100%") frame.removeAttribute("data-narrow");
  else frame.setAttribute("data-narrow", "");
}

// "Download <block>.html": the page's source is already on the page, in its code block's copy button.
document.addEventListener("click", (event) => {
  const button = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-block-download]");
  const source = button?.closest(".block-viewer-framework")?.querySelector<HTMLElement>(".docs-code [data-copy]")?.dataset.copy;
  if (!button || source === undefined) return;
  const url = URL.createObjectURL(new Blob([source], { type: "text/html" }));
  const link = Object.assign(document.createElement("a"), { href: url, download: button.dataset.blockDownload });
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 0);
});

document.addEventListener("change", (event) => {
  const input = event.target as HTMLInputElement;
  const viewer = input.closest<HTMLElement>("[data-block-viewer]");
  if (!viewer || !input.matches("[data-block-width]")) return;
  applyBlockViewer(viewer);
});

document.addEventListener("click", (event) => {
  const button = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-block-code], [data-block-orient]");
  if (!button) return;
  const viewer = button.closest<HTMLElement>("[data-block-viewer]");
  if (!viewer) return;
  button.setAttribute("aria-pressed", button.getAttribute("aria-pressed") === "true" ? "false" : "true");
  applyBlockViewer(viewer);
});
