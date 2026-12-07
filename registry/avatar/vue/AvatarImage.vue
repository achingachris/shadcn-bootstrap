<script setup lang="ts">
// Sits on top of AvatarFallback; hidden if it fails to load, so the fallback shows.
import { onMounted, ref } from "vue";

const failed = ref(false);
const img = ref<HTMLImageElement | null>(null);

// Rendered on the server, the image can fail before hydration, while Vue isn't listening for its
// error event yet. decode() rejects for an image that has finished and is broken.
onMounted(() => {
  if (img.value?.complete) img.value.decode().catch(() => (failed.value = true));
});
</script>

<template>
  <img
    ref="img"
    data-slot="avatar-image"
    class="avatar-img"
    :hidden="failed || undefined"
    @error="failed = true"
    @load="failed = false"
  >
</template>
