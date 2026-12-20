<script setup lang="ts">
import { inject, onMounted, ref } from "vue";
import { selectKey } from "./utils";

const props = withDefaults(defineProps<{ size?: "sm" | "default"; disabled?: boolean }>(), { size: "default" });
const select = inject(selectKey, null);
const el = ref<HTMLButtonElement>();

// data-bs-toggle="combobox" is set once mounted, not rendered: in server-rendered markup Bootstrap's
// auto-init would write the selected option into the trigger before hydration, which then fails.
// Bootstrap still creates the combobox on the first click.
onMounted(() => el.value?.setAttribute("data-bs-toggle", "combobox"));
</script>

<template>
  <button
    ref="el"
    type="button"
    data-slot="select-trigger"
    :data-size="props.size"
    role="combobox"
    aria-haspopup="listbox"
    aria-expanded="false"
    :aria-controls="select?.contentId"
    :disabled="props.disabled || select?.disabled.value"
    :class="['form-control combobox-toggle select-trigger', { 'form-control-sm': props.size === 'sm' }]"
  >
    <slot />
    <svg class="combobox-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
  </button>
</template>
