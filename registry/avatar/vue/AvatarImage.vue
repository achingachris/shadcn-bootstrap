<script setup lang="ts">
// Sits on top of AvatarFallback; hidden if it fails to load, so the fallback shows.
import { inject, onBeforeUnmount, onMounted, ref } from "vue";
import { avatarImageLoadedKey } from "./utils";

const failed = ref(false);
const img = ref<HTMLImageElement | null>(null);
const imageLoaded = inject(avatarImageLoadedKey, null);

function onLoad() {
  failed.value = false;
  if (imageLoaded) imageLoaded.value = true;
}

function onError() {
  failed.value = true;
  if (imageLoaded) imageLoaded.value = false;
}

// Rendered on the server, the image can load or fail before hydration, while Vue isn't listening
// for its events yet. decode() resolves for an image that has finished and loaded, and rejects for
// one that is broken. A result that arrives after unmount is ignored.
let mounted = true;
onMounted(() => {
  if (img.value?.complete) {
    img.value.decode().then(
      () => mounted && onLoad(),
      () => mounted && onError(),
    );
  }
});

onBeforeUnmount(() => {
  mounted = false;
  if (imageLoaded) imageLoaded.value = false;
});
</script>

<template>
  <img
    ref="img"
    data-slot="avatar-image"
    class="avatar-img"
    :hidden="failed || undefined"
    @error="onError"
    @load="onLoad"
  >
</template>
