import type { InjectionKey, Ref } from "vue";

export type DrawerDirection = "top" | "bottom" | "left" | "right";

// left/right map to Bootstrap's logical start/end, so they swap sides under dir="rtl".
export const drawerPlacements = { top: "offcanvas-top", bottom: "offcanvas-bottom", left: "offcanvas-start", right: "offcanvas-end" } as const;

// Drawer provides the id that links trigger, content, title and description, and the direction.
export const drawerKey: InjectionKey<{ id: Readonly<Ref<string>>; direction: Readonly<Ref<DrawerDirection>> }> = Symbol("drawer");
