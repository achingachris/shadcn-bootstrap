// Makes a Code Block's copy button work in plain HTML. The button only carries
// data-code-block-copy (the React, Vue and Angular parts leave the click to your own handler),
// so this one delegated listener writes the text to the clipboard: the attribute's value when
// it has one, else the code of the button's .code-block. It briefly swaps the icon for a check.
// Self-contained (no imports, no outer references): frameDoc() embeds it with toString().
export function installCodeBlockCopyHelper(doc: Document): void {
  const check =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  doc.addEventListener("click", (event) => {
    const button = (event.target as Element | null)?.closest<HTMLElement>("[data-code-block-copy]");
    if (!button) return;
    const block = button.closest(".code-block");
    const lines = block?.querySelectorAll(".code-block-line");
    const text =
      button.getAttribute("data-code-block-copy") ||
      (lines && lines.length
        ? Array.from(lines, (line) => line.textContent ?? "").join("\n")
        : (block?.querySelector(".code-block-code")?.textContent ?? "").trim());
    const done = () => {
      if (button.dataset.copied) return;
      button.dataset.copied = "true";
      const icon = button.innerHTML;
      const label = button.getAttribute("aria-label");
      button.innerHTML = check;
      button.setAttribute("aria-label", "Copied");
      setTimeout(() => {
        button.innerHTML = icon;
        if (label) button.setAttribute("aria-label", label);
        delete button.dataset.copied;
      }, 1500);
    };
    const view = doc.defaultView;
    const fallback = () => {
      const area = doc.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      doc.body.appendChild(area);
      area.select();
      try {
        if (doc.execCommand("copy")) done();
      } catch {}
      area.remove();
    };
    if (view?.navigator.clipboard) view.navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
  });
}
