import * as React from "react";

// Bootstrap's JS builds the tooltip from the trigger's data-bs-* attributes when it is first
// hovered or focused. <Tooltip> reads <TooltipContent>'s text and side and puts them on
// <TooltipTrigger>, so both must be direct children of <Tooltip>. The content is plain text.

type Side = "top" | "right" | "bottom" | "left";

/** Kept for shadcn compatibility; Bootstrap needs no provider. */
function TooltipProvider({ children }: { children?: React.ReactNode }) {
  return <>{children}</>;
}

function textOf(node: React.ReactNode): string {
  if (node === null || node === undefined || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

type TooltipProps = {
  children?: React.ReactNode;
  /** ms before the tooltip opens and closes (default 0). */
  delayDuration?: number;
};

function Tooltip({ children, delayDuration }: TooltipProps) {
  const parts = React.Children.toArray(children);
  const content = parts.find(
    (child): child is React.ReactElement<TooltipContentProps> => React.isValidElement(child) && child.type === TooltipContent,
  );
  return parts.map((child) => {
    if (child === content) return null;
    if (!content || !React.isValidElement(child) || child.type !== TooltipTrigger) return child;
    const { children: text, side, sideOffset, className } = content.props;
    return React.cloneElement(child, {
      "data-bs-title": textOf(text),
      "data-bs-placement": side === "top" ? undefined : side,
      "data-bs-offset": sideOffset === undefined ? undefined : `0,${sideOffset}`,
      "data-bs-delay": delayDuration,
      "data-bs-custom-class": className,
    } as React.Attributes);
  });
}

type TooltipTriggerProps = React.ComponentProps<"button"> & {
  /** Render the single child element (e.g. a <Button>) as the trigger instead of a <button>. */
  asChild?: boolean;
};

function TooltipTrigger({ asChild = false, children, ...props }: TooltipTriggerProps) {
  const attrs = { "data-slot": "tooltip-trigger", "data-bs-toggle": "tooltip", ...props };
  if (asChild && React.isValidElement(children)) return React.cloneElement(children, attrs as React.Attributes);
  return (
    <button type="button" {...attrs}>
      {children}
    </button>
  );
}

type TooltipContentProps = {
  children?: React.ReactNode;
  /** Bootstrap placement (default top). */
  side?: Side;
  /** Gap to the trigger in px (Bootstrap's default is 6, arrow included). */
  sideOffset?: number;
  /** Extra classes for the tooltip element (Bootstrap's customClass). */
  className?: string;
};

/** Renders nothing itself: Bootstrap draws the tooltip from <Tooltip>'s trigger. */
function TooltipContent(_props: TooltipContentProps) {
  return null;
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };
