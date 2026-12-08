import * as React from "react";
import { cn } from "@/lib/utils";

type FloatingLabelProps = React.ComponentProps<"div"> & {
  /** Keep the label floated and the placeholder visible, even when the field is empty. */
  alwaysFloat?: boolean;
};

/**
 * <FloatingLabel>
 *   <label htmlFor="email">Email</label>
 *   <Input id="email" type="email" placeholder="name@example.com" />
 * </FloatingLabel>
 * The label comes first (screen readers read it before the value), then one Input, Textarea or
 * NativeSelect. Inputs need a non-empty placeholder: the CSS floats the label with :placeholder-shown.
 */
function FloatingLabel({ className, alwaysFloat, ...props }: FloatingLabelProps) {
  return (
    <div
      data-slot="floating-label"
      className={cn("form-floating", alwaysFloat && "form-floating-always", className)}
      {...props}
    />
  );
}

export { FloatingLabel };
