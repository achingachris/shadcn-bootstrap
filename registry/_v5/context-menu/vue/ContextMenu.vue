<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { connectMenu } from "@/components/ui/dropdown-menu/dropdown-menu-behavior";

const root = ref<HTMLElement>();
let disconnect: (() => void) | undefined;
onMounted(() => {
  disconnect = connectMenu(root.value!);
});
onBeforeUnmount(() => disconnect?.());
</script>

<!-- The hidden 0x0 toggle is what Bootstrap's Dropdown opens the menu from;
     ContextMenuTrigger moves it to the pointer and clicks it. -->
<template>
  <div ref="root" data-slot="context-menu" class="context-menu">
    <button
      type="button"
      class="context-menu-anchor"
      data-bs-toggle="dropdown"
      aria-haspopup="menu"
      aria-expanded="false"
      aria-label="Open context menu"
      tabindex="-1"
    />
    <slot />
  </div>
</template>
