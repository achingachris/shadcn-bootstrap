import type { InjectionKey, Ref } from "vue";

export const tabsKey: InjectionKey<{
  baseId: string;
  model: Ref<string | undefined>;
  orientation: Readonly<Ref<"horizontal" | "vertical">>;
}> = Symbol("tabs");

// Values become part of element ids that Bootstrap looks up with querySelector.
export const idPart = (value: string) => value.replace(/[^\w-]/g, "_");
