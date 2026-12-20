import type { InjectionKey } from "vue";
import { cn } from "@/lib/utils";

/** Provided by ItemGroup (role="list") so Items render role="listitem". */
export const itemGroupKey: InjectionKey<boolean> = Symbol("item-group");

const variants = {
  default: "",
  outline: "item-outline",
  muted: "item-muted",
} as const;

const sizes = {
  default: "",
  sm: "item-sm",
} as const;

const mediaVariants = {
  default: "",
  icon: "item-media-icon",
  image: "item-media-image",
} as const;

export type ItemVariant = keyof typeof variants;
export type ItemSize = keyof typeof sizes;
export type ItemMediaVariant = keyof typeof mediaVariants;

export function itemVariants({
  variant = "default",
  size = "default",
  class: className,
}: { variant?: ItemVariant; size?: ItemSize; class?: string } = {}) {
  return cn("item", variants[variant], sizes[size], className);
}

export function itemMediaVariants({ variant = "default", class: className }: { variant?: ItemMediaVariant; class?: string } = {}) {
  return cn("item-media", mediaVariants[variant], className);
}
