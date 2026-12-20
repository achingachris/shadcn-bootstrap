import { inject, type InjectionKey, type Ref } from "vue";
import { cn } from "@/lib/utils";

export type SidebarContext = {
  /** id of the Sidebar's <dialog>, the drawer the mobile trigger opens. */
  id: string;
  state: Readonly<Ref<"expanded" | "collapsed">>;
  open: Ref<boolean | undefined>;
  setOpen: (open: boolean) => void;
  toggleSidebar: () => void;
};

export const sidebarKey: InjectionKey<SidebarContext> = Symbol("sidebar");

export function useSidebar() {
  const context = inject(sidebarKey, null);
  if (!context) throw new Error("useSidebar must be used within a SidebarProvider.");
  return context;
}

export function sidebarMenuButtonVariants({
  variant = "default",
  size = "default",
  class: className,
}: { variant?: "default" | "outline"; size?: "default" | "sm" | "lg"; class?: string } = {}) {
  return cn(
    "sidebar-menu-button",
    variant === "outline" && "sidebar-menu-button-outline",
    size === "sm" && "sidebar-menu-button-sm",
    size === "lg" && "sidebar-menu-button-lg",
    className,
  );
}
