<script setup lang="ts">
const props = withDefaults(defineProps<{ as?: string; size?: "sm" | "md"; isActive?: boolean }>(), {
  as: "a",
  size: "md",
});
</script>

<template>
  <component
    :is="props.as"
    data-slot="sidebar-menu-sub-button"
    :data-size="props.size"
    :data-active="props.isActive"
    :class="['sidebar-menu-sub-button', { 'sidebar-menu-sub-button-sm': props.size === 'sm', active: props.isActive }]"
  >
    <slot />
  </component>
</template>
