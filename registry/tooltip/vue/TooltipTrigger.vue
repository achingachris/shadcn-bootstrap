<script setup lang="ts">
import type { Component } from "vue";

// `as` renders another element or component as the trigger: <TooltipTrigger :as="Button" variant="outline">.
const props = withDefaults(defineProps<{ as?: string | Component }>(), { as: "button" });
</script>

<template>
  <component :is="props.as" data-slot="tooltip-trigger" data-bs-toggle="tooltip" :type="props.as === 'button' ? 'button' : undefined">
    <slot />
  </component>
</template>
