import type { InjectionKey, Ref } from "vue";
import type { ToggleSize, ToggleVariant } from "@/components/ui/toggle";

export const toggleGroupKey: InjectionKey<{
  type: Readonly<Ref<"single" | "multiple">>;
  name: Readonly<Ref<string>>;
  variant: Readonly<Ref<ToggleVariant | undefined>>;
  size: Readonly<Ref<ToggleSize | undefined>>;
  disabled: Readonly<Ref<boolean | undefined>>;
  model: Ref<string | string[] | undefined>;
}> = Symbol("toggle-group");
