"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type RadioGroupContextValue = {
  name: string;
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  onValueChange?: (value: string) => void;
};

const RadioGroupContext = React.createContext<RadioGroupContextValue | null>(null);

type RadioGroupProps = Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> & {
  /** Shared by every item. Generated when omitted. */
  name?: string;
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  onValueChange?: (value: string) => void;
};

function RadioGroup({ className, name, value, defaultValue, disabled, onValueChange, ...props }: RadioGroupProps) {
  const id = React.useId();
  return (
    <RadioGroupContext value={{ name: name ?? id, value, defaultValue, disabled, onValueChange }}>
      <div data-slot="radio-group" role="radiogroup" className={cn("radio-group", className)} {...props} />
    </RadioGroupContext>
  );
}

type RadioGroupItemProps = Omit<React.ComponentProps<"input">, "type" | "value"> & { value: string };

function RadioGroupItem({ className, value, onChange, disabled, ...props }: RadioGroupItemProps) {
  const group = React.useContext(RadioGroupContext);
  const controlled = group?.value !== undefined;
  return (
    <input
      type="radio"
      data-slot="radio-group-item"
      className={cn("radio", className)}
      name={group?.name}
      value={value}
      disabled={disabled ?? group?.disabled}
      {...(controlled
        ? { checked: group.value === value }
        : group?.defaultValue !== undefined && { defaultChecked: group.defaultValue === value })}
      onChange={(event) => {
        onChange?.(event);
        if (event.target.checked) group?.onValueChange?.(value);
      }}
      {...props}
    />
  );
}

export { RadioGroup, RadioGroupItem };
