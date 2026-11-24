<script setup lang="ts">
import { provide, toRef, useId } from "vue";
import { radioGroupKey } from ".";

// v-model for a controlled group, or default-value for an uncontrolled one.
const props = defineProps<{ name?: string; defaultValue?: string; disabled?: boolean }>();
const model = defineModel<string>();
if (model.value === undefined) model.value = props.defaultValue;
const id = useId();

provide(radioGroupKey, {
  name: toRef(() => props.name ?? id),
  disabled: toRef(() => props.disabled),
  model,
});
</script>

<template>
  <div data-slot="radio-group" role="radiogroup" class="radio-group">
    <slot />
  </div>
</template>
