<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, type Component, type ComponentPublicInstance } from "vue";
import { connectTooltip } from "./tooltip-behavior";

// `as` renders another element or component as the trigger: <TooltipTrigger :as="Button" variant="outline">.
const props = withDefaults(defineProps<{ as?: string | Component }>(), { as: "button" });
const root = ref<Element | ComponentPublicInstance | null>(null);
let disconnect: (() => void) | undefined;

onMounted(() => {
  const element = root.value instanceof Element ? root.value : root.value?.$el;
  if (element instanceof HTMLElement) disconnect = connectTooltip(element);
});
onBeforeUnmount(() => disconnect?.());
</script>

<template>
  <component :is="props.as" ref="root" data-slot="tooltip-trigger" data-bs-toggle="tooltip" :type="props.as === 'button' ? 'button' : undefined">
    <slot />
  </component>
</template>
