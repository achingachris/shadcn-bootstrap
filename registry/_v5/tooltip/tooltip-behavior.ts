import type { Tooltip as BootstrapTooltip } from "bootstrap";

// Bootstrap 5 doesn't create tooltips from data-bs-toggle="tooltip" by itself. This does, for one
// trigger, and keeps the text in step with data-bs-title.

/** Call it on the trigger, on the client. Returns the cleanup. */
export function connectTooltip(trigger: HTMLElement): () => void {
  const title = () => trigger.getAttribute("data-bs-title") ?? "";
  let tooltip: BootstrapTooltip | undefined;
  let disconnected = false;
  const observer = new MutationObserver(() => tooltip?.setContent({ ".tooltip-inner": title() }));

  void import("bootstrap").then(({ Tooltip }) => {
    if (disconnected) return;
    // A native popover is in the browser's top layer, so a tooltip in <body> would show under it.
    tooltip = new Tooltip(trigger, { title, container: trigger.closest<HTMLElement>("[popover]") ?? document.body });
    observer.observe(trigger, { attributeFilter: ["data-bs-title"] });
  });

  return () => {
    disconnected = true;
    observer.disconnect();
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
