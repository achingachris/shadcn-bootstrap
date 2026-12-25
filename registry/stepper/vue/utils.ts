import type { InjectionKey, Ref } from "vue";

export type StepperState = "complete" | "active" | "inactive";

export const stepperKey: InjectionKey<{ value: Readonly<Ref<number | undefined>> }> = Symbol("stepper");

export const stepperItemKey: InjectionKey<{
  step: Readonly<Ref<number>>;
  state: Readonly<Ref<StepperState>>;
}> = Symbol("stepper-item");
