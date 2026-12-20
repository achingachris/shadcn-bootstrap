<script setup lang="ts">
import { provide, toRef } from "vue";
import { stepperKey } from "./utils";

// value: the current step (1-based). Earlier steps are complete; past the last step, all are.
// Display only: move `value` yourself. The separators are drawn between items by the CSS.
// Responsive: orientation="vertical" plus class="md:stepper-horizontal" inside a .contains-inline parent.
const props = withDefaults(defineProps<{ orientation?: "vertical" | "horizontal"; value?: number }>(), {
  orientation: "vertical",
  value: undefined,
});
provide(stepperKey, { value: toRef(() => props.value) });
</script>

<template>
  <ol
    data-slot="stepper"
    :data-orientation="props.orientation"
    :class="['stepper', { 'stepper-horizontal': props.orientation === 'horizontal' }]"
  >
    <slot />
  </ol>
</template>
