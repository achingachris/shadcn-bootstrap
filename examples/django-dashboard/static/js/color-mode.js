// Light, Dark or System. System removes data-bs-theme, so the page follows the operating system.
const root = document.documentElement;
const buttons = document.querySelectorAll("[data-mode]");

function show(mode) {
  for (const button of buttons) {
    const on = button.dataset.mode === mode;
    button.setAttribute("aria-pressed", String(on));
    button.className = `btn btn-sm ${on ? "btn-solid theme-secondary" : "btn-text"}`;
  }
}

for (const button of buttons) {
  button.addEventListener("click", () => {
    const { mode } = button.dataset;
    if (mode === "system") root.removeAttribute("data-bs-theme");
    else root.setAttribute("data-bs-theme", mode);
    try {
      if (mode === "system") localStorage.removeItem("color-mode");
      else localStorage.setItem("color-mode", mode);
    } catch {
      // No storage (a private window): the choice lasts for this page.
    }
    show(mode);
  });
}

show(root.getAttribute("data-bs-theme") ?? "system");
