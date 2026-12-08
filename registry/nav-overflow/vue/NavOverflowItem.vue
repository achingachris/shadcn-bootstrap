<script setup lang="ts">
// `keep`: never move this link into the menu.
const props = defineProps<{ keep?: boolean }>();
</script>

<template>
  <li data-slot="nav-overflow-item" :class="['nav-item', { 'nav-overflow-keep': props.keep }]"><slot /></li>
</template>
