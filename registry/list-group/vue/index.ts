import { cn } from "@/lib/utils";

export { default as ListGroup } from "./ListGroup.vue";
export { default as ListGroupItem } from "./ListGroupItem.vue";

const variants = {
  default: "",
  flush: "list-group-flush",
} as const;

const orientations = {
  vertical: "",
  horizontal: "list-group-horizontal",
} as const;

export type ListGroupVariant = keyof typeof variants;
export type ListGroupOrientation = keyof typeof orientations;

export function listGroupVariants({
  variant = "default",
  orientation = "vertical",
  numbered = false,
  class: className,
}: { variant?: ListGroupVariant; orientation?: ListGroupOrientation; numbered?: boolean; class?: string } = {}) {
  return cn("list-group", variants[variant], orientations[orientation], numbered && "list-group-numbered", className);
}

export function listGroupItemVariants({
  action = false,
  active = false,
  disabled = false,
  class: className,
}: { action?: boolean; active?: boolean; disabled?: boolean; class?: string } = {}) {
  return cn("list-group-item", action && "list-group-item-action", active && "active", disabled && "disabled", className);
}
