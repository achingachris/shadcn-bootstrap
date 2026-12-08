import type { InjectionKey, Ref } from "vue";

export type StepperState = "complete" | "active" | "inactive";

export const stepperKey: InjectionKey<{ value: Readonly<Ref<number | undefined>> }> = Symbol("stepper");

export const stepperItemKey: InjectionKey<{
  step: Readonly<Ref<number>>;
  state: Readonly<Ref<StepperState>>;
}> = Symbol("stepper-item");

export { default as Stepper } from "./Stepper.vue";
export { default as StepperItem } from "./StepperItem.vue";
export { default as StepperIndicator } from "./StepperIndicator.vue";
export { default as StepperTitle } from "./StepperTitle.vue";
export { default as StepperDescription } from "./StepperDescription.vue";
