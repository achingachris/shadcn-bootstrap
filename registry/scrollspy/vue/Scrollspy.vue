<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import type { ScrollSpy as BootstrapScrollSpy } from "bootstrap";

// An "On this page" table of contents. Bootstrap's ScrollSpy watches the sections the links point
// to (#ids) and marks the link of the one in view with .active. It runs on the element that
// scrolls: the page by default, or `container` (a selector or an element) for a scrolling box.
// `topMargin`: where the activation line sits ("12%", or "96px" below a sticky header).
const props = withDefaults(
  defineProps<{ container?: string | HTMLElement | null; topMargin?: string; smoothScroll?: boolean }>(),
  { container: null, smoothScroll: false },
);
const nav = ref<HTMLElement>();
let instance: BootstrapScrollSpy | undefined;
let mounted = false;
let run = 0;

// Bootstrap's JS is ESM and reads `document`, so it loads on the client, after mount.
async function start() {
  const current = ++run;
  instance?.dispose();
  instance = undefined;
  const scroller =
    typeof props.container === "string" ? document.querySelector<HTMLElement>(props.container) : (props.container ?? document.body);
  const { ScrollSpy } = await import("bootstrap");
  if (!mounted || current !== run || !nav.value || !scroller) return;
  instance = ScrollSpy.getOrCreateInstance(scroller, {
    target: nav.value,
    smoothScroll: props.smoothScroll,
    ...(props.topMargin ? { topMargin: props.topMargin } : {}),
  });
}

onMounted(() => {
  mounted = true;
  start();
});
watch(() => [props.container, props.topMargin, props.smoothScroll], () => mounted && start());
onBeforeUnmount(() => {
  mounted = false;
  instance?.dispose();
});
</script>

<template>
  <nav ref="nav" data-slot="scrollspy" class="nav scrollspy">
    <slot />
  </nav>
</template>
