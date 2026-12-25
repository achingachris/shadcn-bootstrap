<script setup lang="ts">
import { inject, type Component } from "vue";
import { itemGroupKey, itemVariants, type ItemSize, type ItemVariant } from "./utils";

/**
 * `as` renders another element or component (e.g. "a" or RouterLink) with the item's classes.
 * Only the default <div> gets role="listitem" in an ItemGroup, so a link item keeps its link role:
 * wrap it in <div role="listitem" class="d-contents">, so the list holds only listitems.
 */
const props = withDefaults(defineProps<{ variant?: ItemVariant; size?: ItemSize; as?: string | Component }>(), {
  variant: "default",
  size: "default",
  as: "div",
});
const inGroup = inject(itemGroupKey, false);
</script>

<template>
  <component
    :is="props.as"
    :role="inGroup && props.as === 'div' ? 'listitem' : undefined"
    data-slot="item"
    :data-variant="props.variant"
    :data-size="props.size"
    :class="itemVariants({ variant: props.variant, size: props.size })"
  >
    <slot />
  </component>
</template>
