<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import { connectDialog } from "./dialog-behavior";

// Moves a .modal or .offcanvas into <body>: inside a transformed or positioned parent it would end
// up under its backdrop. Drawer and Sheet use it too.
defineOptions({ inheritAttrs: false });
const element = ref<HTMLElement>();
const mounted = ref(false);
let disconnect: (() => void) | undefined;
onMounted(() => {
  mounted.value = true;
  disconnect = connectDialog(element.value!);
});
onUnmounted(() => disconnect?.());
</script>

<template>
  <Teleport to="body" :disabled="!mounted">
    <div ref="element" tabindex="-1" v-bind="$attrs"><slot /></div>
  </Teleport>
</template>
