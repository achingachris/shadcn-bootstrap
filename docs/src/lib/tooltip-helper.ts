// Lets Escape hide a tooltip in plain HTML on Bootstrap 5.3 (WCAG 1.4.13, Content on Hover or
// Focus); it comes back on the next hover or focus. The React Tooltip does the same itself
// (tooltip-behavior.ts), and so does Bootstrap 6. It's the snippet the 5.3 Tooltip page tells
// plain-HTML users to add; the 5.3 previews load it so the examples work.
// Self-contained (no imports, no outer references): frameDocV5() embeds it with toString().
export function installTooltipHelper(doc: Document): void {
  // On window, so it runs first and a dialog around the tooltip stays open.
  doc.defaultView!.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const { bootstrap } = doc.defaultView as unknown as { bootstrap?: typeof import("bootstrap") };
    for (const tip of doc.querySelectorAll(".tooltip.show")) {
      const trigger = doc.querySelector(`[aria-describedby="${tip.id}"]`);
      const tooltip = trigger && bootstrap?.Tooltip.getInstance(trigger);
      if (!tooltip) continue;
      event.preventDefault();
      event.stopPropagation();
      tooltip.hide();
    }
  }, true);
}
