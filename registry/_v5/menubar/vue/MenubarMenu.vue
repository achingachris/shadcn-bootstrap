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

<template>
  <div ref="root" data-slot="menubar-menu" class="menubar-menu"><slot /></div>
</template>
