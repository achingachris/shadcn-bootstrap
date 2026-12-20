import { cn } from "@/lib/utils";

/** The trigger's look, for a top-level NavigationMenuLink: <NavigationMenuLink :class="navigationMenuTriggerStyle()">. */
export function navigationMenuTriggerStyle({ class: className }: { class?: string } = {}) {
  return cn("navigation-menu-trigger", className);
}
