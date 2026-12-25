<script setup lang="ts">
// Hidden from assistive tech while the image is loaded, so screen readers read the alt text only.
import { computed, inject } from "vue";
import { avatarImageLoadedKey } from "./utils";

const imageLoaded = inject(avatarImageLoadedKey, null);
const hidden = computed(() => (imageLoaded?.value ? "true" : undefined));
</script>

<template>
  <span data-slot="avatar-fallback" class="avatar-fallback" :aria-hidden="hidden"><slot /></span>
</template>
