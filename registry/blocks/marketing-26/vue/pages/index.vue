<script setup lang="ts">
import type { CSSProperties } from "vue";
import { Button } from "@/components/ui/button";

const onDark: CSSProperties = {
  "--bs-btn-color": "var(--foreground)",
  "--bs-btn-bg": "var(--background)",
  "--bs-btn-border-color": "var(--background)",
  "--bs-btn-hover-color": "var(--foreground)",
  "--bs-btn-hover-bg": "var(--background)",
  "--bs-btn-hover-border-color": "var(--background)",
};
</script>

<template>
  <section class="px-7 py-7" style="background: var(--foreground); color: var(--background)">
    <div class="d-flex flex-column md:flex-row align-items-start md:align-items-center justify-content-between gap-4">
      <h2 class="mb-0" style="color: inherit; letter-spacing: -0.03em; max-width: 28rem">
        Start the project you are already late on
      </h2>
      <Button :style="onDark">Start free</Button>
    </div>
  </section>
</template>
