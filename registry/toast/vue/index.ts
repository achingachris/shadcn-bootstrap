export { default as Toaster } from "./Toaster.vue";
export { default as Toast } from "./Toast.vue";
export { default as ToastTitle } from "./ToastTitle.vue";
export { default as ToastDescription } from "./ToastDescription.vue";
export { default as ToastAction } from "./ToastAction.vue";
export { default as ToastClose } from "./ToastClose.vue";

export const toastVariants = {
  default: "",
  success: "theme-success",
  info: "theme-info",
  warning: "theme-warning",
  error: "theme-danger",
} as const;

export type ToastVariant = keyof typeof toastVariants;
export type ToasterPosition = "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right" | "static";

/**
 * A modal <dialog> is in the browser's top layer and makes the rest of the page inert, so a
 * toaster left in the page shows under it and can't be clicked. While a modal is open this moves
 * the element into it, and back to where it was when the modal closes.
 */
export function followModal(el: HTMLElement): () => void {
  const home = document.createComment("toaster");
  const sync = () => {
    const modals = document.querySelectorAll<HTMLDialogElement>("dialog:modal");
    const host = modals[modals.length - 1];
    if (host && !host.contains(el)) {
      if (!home.parentNode) el.before(home);
      host.append(el);
    } else if (!host && home.parentNode) {
      home.replaceWith(el);
    }
  };
  // showModal() and close() set and remove the dialog's `open` attribute.
  const observer = new MutationObserver(sync);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["open"], subtree: true });
  sync();
  return () => {
    observer.disconnect();
    if (home.parentNode) home.replaceWith(el);
  };
}
