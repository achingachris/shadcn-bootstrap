<script setup lang="ts">
import { provide, ref } from "vue";
import { avatarImageLoadedKey, avatarSizes, type AvatarSize } from "./utils";

const props = withDefaults(defineProps<{ size?: AvatarSize }>(), { size: "default" });
provide(avatarImageLoadedKey, ref(false));
</script>

<template>
  <span data-slot="avatar" :data-size="props.size" :class="['avatar', avatarSizes[props.size]]">
    <slot />
  </span>
</template>
