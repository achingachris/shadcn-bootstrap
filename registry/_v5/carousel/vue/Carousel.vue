<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, provide, ref, shallowRef, useAttrs, useId, watchEffect } from "vue";
import type { Carousel as BootstrapCarousel } from "bootstrap";
import { carouselKey, type CarouselApi, type CarouselOptions } from "./utils";

// Bootstrap's Carousel plugin. Slides per view: class="carousel-items-2 carousel-items-lg-3".
// Gap between those slides: style="--sb-carousel-gap: 0.25rem". `autoplay`: true (every 5s) or ms.
const props = defineProps<{ opts?: CarouselOptions; autoplay?: boolean | number }>();
const emit = defineEmits<{ "init-api": [api: CarouselApi] }>();
const attrs = useAttrs();
const id = (attrs.id as string | undefined) ?? useId();
const loop = props.opts?.loop ?? false;
const root = ref<HTMLElement>();
const api = shallowRef<CarouselApi>();
const playing = ref(!!props.autoplay);
const ends = ref({ start: true, end: false });
let unmounted = false;

const slides = () => [...(root.value?.querySelectorAll(".carousel-item") ?? [])];
// With several slides per view, the last position is the one that shows the last slide.
function last(el: Element) {
  const perView = Number(getComputedStyle(el).getPropertyValue("--sb-carousel-items")) || 1;
  return slides().length - (props.opts?.align === "center" ? 1 : perView);
}
const update = (el: Element, index: number) => (ends.value = { start: index <= 0, end: index >= last(el) });

function onSlide(event: Event) {
  const el = event.currentTarget as HTMLElement;
  if (event.target !== el) return;
  const { from, to } = event as unknown as BootstrapCarousel.Event;
  if (to <= last(el)) return update(el, to);
  event.preventDefault();
  if (from < last(el)) api.value?.to(last(el));
  else if (loop) api.value?.to(0);
}

// Bootstrap's JS reads `document`, so it loads on the client, after mount.
onMounted(async () => {
  const el = root.value;
  if (!el) return;
  el.addEventListener("slide.bs.carousel", onSlide);
  const { Carousel } = await import("bootstrap");
  if (unmounted) return;
  // Bootstrap needs a current slide to start from.
  if (!el.querySelector(".carousel-item.active")) slides()[0]?.classList.add("active");
  update(
    el,
    slides().findIndex((slide) => slide.classList.contains("active")),
  );
  // `pause` is off because the effect below stops and restarts the timer.
  api.value = Carousel.getOrCreateInstance(el, { pause: false, wrap: loop });
  emit("init-api", api.value);
});

watchEffect((onCleanup) => {
  const el = root.value;
  const carousel = api.value;
  if (!el || !carousel || !playing.value) return;
  const pause = (event: PointerEvent) => event.pointerType === "mouse" && carousel.pause();
  const cycle = () => carousel.cycle();
  if (!el.matches(":hover")) cycle();
  el.addEventListener("pointerenter", pause);
  el.addEventListener("pointerleave", cycle);
  onCleanup(() => {
    el.removeEventListener("pointerenter", pause);
    el.removeEventListener("pointerleave", cycle);
    carousel.pause();
  });
});

onBeforeUnmount(() => {
  unmounted = true;
  const el = root.value;
  const carousel = api.value;
  if (!el || !carousel) return;
  // Bootstrap still finishes a slide after the element is gone, and needs its instance for that.
  if (!el.querySelector(".carousel-item-start, .carousel-item-end")) carousel.dispose();
  else el.addEventListener("slid.bs.carousel", () => carousel.dispose(), { once: true });
});

provide(carouselKey, {
  id,
  loop,
  autoplay: !!props.autoplay,
  playing,
  canScrollPrev: computed(() => loop || !ends.value.start),
  canScrollNext: computed(() => loop || !ends.value.end),
});
</script>

<template>
  <div
    :id="id"
    ref="root"
    data-slot="carousel"
    :data-bs-interval="typeof props.autoplay === 'number' ? props.autoplay : undefined"
    role="region"
    aria-roledescription="carousel"
    aria-label="Carousel"
    :class="['carousel slide', { 'carousel-center': props.opts?.align === 'center' }]"
  >
    <slot />
  </div>
</template>
