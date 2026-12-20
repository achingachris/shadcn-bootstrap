import type { InjectionKey, Ref } from "vue";

export const dropdownMenuRadioGroupKey: InjectionKey<{ model: Ref<string | undefined> }> = Symbol("dropdown-menu-radio-group");
