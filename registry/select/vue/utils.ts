import type { InjectionKey, Ref } from "vue";

export const selectKey: InjectionKey<{
  model: Ref<string | undefined>;
  label: Readonly<Ref<string | undefined>>;
  disabled: Readonly<Ref<boolean | undefined>>;
  contentId: string;
}> = Symbol("select");

export const selectGroupKey: InjectionKey<string> = Symbol("select-group");
