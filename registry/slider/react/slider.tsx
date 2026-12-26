"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type SliderProps = Omit<React.ComponentProps<"input">, "type" | "value" | "defaultValue" | "min" | "max" | "step"> & {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  /** Called with the new value as the thumb moves. */
  onValueChange?: (value: number) => void;
};

/** A single-thumb slider on a native range input. */
function Slider({
  className,
  style,
  value,
  defaultValue,
  min = 0,
  max = 100,
  step = 1,
  onValueChange,
  onChange,
  ref,
  ...props
}: SliderProps) {
  const [inner, setInner] = React.useState(defaultValue ?? min);
  const input = React.useRef<HTMLInputElement>(null);
  React.useImperativeHandle(ref, () => input.current as HTMLInputElement);
  const current = value ?? inner;
  const fill = max > min ? (current - min) / (max - min) : 0;

  // React keeps the value, so resetting the form has to put the first one back.
  const [initial] = React.useState(inner);
  React.useEffect(() => {
    let timeout: number | undefined;
    const onReset = (event: Event) => {
      if (event.target === input.current?.form) timeout = window.setTimeout(() => !event.defaultPrevented && setInner(initial));
    };
    document.addEventListener("reset", onReset);
    return () => {
      window.clearTimeout(timeout);
      document.removeEventListener("reset", onReset);
    };
  }, [initial]);

  return (
    <div
      data-slot="slider"
      className={cn("form-range", className)}
      style={{ "--bs-range-fill": fill, ...style } as React.CSSProperties}
    >
      <input
        ref={input}
        type="range"
        className="form-range-input"
        min={min}
        max={max}
        step={step}
        value={current}
        onChange={(event) => {
          onChange?.(event);
          const next = event.target.valueAsNumber;
          if (value === undefined) setInner(next);
          onValueChange?.(next);
        }}
        {...props}
      />
    </div>
  );
}

export { Slider };
