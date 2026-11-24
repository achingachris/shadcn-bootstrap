<script setup lang="ts">
import type { Component } from "vue";
import { itemVariants, type ItemSize, type ItemVariant } from ".";

/** `as` renders another element or component (e.g. "a" or RouterLink) with the item's classes. */
const props = withDefaults(defineProps<{ variant?: ItemVariant; size?: ItemSize; as?: string | Component }>(), {
  variant: "default",
  size: "default",
  as: "div",
});
</script>

<template>
  <component
    :is="props.as"
    data-slot="item"
    :data-variant="props.variant"
    :data-size="props.size"
    :class="itemVariants({ variant: props.variant, size: props.size })"
  >
    <slot />
  </component>
</template>
