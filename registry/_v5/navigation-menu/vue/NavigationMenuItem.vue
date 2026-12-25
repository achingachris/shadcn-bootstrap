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
  <li ref="root" data-slot="navigation-menu-item" class="nav-item navigation-menu-item"><slot /></li>
</template>
