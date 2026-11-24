<script setup lang="ts">
const props = withDefaults(defineProps<{ as?: string }>(), { as: "button" });
</script>

<template>
  <component :is="props.as" data-slot="sidebar-group-action" class="sidebar-group-action">
    <slot />
  </component>
</template>
