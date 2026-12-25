import { inject, type InjectionKey } from "vue";

export type NavbarContext = {
  /** id of NavbarContent's <dialog>, the drawer NavbarToggle opens. */
  id: string;
};

export const navbarKey: InjectionKey<NavbarContext> = Symbol("navbar");

export function useNavbar() {
  const context = inject(navbarKey, null);
  if (!context) throw new Error("Navbar parts must be used within a <Navbar />.");
  return context;
}

export type NavbarExpand = "sm" | "md" | "lg" | "xl" | "2xl" | "always" | "never";

export function navbarExpandClass(expand: NavbarExpand) {
  if (expand === "always") return "navbar-expand";
  if (expand === "never") return null;
  return `${expand}:navbar-expand`;
}
