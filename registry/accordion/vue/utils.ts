import type { InjectionKey, Ref } from "vue";

export const accordionKey: InjectionKey<{
  type: Readonly<Ref<"single" | "multiple">>;
  name: string;
  model: Ref<string | string[] | undefined>;
}> = Symbol("accordion");

export const accordionItemKey: InjectionKey<{ disabled: Readonly<Ref<boolean | undefined>> }> = Symbol("accordion-item");
