<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar";

const teams = ref(12480);
let id: number | undefined;

onMounted(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  id = window.setInterval(() => teams.value++, 1600);
});

onUnmounted(() => window.clearInterval(id));
</script>

<template>
  <section class="d-flex flex-column align-items-start gap-4 px-7 py-11">
    <p
      class="mb-0 fw-semibold"
      style="font-size: clamp(3.5rem, 10vw, 6.5rem); letter-spacing: -0.06em; line-height: 0.9; font-variant-numeric: tabular-nums"
    >
      {{ teams.toLocaleString("en-US") }}
    </p>
    <div class="d-flex flex-wrap align-items-center gap-3">
      <AvatarGroup>
        <Avatar size="sm">
          <AvatarFallback>AO</AvatarFallback>
        </Avatar>
        <Avatar size="sm">
          <AvatarFallback>JK</AvatarFallback>
        </Avatar>
        <Avatar size="sm">
          <AvatarFallback>ML</AvatarFallback>
        </Avatar>
      </AvatarGroup>
      <p class="mb-0" style="max-width: 18rem">teams opened a project this month. The count moves as they do.</p>
    </div>
  </section>
</template>
