<script setup lang="ts">
import { onBeforeUnmount, ref } from "vue";
import { ArrowDown } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

const seed = [
  { id: "a1", title: "Invoice #2041 paid", meta: "Finance · Just now" },
  { id: "a2", title: "Design review booked", meta: "Calendar · 12 min ago" },
  { id: "a3", title: "API latency recovered", meta: "Ops · 41 min ago" },
  { id: "a4", title: "New comment on brief", meta: "Docs · 2h ago" },
];

const items = ref(seed);
const refreshing = ref(false);
const pull = ref(0);
let startY: number | null = null;
let timer: number | undefined;

function refresh() {
  if (refreshing.value) return;
  refreshing.value = true;
  timer = window.setTimeout(() => {
    items.value = [
      {
        id: `a-${Date.now()}`,
        title: "Synced activity feed",
        meta: "System · Just now",
      },
      ...items.value,
    ];
    refreshing.value = false;
    pull.value = 0;
  }, 900);
}

function onTouchStart(event: TouchEvent) {
  if ((event.currentTarget as HTMLElement).scrollTop > 0 || refreshing.value) return;
  startY = event.touches[0]?.clientY ?? null;
}

function onTouchMove(event: TouchEvent) {
  if (startY === null) return;
  const delta = (event.touches[0]?.clientY ?? 0) - startY;
  pull.value = Math.max(0, Math.min(72, delta));
}

function onTouchEnd() {
  if (pull.value > 56) refresh();
  else pull.value = 0;
  startY = null;
}

onBeforeUnmount(() => window.clearTimeout(timer));
</script>

<template>
  <main class="min-vh-100 d-flex align-items-center justify-content-center p-4 bg-1">
    <div :class="$style.frame" aria-label="Phone preview">
      <header class="px-3 py-3 border-bottom d-flex align-items-end justify-content-between gap-2">
        <div>
          <p class="fg-3 small mb-0">Activity</p>
          <h1 class="h5 mb-0" style="letter-spacing: -0.03em">Updates</h1>
        </div>
        <Button type="button" size="sm" variant="outline" :disabled="refreshing" @click="refresh">Refresh</Button>
      </header>

      <div
        :class="$style.scroll"
        @touchstart="onTouchStart"
        @touchmove="onTouchMove"
        @touchend="onTouchEnd"
      >
        <div
          :class="[$style.indicator, { [$style.indicatorVisible]: pull > 8 || refreshing }]"
          aria-live="polite"
        >
          <template v-if="refreshing">
            <Spinner width="16" height="16" />
            Refreshing
          </template>
          <template v-else>
            <ArrowDown :size="14" aria-hidden="true" />
            {{ pull > 56 ? "Release to refresh" : "Pull to refresh" }}
          </template>
        </div>

        <ul class="list-unstyled mb-0 px-3 pb-4">
          <li
            v-for="(item, index) in items"
            :key="item.id"
            :class="['py-3 d-flex align-items-start justify-content-between gap-3', { 'border-top': index > 0 }]"
          >
            <div>
              <p class="mb-0 fw-medium">{{ item.title }}</p>
              <p class="fg-3 small mb-0">{{ item.meta }}</p>
            </div>
            <Badge v-if="index === 0" variant="secondary">New</Badge>
          </li>
        </ul>
      </div>
    </div>
  </main>
</template>

<style module>
@layer custom {
  .frame {
    width: 100%;
    max-width: 375px;
    height: 720px;
    margin-inline: auto;
    border: 1px solid var(--border);
    border-radius: 1.75rem;
    overflow: hidden;
    background: var(--background);
    display: flex;
    flex-direction: column;
  }

  .scroll {
    flex: 1;
    min-height: 0;
    overflow: auto;
    overscroll-behavior: contain;
    touch-action: pan-y;
  }

  .indicator {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    height: 0;
    overflow: hidden;
    color: var(--muted-foreground, var(--foreground));
    font-size: 0.8125rem;
    transition: height 160ms ease;
  }

  .indicatorVisible {
    height: 2.75rem;
  }

  @media (prefers-reduced-motion: reduce) {
    .indicator {
      transition: none;
    }
  }
}
</style>
