import { cn } from "@/lib/utils";

const variants = {
  default: "",
  outline: "chip-outline",
} as const;

export type ChipVariant = keyof typeof variants;

export function chipVariants({ variant = "default", class: className }: { variant?: ChipVariant; class?: string } = {}) {
  return cn("chip", variants[variant], className);
}
