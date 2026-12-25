<script setup lang="ts">
const props = defineProps<{ inset?: boolean; disabled?: boolean }>();
</script>

<template>
  <button
    type="button"
    data-slot="dropdown-menu-sub-trigger"
    data-bs-toggle="dropdown"
    :data-inset="props.inset || undefined"
    role="menuitem"
    aria-haspopup="menu"
    aria-expanded="false"
    :disabled="props.disabled"
    :class="['dropdown-item', { 'menu-item-inset': props.inset }]"
  >
    <slot />
  </button>
</template>
