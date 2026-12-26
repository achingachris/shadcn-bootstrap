// Left and right arrow keys of tabs in a right-to-left page, for plain HTML on Bootstrap 6 and 5.3.
// Bootstrap's ArrowRight is always the next tab, which is the one on the left there. This hands it the
// other arrow. The React component does the same itself. It's the snippet the Tabs page tells
// plain-HTML users to add; the docs load it so the examples and previews work.
// Self-contained (no imports, no outer references): frameDoc() embeds it with toString().
export function installTabsHelper(doc: Document): void {
  // On the way down, so before Bootstrap's own listener on the tab.
  doc.addEventListener("keydown", (event) => {
    // The event sent below isn't trusted, so it isn't swapped back.
    if (!["ArrowLeft", "ArrowRight"].includes(event.key) || !event.isTrusted || event.defaultPrevented) return;
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const tab = (event.target as Element).closest('[data-bs-toggle="tab"], [data-bs-toggle="pill"]');
    const list = tab?.closest('[role="tablist"], .nav');
    if (!tab || !list || list.getAttribute("aria-orientation") === "vertical" || getComputedStyle(list).direction !== "rtl") return;
    event.preventDefault();
    event.stopPropagation();
    tab.dispatchEvent(new KeyboardEvent("keydown", { key: event.key === "ArrowLeft" ? "ArrowRight" : "ArrowLeft", cancelable: true }));
  }, true);
}
