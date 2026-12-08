"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type StepperState = "complete" | "active" | "inactive";

const StepperContext = React.createContext<{ value?: number }>({});
const StepperItemContext = React.createContext<{ step: number; state: StepperState } | null>(null);

type StepperProps = React.ComponentProps<"ol"> & {
  orientation?: "vertical" | "horizontal";
  /** The current step (1-based). Earlier steps are complete; past the last step, all are. */
  value?: number;
};

/**
 * <Stepper value={2} orientation="horizontal">
 *   <StepperItem step={1}>
 *     <StepperIndicator />
 *     <div>
 *       <StepperTitle>Account</StepperTitle>
 *       <StepperDescription>Create your login</StepperDescription>
 *     </div>
 *   </StepperItem>
 *   …
 * </Stepper>
 * Display only: move `value` yourself. The separators are drawn between items by the CSS.
 * Responsive: orientation="vertical" plus className="md:stepper-horizontal" inside a .contains-inline parent.
 */
function Stepper({ className, orientation = "vertical", value, ...props }: StepperProps) {
  return (
    <StepperContext value={{ value }}>
      <ol
        data-slot="stepper"
        data-orientation={orientation}
        className={cn("stepper", orientation === "horizontal" && "stepper-horizontal", className)}
        {...props}
      />
    </StepperContext>
  );
}

function StepperItem({ className, step, ...props }: React.ComponentProps<"li"> & { step: number }) {
  const { value } = React.useContext(StepperContext);
  const state: StepperState = value == null || step > value ? "inactive" : step < value ? "complete" : "active";
  return (
    <StepperItemContext value={{ step, state }}>
      <li
        data-slot="stepper-item"
        data-state={state}
        aria-current={state === "active" ? "step" : undefined}
        className={cn("stepper-item", state !== "inactive" && "active", className)}
        {...props}
      />
    </StepperItemContext>
  );
}

/** The step number, or a check once the step is complete. Children replace both (an icon). */
function StepperIndicator({ className, children, ...props }: React.ComponentProps<"span">) {
  const item = React.useContext(StepperItemContext);
  return (
    <span data-slot="stepper-indicator" aria-hidden="true" className={cn("stepper-indicator", className)} {...props}>
      {children ??
        (item?.state === "complete" ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        ) : (
          item?.step
        ))}
    </span>
  );
}

function StepperTitle({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="stepper-title" className={cn("stepper-title", className)} {...props} />;
}

function StepperDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="stepper-description" className={cn("stepper-description", className)} {...props} />;
}

export { Stepper, StepperItem, StepperIndicator, StepperTitle, StepperDescription };
