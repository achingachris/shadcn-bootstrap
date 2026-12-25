// Lets Escape dismiss a Hover Card in plain HTML (WCAG 1.4.13, Content on Hover or Focus). The
// card opens with CSS alone; Escape sets data-dismissed on .hover-card, which hides it until the
// pointer comes back or focus moves in from outside. The React, Vue and Angular HoverCard do the
// same themselves. It's the snippet the Hover Card page tells plain-HTML users to add; the docs
// load it so the examples and previews work.
// Self-contained (no imports, no outer references): frameDoc() embeds it with toString().
export function installHoverCardHelper(doc: Document): void {
  const cardOf = (node: EventTarget | null) => (node instanceof Element ? node.closest(".hover-card") : null);
  doc.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    // A card opened by hover has no focus inside it, so look for open cards, not at the event's target.
    for (const card of doc.querySelectorAll(".hover-card:is(:hover, :focus-within)")) card.setAttribute("data-dismissed", "");
  });
  // Entering the card from outside, with the pointer or with focus, starts a new hover.
  const reset = (event: PointerEvent | FocusEvent) => {
    const card = cardOf(event.target);
    if (card && !card.contains(event.relatedTarget as Node | null)) card.removeAttribute("data-dismissed");
  };
  doc.addEventListener("pointerover", reset);
  doc.addEventListener("focusin", reset);
}
