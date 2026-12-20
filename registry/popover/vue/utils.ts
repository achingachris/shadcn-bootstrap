import type { InjectionKey } from "vue";

/** The id that ties PopoverTrigger (popovertarget) to PopoverContent. */
export const popoverKey: InjectionKey<string> = Symbol("popover");
