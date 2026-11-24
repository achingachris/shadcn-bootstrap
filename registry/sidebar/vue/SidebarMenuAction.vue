<script setup lang="ts">
const props = withDefaults(defineProps<{ as?: string; showOnHover?: boolean }>(), { as: "button" });
</script>

<template>
  <component
    :is="props.as"
    data-slot="sidebar-menu-action"
    :class="['sidebar-menu-action', { 'sidebar-menu-action-hover': props.showOnHover }]"
  >
    <slot />
  </component>
</template>
