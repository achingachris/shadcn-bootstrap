<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { connectMenu } from "./dropdown-menu-behavior";

const root = ref<HTMLElement>();
let disconnect: (() => void) | undefined;
onMounted(() => {
  disconnect = connectMenu(root.value!);
});
onBeforeUnmount(() => disconnect?.());
</script>

<template>
  <div ref="root" data-slot="dropdown-menu" class="dropdown dropdown-contents"><slot /></div>
</template>
