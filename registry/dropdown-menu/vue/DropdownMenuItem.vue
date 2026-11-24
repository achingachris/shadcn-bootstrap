<script setup lang="ts">
import type { Component } from "vue";

// `as` renders another element or component (e.g. "a" or RouterLink) as the item.
const props = withDefaults(
  defineProps<{ inset?: boolean; variant?: "default" | "destructive"; disabled?: boolean; as?: string | Component }>(),
  { variant: "default", as: "button" },
);
</script>

<template>
  <component
    :is="props.as"
    :type="props.as === 'button' ? 'button' : undefined"
    data-slot="dropdown-menu-item"
    :data-inset="props.inset || undefined"
    :data-variant="props.variant"
    role="menuitem"
    :disabled="props.as === 'button' ? props.disabled : undefined"
    :aria-disabled="props.as !== 'button' && props.disabled ? 'true' : undefined"
    :class="[
      'menu-item',
      {
        'menu-item-inset': props.inset,
        'theme-danger': props.variant === 'destructive',
        disabled: props.as !== 'button' && props.disabled,
      },
    ]"
  >
    <slot />
  </component>
</template>
