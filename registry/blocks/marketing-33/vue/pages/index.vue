<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

const start = 12 * 86400 + 4 * 3600 + 18 * 60;

function parts(total: number) {
  return [
    Math.floor(total / 86400),
    Math.floor((total % 86400) / 3600),
    Math.floor((total % 3600) / 60),
    total % 60,
  ];
}

const left = ref(start);
let id: number | undefined;

onMounted(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  id = window.setInterval(() => (left.value = Math.max(0, left.value - 1)), 1000);
});

onBeforeUnmount(() => window.clearInterval(id));

const label = computed(() => {
  const [days, hours, minutes, seconds] = parts(left.value);
  return `${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`;
});
const clock = computed(() =>
  parts(left.value)
    .map((value) => String(value).padStart(2, "0"))
    .join(":"),
);
</script>

<template>
  <section class="px-7 py-11">
    <p class="fg-3 mb-2">Spring release</p>
    <p
      class="mb-2 fw-semibold"
      role="timer"
      :aria-label="label"
      style="font-size: clamp(3rem, 10vw, 6rem); letter-spacing: -0.06em; line-height: 0.9; font-variant-numeric: tabular-nums"
    >
      {{ clock }}
    </p>
    <p class="mb-0">Days, hours, minutes, seconds.</p>
  </section>
</template>
