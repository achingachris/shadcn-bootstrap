import { cn } from "@/lib/utils";

export { default as CloseButton } from "./CloseButton.vue";

const sizes = {
  default: "",
  sm: "btn-close-sm",
} as const;

export type CloseButtonSize = keyof typeof sizes;

export function closeButtonVariants({ size = "default", class: className }: { size?: CloseButtonSize; class?: string } = {}) {
  return cn("btn-close", sizes[size], className);
}
