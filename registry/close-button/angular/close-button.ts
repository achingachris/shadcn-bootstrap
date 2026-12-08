import { Directive, computed, input } from "@angular/core";

const sizes = {
  default: "",
  sm: "btn-close-sm",
} as const;

export type CloseButtonSize = keyof typeof sizes;

export function closeButtonVariants({ size = "default" }: { size?: CloseButtonSize } = {}) {
  return ["btn-close", sizes[size]].filter(Boolean).join(" ");
}

/**
 * <button sbCloseButton></button> or <button sbCloseButton size="sm" aria-label="Dismiss"></button>
 * The icon is drawn by the CSS, so the button has no content.
 * Add data-bs-dismiss="alert" (toast, dialog, drawer) to close the parent with Bootstrap's JS.
 */
@Directive({
  selector: "button[sbCloseButton]",
  host: {
    type: "button",
    "data-slot": "close-button",
    "[attr.aria-label]": "ariaLabel()",
    "[class]": "classes()",
  },
})
export class SbCloseButton {
  readonly size = input<CloseButtonSize>("default");
  readonly ariaLabel = input("Close", { alias: "aria-label" });
  protected readonly classes = computed(() => closeButtonVariants({ size: this.size() }));
}
