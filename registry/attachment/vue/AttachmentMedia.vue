<script setup lang="ts">
import { attachmentMediaVariants, type AttachmentMediaVariant } from "./utils";

const props = withDefaults(defineProps<{ variant?: AttachmentMediaVariant }>(), { variant: "icon" });
</script>

<template>
  <div
    data-slot="attachment-media"
    :data-variant="props.variant"
    :class="attachmentMediaVariants({ variant: props.variant })"
  >
    <slot />
  </div>
</template>
