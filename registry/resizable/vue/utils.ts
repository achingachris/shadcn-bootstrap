import type { ComputedRef, InjectionKey } from "vue";

/** Provided by ResizablePanelGroup so a handle can default its aria-orientation. */
export const resizableDirectionKey: InjectionKey<ComputedRef<"horizontal" | "vertical">> = Symbol("resizable-direction");
