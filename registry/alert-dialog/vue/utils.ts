import type { InjectionKey, Ref } from "vue";

// AlertDialog provides the id that links trigger, content, title and description.
export const alertDialogKey: InjectionKey<{ id: Readonly<Ref<string>> }> = Symbol("alert-dialog");
