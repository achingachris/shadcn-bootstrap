import { cn } from "@/lib/utils";

const aligns = {
  start: "",
  end: "message-end",
} as const;

export type MessageAlign = keyof typeof aligns;

export function messageVariants({
  align = "start",
  class: className,
}: { align?: MessageAlign; class?: string } = {}) {
  return cn("message", aligns[align], className);
}
