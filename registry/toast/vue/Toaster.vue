<script setup lang="ts">
import { onBeforeUnmount, onMounted, shallowRef } from "vue";
import { followModal, type ToasterPosition } from "./utils";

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

// A pinned toaster teleports into an element of its own at the end of <body>, which followModal()
// moves into an open modal dialog and back. A static one stays where it is written.
const mount = shallowRef<HTMLElement | null>(null);
let stop: (() => void) | undefined;
onMounted(() => {
  if (props.position === "static") return;
  const el = document.createElement("div");
  el.style.display = "contents";
  document.body.append(el);
  stop = followModal(el);
  mount.value = el;
});
onBeforeUnmount(() => {
  stop?.();
  mount.value?.remove();
});
</script>

<template>
  <Teleport v-if="props.position === 'static' || mount" :to="mount ?? 'body'" :disabled="props.position === 'static'">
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
