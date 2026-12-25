import type { InjectionKey, Ref } from "vue";

export const collapsibleKey: InjectionKey<{
  contentId: string;
  open: Readonly<Ref<boolean>>;
  disabled: Readonly<Ref<boolean | undefined>>;
}> = Symbol("collapsible");
