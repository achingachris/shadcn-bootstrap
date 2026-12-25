<script setup lang="ts">
import { inject } from "vue";
import { stepperItemKey } from "./utils";

// The step number, or a check once the step is complete. Slot content replaces both (an icon).
const item = inject(stepperItemKey, null);
</script>

<template>
  <span data-slot="stepper-indicator" aria-hidden="true" class="stepper-indicator">
    <slot>
      <svg
        v-if="item?.state.value === 'complete'"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M20 6 9 17l-5-5" />
      </svg>
      <template v-else>{{ item?.step.value }}</template>
    </slot>
  </span>
</template>
