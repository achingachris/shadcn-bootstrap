import { Component, DestroyRef, Directive, ElementRef, afterNextRender, computed, inject, input } from "@angular/core";
import { buttonVariants } from "./button";

/**
 * <sb-toaster position="bottom-right">
 *   <sb-toast variant="success">
 *     <sb-toast-title>Event has been created</sb-toast-title>
 *     <sb-toast-description>Sunday, December 03, 2023 at 9:00 AM</sb-toast-description>
 *     <button sbToastAction>Undo</button>
 *     <button sbToastClose></button>
 *   </sb-toast>
 * </sb-toaster>
 * Sonner's look on Bootstrap's .toast. Bootstrap's JS hides a toast from data-bs-dismiss="toast"
 * and shows one with Toast.getOrCreateInstance(element).show().
 */
/**
 * A modal <dialog> is in the browser's top layer and makes the rest of the page inert, so a
 * toaster left in the page shows under it and can't be clicked. While a modal is open this moves
 * the element into it, and back to where it was when the modal closes. It leaves as soon as the
 * close starts (Bootstrap adds .hiding while the dialog animates out, fading what is inside), and
 * comes back if the dialog is removed from the page while still open.
 */
function followModal(el: HTMLElement): () => void {
  const home = document.createComment("toaster");
  const sync = () => {
    const modals = Array.from(document.querySelectorAll<HTMLDialogElement>("dialog:modal")).filter(
      (dialog) => !dialog.classList.contains("hiding"),
    );
    const host = modals[modals.length - 1];
    if (host) {
      if (host.contains(el)) return;
      if (!home.parentNode) el.before(home);
      host.append(el);
    } else if (home.parentNode) {
      home.replaceWith(el);
    }
  };
  // showModal() and close() set and remove a dialog's `open` attribute and Bootstrap toggles its
  // .hiding class. Removing an open dialog (an unmount) changes neither, but takes the toaster out
  // of the document with it.
  const observer = new MutationObserver((records) => {
    if (records.some((r) => (r.type === "childList" ? !el.isConnected : r.target instanceof HTMLDialogElement))) sync();
  });
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["open", "class"], childList: true, subtree: true });
  sync();
  return () => {
    observer.disconnect();
    if (home.parentNode) home.replaceWith(el);
  };
}

export type ToasterPosition = "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right" | "static";

@Component({
  selector: "sb-toaster",
  host: {
    class: "toast-container",
    role: "region",
    "aria-label": "Notifications",
    "aria-live": "polite",
    "aria-relevant": "additions text",
    "data-slot": "toaster",
    "[attr.data-position]": "position() === 'static' ? null : position()",
    "[class.toast-container-stacked]": "!expand()",
  },
  template: "<ng-content />",
})
export class SbToaster {
  /** Pins the toaster to the viewport like Sonner; "static" keeps it in the page flow. */
  readonly position = input<ToasterPosition>("bottom-right");
  /** Always show every toast; otherwise they stack and fan out on hover (Sonner's default). */
  readonly expand = input(false);

  constructor() {
    const el: HTMLElement = inject(ElementRef).nativeElement;
    let stop: (() => void) | undefined;
    // In the browser only, and not for a static toaster, which stays in the page flow.
    afterNextRender(() => {
      if (this.position() !== "static") stop = followModal(el);
    });
    inject(DestroyRef).onDestroy(() => stop?.());
  }
}

const variants = {
  default: "",
  success: "theme-success",
  info: "theme-info",
  warning: "theme-warning",
  error: "theme-danger",
} as const;

export type ToastVariant = keyof typeof variants;

@Component({
  selector: "sb-toast",
  // Announced through the toaster's live region, so it has no live attributes of its own.
  host: { "data-slot": "toast", "[class]": "classes()" },
  template: "<ng-content />",
})
export class SbToast {
  /** Sonner's richColors for each type. */
  readonly variant = input<ToastVariant>("default");
  /** Rendered shown (Bootstrap's .show). */
  readonly open = input(true);
  protected readonly classes = computed(() => ["toast", this.open() ? "show" : "", variants[this.variant()]].filter(Boolean).join(" "));
}

@Component({ selector: "sb-toast-title", host: { class: "toast-title", "data-slot": "toast-title" }, template: "<ng-content />" })
export class SbToastTitle {}

@Component({ selector: "sb-toast-description", host: { class: "toast-description", "data-slot": "toast-description" }, template: "<ng-content />" })
export class SbToastDescription {}

/** Sonner's action button. Closes the toast after its click handler. */
@Directive({
  selector: "button[sbToastAction]",
  host: { type: "button", "data-slot": "toast-action", "data-bs-dismiss": "toast", "[class]": "classes" },
})
export class SbToastAction {
  protected readonly classes = `${buttonVariants({ size: "sm" })} toast-action`;
}

@Component({
  selector: "button[sbToastClose]",
  host: { type: "button", "data-slot": "toast-close", "data-bs-dismiss": "toast", "aria-label": "Close", class: "toast-close" },
  template: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>`,
})
export class SbToastClose {}

export const SbToastImports = [SbToaster, SbToast, SbToastTitle, SbToastDescription, SbToastAction, SbToastClose] as const;
