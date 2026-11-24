<script setup lang="ts">
// The search field. Attributes (placeholder, aria-label, class…) go to the <input>.
defineOptions({ inheritAttrs: false });
</script>

<template>
  <div data-slot="combobox-input-wrapper" class="combobox-search">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
    <input type="text" autocomplete="off" data-slot="combobox-input" class="combobox-search-input" v-bind="$attrs">
  </div>
</template>
