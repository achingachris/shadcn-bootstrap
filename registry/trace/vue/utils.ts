import { cn } from "@/lib/utils";

const statuses = {
  running: "trace-line-running",
  error: "trace-line-error",
  pending: "trace-line-pending",
} as const;

export type TraceLineStatus = keyof typeof statuses;

export function traceLineVariants({
  status,
  class: className,
}: { status?: TraceLineStatus; class?: string } = {}) {
  return cn("trace-line", status && statuses[status], className);
}
