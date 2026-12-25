<script setup lang="ts">
import { onMounted, ref } from "vue";
import type { ToasterPosition } from "./utils";

// Sonner's look on Bootstrap's .toast-container. Bootstrap's JS hides a toast from
// data-bs-dismiss="toast" and shows one with Toast.getOrCreateInstance(element).show().
const props = withDefaults(
  defineProps<{
    /** Pins the toaster to the viewport like Sonner; "static" keeps it in the page flow. */
    position?: ToasterPosition;
    /** Always show every toast; otherwise they stack and fan out on hover (Sonner's default). */
    expand?: boolean;
  }>(),
  { position: "bottom-right", expand: false },
);

// A pinned toaster teleports into <body>, above dialogs and out of transformed or clipped parents.
// The server has no <body> to teleport into, so it appears once mounted.
const mounted = ref(false);
onMounted(() => {
  mounted.value = true;
});
</script>

<template>
  <Teleport v-if="props.position === 'static' || mounted" to="body" :disabled="props.position === 'static'">
    <section
      data-slot="toaster"
      aria-label="Notifications"
      aria-live="polite"
      aria-relevant="additions text"
      :data-position="props.position === 'static' ? undefined : props.position"
      :class="['toast-container', { 'toast-container-stacked': !props.expand }]"
    >
      <slot />
    </section>
  </Teleport>
</template>
