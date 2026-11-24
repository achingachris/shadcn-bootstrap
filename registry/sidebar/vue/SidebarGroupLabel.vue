<script setup lang="ts">
const props = withDefaults(defineProps<{ as?: string }>(), { as: "div" });
</script>

<template>
  <component :is="props.as" data-slot="sidebar-group-label" class="sidebar-group-label">
    <slot />
  </component>
</template>
