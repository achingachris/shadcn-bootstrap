<script setup lang="ts">
import { computed, type Component } from "vue";
import { listGroupItemVariants } from "./utils";

// An <li>. `as` renders another element or component (e.g. "a", "button", "label" or RouterLink):
// anything but an <li> or a <div> becomes an action (full width, hover and focus states).
const props = withDefaults(defineProps<{ active?: boolean; disabled?: boolean; as?: string | Component }>(), {
  active: false,
  disabled: false,
  as: "li",
});
const action = computed(() => props.as !== "li" && props.as !== "div");
const isButton = computed(() => props.as === "button");
</script>

<template>
  <component
    :is="props.as"
    data-slot="list-group-item"
    :aria-current="props.active ? 'true' : undefined"
    :aria-disabled="props.disabled && !isButton ? 'true' : undefined"
    :disabled="isButton && props.disabled ? true : undefined"
    :class="listGroupItemVariants({ action, active: props.active, disabled: props.disabled })"
  >
    <slot />
  </component>
</template>
