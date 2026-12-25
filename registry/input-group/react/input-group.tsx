import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const aligns = {
  "inline-start": "",
  "inline-end": "",
  "block-start": "input-group-text-block-start",
  "block-end": "input-group-text-block-end",
} as const;

function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="input-group" role="group" className={cn("input-group", className)} {...props} />;
}

type InputGroupAddonProps = React.ComponentProps<"div"> & {
  /** Where the addon sits, whatever its place in the markup: before or after the input, or on its own row above or below. */
  align?: keyof typeof aligns;
};

function InputGroupAddon({ className, align = "inline-start", ...props }: InputGroupAddonProps) {
  return (
    <div
      data-slot="input-group-addon"
      data-align={align}
      className={cn("input-group-text", aligns[align], className)}
      {...props}
    />
  );
}

const buttonSizes = {
  xs: "",
  sm: "",
  "icon-xs": "btn-icon",
  "icon-sm": "btn-icon",
} as const;

type InputGroupButtonProps = Omit<React.ComponentProps<typeof Button>, "size"> & {
  size?: keyof typeof buttonSizes;
};

/** A compact button for an addon: ghost by default, sized by data-size. */
function InputGroupButton({ className, type = "button", variant = "ghost", size = "xs", ...props }: InputGroupButtonProps) {
  return <Button type={type} data-size={size} variant={variant} className={cn(buttonSizes[size], className)} {...props} />;
}

/** Text and icons inside an addon. */
function InputGroupText({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="input-group-text" className={cn("input-group-label", className)} {...props} />;
}

function InputGroupInput(props: React.ComponentProps<"input">) {
  return <Input data-slot="input-group-control" {...props} />;
}

function InputGroupTextarea(props: React.ComponentProps<"textarea">) {
  return <Textarea data-slot="input-group-control" {...props} />;
}

export { InputGroup, InputGroupAddon, InputGroupButton, InputGroupText, InputGroupInput, InputGroupTextarea };
