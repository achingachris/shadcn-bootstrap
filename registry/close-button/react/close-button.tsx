import * as React from "react";
import { cn } from "@/lib/utils";

const sizes = {
  default: "",
  sm: "btn-close-sm",
} as const;

export type CloseButtonSize = keyof typeof sizes;

export function closeButtonVariants({ size = "default", className }: { size?: CloseButtonSize; className?: string } = {}) {
  return cn("btn-close", sizes[size], className);
}

type CloseButtonProps = React.ComponentProps<"button"> & {
  size?: CloseButtonSize;
};

/**
 * A ghost icon button with an X. The icon is drawn by the CSS, so the button has no children.
 * Add data-bs-dismiss="alert" (toast, dialog, drawer) to close the parent with Bootstrap's JS.
 */
function CloseButton({ className, size, type = "button", "aria-label": ariaLabel = "Close", ...props }: CloseButtonProps) {
  return (
    <button
      type={type}
      data-slot="close-button"
      aria-label={ariaLabel}
      className={closeButtonVariants({ size, className })}
      {...props}
    />
  );
}

export { CloseButton };
