<script setup lang="ts">
import { computed, inject, provide, toRef } from "vue";
import { stepperItemKey, stepperKey, type StepperState } from "./utils";

const props = defineProps<{ step: number }>();
const stepper = inject(stepperKey, null);
const state = computed<StepperState>(() => {
  const value = stepper?.value.value;
  return value == null || props.step > value ? "inactive" : props.step < value ? "complete" : "active";
});
provide(stepperItemKey, { step: toRef(() => props.step), state });
</script>

<template>
  <li
    data-slot="stepper-item"
    :data-state="state"
    :aria-current="state === 'active' ? 'step' : undefined"
    :class="['stepper-item', { active: state !== 'inactive' }]"
  >
    <slot />
  </li>
</template>
