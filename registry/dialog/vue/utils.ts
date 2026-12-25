import type { InjectionKey, Ref } from "vue";

// Dialog provides the id that links trigger, content, title and description.
export const dialogKey: InjectionKey<{ id: Readonly<Ref<string>> }> = Symbol("dialog");
