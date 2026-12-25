<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import type { ScrollSpy as BootstrapScrollSpy } from "bootstrap";

// An "On this page" table of contents. Bootstrap's ScrollSpy watches the sections the links point
// to (#ids) and marks the link of the one in view with .active. It runs on the element that
// scrolls: the page by default, or `container` (a selector or an element) for a scrolling box.
// `container` can also be any element around the sections that doesn't scroll (the page scrolls
// then). Bootstrap keeps one ScrollSpy per element, so two Scrollspys on one page need two
// containers: give the second one an element around the sections, such as "main".
// `topMargin`: the strip at the top of the scroll area to leave out, such as "96px" under a sticky header.
const props = withDefaults(
  defineProps<{ container?: string | HTMLElement | null; topMargin?: string; smoothScroll?: boolean }>(),
  { container: null, smoothScroll: false },
);
const nav = ref<HTMLElement>();
// Only an instance this component created: one already on the container (Bootstrap's data API,
// another Scrollspy) is left alone, so disposing ours never stops theirs.
let instance: BootstrapScrollSpy | undefined;

/** The nav an existing ScrollSpy marks (Bootstrap resolves its `target` option to an element). */
const spiedNav = (spy: BootstrapScrollSpy) => (spy as unknown as { _config: { target: Element } })._config.target;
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
  const existing = ScrollSpy.getInstance(scroller);
  if (existing) {
    if (spiedNav(existing) !== nav.value) {
      console.warn(
        'Scrollspy: this container already spies another nav, and Bootstrap keeps one ScrollSpy per element. Give this Scrollspy another `container`, such as an element around the sections ("main").',
        scroller,
      );
    }
    return;
  }
  instance = new ScrollSpy(scroller, {
    target: nav.value,
    smoothScroll: props.smoothScroll,
    ...(props.topMargin ? { rootMargin: `-${props.topMargin} 0px -25%` } : {}),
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
