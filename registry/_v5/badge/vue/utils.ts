import { cn } from "@/lib/utils";

const variants = {
  default: "text-bg-primary",
  secondary: "text-bg-secondary",
  destructive: "text-bg-danger",
  outline: "badge-outline",
} as const;

export type BadgeVariant = keyof typeof variants;

export function badgeVariants({ variant = "default", class: className }: { variant?: BadgeVariant; class?: string } = {}) {
  return cn("badge", variants[variant], className);
}
