<script setup lang="ts">
import { computed } from "vue";
import { toastVariants, type ToastVariant } from ".";

const props = withDefaults(
  defineProps<{
    /** Sonner's richColors for each type. */
    variant?: ToastVariant;
    /** Rendered shown (Bootstrap's .show). */
    open?: boolean;
  }>(),
  { variant: "default", open: true },
);
const urgent = computed(() => props.variant === "error");
</script>

<template>
  <div
    data-slot="toast"
    :role="urgent ? 'alert' : 'status'"
    :aria-live="urgent ? 'assertive' : 'polite'"
    aria-atomic="true"
    :class="['toast', toastVariants[props.variant], { show: props.open }]"
  >
    <slot />
  </div>
</template>
