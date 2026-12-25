<script setup lang="ts">
import { closeButtonVariants, type CloseButtonSize } from "./utils";

// The icon is drawn by the CSS, so the button has no slot.
// Add data-bs-dismiss="alert" (toast, dialog, drawer) to close the parent with Bootstrap's JS.
const props = withDefaults(defineProps<{ size?: CloseButtonSize; ariaLabel?: string }>(), {
  size: "default",
  ariaLabel: "Close",
});
</script>

<template>
  <button
    type="button"
    data-slot="close-button"
    :aria-label="props.ariaLabel"
    :class="closeButtonVariants({ size: props.size })"
  ></button>
</template>
