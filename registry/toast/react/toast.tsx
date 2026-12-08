"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

// Sonner's look on Bootstrap's .toast. These components render the markup; Bootstrap's JS
// hides a toast from data-bs-dismiss="toast" and shows one with
// Toast.getOrCreateInstance(element).show() (autohide after data-bs-delay, default 5000ms).

const positions = ["top-left", "top-center", "top-right", "bottom-left", "bottom-center", "bottom-right"] as const;

type ToasterProps = React.ComponentProps<"section"> & {
  /** Pins the toaster to the viewport like Sonner; "static" keeps it in the page flow. */
  position?: (typeof positions)[number] | "static";
  /** Always show every toast; otherwise they stack and fan out on hover (Sonner's default). */
  expand?: boolean;
};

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

function Toaster({ className, position = "bottom-right", expand = false, ...props }: ToasterProps) {
  // A pinned toaster renders into an element of its own at the end of <body>, which followModal()
  // can move without React losing track of it. A static one stays where it is written.
  const pinned = position !== "static";
  const [mount, setMount] = React.useState<HTMLElement | null>(null);
  React.useEffect(() => {
    if (!pinned) return;
    const el = document.createElement("div");
    el.style.display = "contents";
    document.body.append(el);
    setMount(el);
    const stop = followModal(el);
    return () => {
      stop();
      el.remove();
      setMount(null);
    };
  }, [pinned]);

  const toaster = (
    <section
      data-slot="toaster"
      aria-label="Notifications"
      aria-live="polite"
      aria-relevant="additions text"
      data-position={position === "static" ? undefined : position}
      className={cn("toast-container", !expand && "toast-container-stacked", className)}
      {...props}
    />
  );
  if (!pinned) return toaster;
  return mount ? createPortal(toaster, mount) : null;
}

const variants = {
  default: "",
  success: "theme-success",
  info: "theme-info",
  warning: "theme-warning",
  error: "theme-danger",
} as const;

export type ToastVariant = keyof typeof variants;

type ToastProps = React.ComponentProps<"div"> & {
  /** Sonner's richColors for each type. */
  variant?: ToastVariant;
  /** Rendered shown (Bootstrap's .show). */
  open?: boolean;
};

/** Announced through the Toaster's live region, so it has no live attributes of its own. */
function Toast({ className, variant = "default", open = true, ...props }: ToastProps) {
  return (
    <div
      data-slot="toast"
      className={cn("toast", open && "show", variants[variant], className)}
      {...props}
    />
  );
}

function ToastTitle({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="toast-title" className={cn("toast-title", className)} {...props} />;
}

function ToastDescription({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="toast-description" className={cn("toast-description", className)} {...props} />;
}

/** Sonner's action button. Closes the toast after its onClick. */
function ToastAction({ className, ...props }: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      data-slot="toast-action"
      data-bs-dismiss="toast"
      className={buttonVariants({ size: "sm", className: cn("toast-action", className) })}
      {...props}
    />
  );
}

function ToastClose({ className, ...props }: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      data-slot="toast-close"
      data-bs-dismiss="toast"
      aria-label="Close"
      className={cn("toast-close", className)}
      {...props}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </svg>
    </button>
  );
}

export { Toaster, Toast, ToastTitle, ToastDescription, ToastAction, ToastClose };
