<script setup lang="ts">
// A single-thumb slider on a native range input.
import { computed } from "vue";

// v-model for a controlled slider, or default-value for an uncontrolled one.
const props = withDefaults(defineProps<{ defaultValue?: number; min?: number; max?: number; step?: number }>(), {
  min: 0,
  max: 100,
  step: 1,
});
const model = defineModel<number>();
if (model.value === undefined) model.value = props.defaultValue ?? props.min;
const fill = computed(() => (props.max > props.min ? ((model.value ?? props.min) - props.min) / (props.max - props.min) : 0));
</script>

<template>
  <input
    v-model.number="model"
    type="range"
    data-slot="slider"
    class="form-range"
    :style="{ '--sb-slider-fill': fill }"
    :min="props.min"
    :max="props.max"
    :step="props.step"
  >
</template>
