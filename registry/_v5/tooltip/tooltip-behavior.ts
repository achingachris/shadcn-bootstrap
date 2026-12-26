import type { Tooltip as BootstrapTooltip } from "bootstrap";

// Bootstrap 5 doesn't create tooltips from data-bs-toggle="tooltip" by itself. This does, for one
// trigger, keeps the text in step with data-bs-title, and lets Escape hide the tooltip.

/** Call it on the trigger, on the client. Returns the cleanup. */
export function connectTooltip(trigger: HTMLElement): () => void {
  const title = () => trigger.getAttribute("data-bs-title") ?? "";
  let tooltip: BootstrapTooltip | undefined;
  let disconnected = false;
  const observer = new MutationObserver(() => tooltip?.setContent({ ".tooltip-inner": title() }));

  // Escape hides it while the pointer and focus stay where they are (WCAG 1.4.13), and nothing else:
  // on window, so a dialog around the trigger stays open.
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || !isShown()) return;
    event.preventDefault();
    event.stopPropagation();
    tooltip?.hide();
  };
  const isShown = () => document.getElementById(trigger.getAttribute("aria-describedby") ?? "")?.matches(".tooltip.show");
  window.addEventListener("keydown", onKeyDown, true);

  void import("bootstrap").then(({ Tooltip }) => {
    if (disconnected) return;
    // A native popover is in the browser's top layer, so a tooltip in <body> would show under it.
    tooltip = new Tooltip(trigger, { title, container: trigger.closest<HTMLElement>("[popover]") ?? document.body });
    observer.observe(trigger, { attributeFilter: ["data-bs-title"] });
  });

  return () => {
    disconnected = true;
    observer.disconnect();
    window.removeEventListener("keydown", onKeyDown, true);
    const tip = document.getElementById(trigger.getAttribute("aria-describedby") ?? "");
    if (!tip?.matches(".tooltip")) {
      tooltip?.dispose();
      return;
    }
    // Bootstrap still reads the instance when a running fade ends, so dispose of it after that.
    tip.remove();
    setTimeout(() => tooltip?.dispose(), 300);
  };
}
