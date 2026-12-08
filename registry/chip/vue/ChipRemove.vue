<script setup lang="ts">
// The remove button of a chip, with an X (or the slot). Listen to @click to remove the chip.
const props = withDefaults(defineProps<{ ariaLabel?: string }>(), { ariaLabel: "Remove" });
</script>

<template>
  <button type="button" data-slot="chip-remove" :aria-label="props.ariaLabel" class="chip-dismiss">
    <slot>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </svg>
    </slot>
  </button>
</template>
