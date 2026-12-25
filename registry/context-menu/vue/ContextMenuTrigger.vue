<script setup lang="ts">
import type { Component } from "vue";
import { openContextMenu } from "./utils";

// The right-click area (long press too on Android; iOS Safari fires no contextmenu event). `as` renders another element or component.
const props = withDefaults(defineProps<{ as?: string | Component; disabled?: boolean }>(), { as: "div" });

function onContextMenu(event: MouseEvent) {
  if (props.disabled || event.defaultPrevented) return;
  if (openContextMenu(event.currentTarget as Element, event.clientX, event.clientY)) event.preventDefault();
}
</script>

<template>
  <component
    :is="props.as"
    data-slot="context-menu-trigger"
    :data-disabled="props.disabled || undefined"
    class="context-menu-trigger"
    @contextmenu="onContextMenu"
  >
    <slot />
  </component>
</template>
