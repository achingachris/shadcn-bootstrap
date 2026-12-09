<script setup lang="ts">
withDefaults(
  defineProps<{
    /** `sm` tightens every inset. */
    size?: "default" | "sm";
    /** `subtle` tints the caps with the card's theme; `translucent` lets what is behind the card show through. */
    variant?: "default" | "subtle" | "translucent";
    /** `horizontal` lays the parts out in a row, for an image beside the content. */
    orientation?: "vertical" | "horizontal";
  }>(),
  { size: "default", variant: "default", orientation: "vertical" },
);
</script>

<template>
  <div
    data-slot="card"
    :data-size="size"
    :class="[
      'card',
      size === 'sm' && 'card-sm',
      variant === 'subtle' && 'card-subtle',
      variant === 'translucent' && 'card-translucent',
      orientation === 'horizontal' && 'card-row',
    ]"
  >
    <slot />
  </div>
</template>
