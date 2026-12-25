import type { InjectionKey, Ref } from "vue";

export type SheetSide = "top" | "right" | "bottom" | "left";

// right/left map to Bootstrap's logical end/start, so they swap sides under dir="rtl".
export const sheetSides = { top: "offcanvas-top", right: "offcanvas-end", bottom: "offcanvas-bottom", left: "offcanvas-start" } as const;

// Sheet provides the id that links trigger, content, title and description.
export const sheetKey: InjectionKey<{ id: Readonly<Ref<string>> }> = Symbol("sheet");
