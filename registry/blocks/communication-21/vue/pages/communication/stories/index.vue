<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { X } from "@lucide/vue";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const stories = [
  { id: "s1", name: "Mei", initials: "ML", seen: false, frames: ["Pricing sign-off day", "Desk setup for focus Friday"] },
  { id: "s2", name: "Elena", initials: "EV", seen: false, frames: ["Cover lockup v3"] },
  { id: "s3", name: "Samir", initials: "SR", seen: true, frames: ["Frankfurt lights green"] },
  { id: "s4", name: "Jon", initials: "JP", seen: true, frames: ["Docs sprint board"] },
];

const active = ref<string | null>(null);
const frame = ref(0);
const seen = ref<Record<string, boolean>>(Object.fromEntries(stories.map((s) => [s.id, s.seen])));

const current = computed(() => stories.find((s) => s.id === active.value) ?? null);

function open(id: string) {
  active.value = id;
  frame.value = 0;
}

// Each frame shows for 4 seconds, then the next frame, then the next story; the timer restarts
// whenever the story or the frame changes.
watch([current, frame], ([story, index], _, onCleanup) => {
  if (!story) return;
  const id = window.setTimeout(() => {
    if (index < story.frames.length - 1) frame.value = index + 1;
    else {
      seen.value = { ...seen.value, [story.id]: true };
      const idx = stories.findIndex((s) => s.id === story.id);
      const next = stories[idx + 1];
      active.value = next ? next.id : null;
      frame.value = 0;
    }
  }, 4000);
  onCleanup(() => window.clearTimeout(id));
});

function advance() {
  const story = current.value;
  if (!story) return;
  if (frame.value < story.frames.length - 1) frame.value += 1;
  else {
    seen.value = { ...seen.value, [story.id]: true };
    active.value = null;
  }
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 28rem">
    <header>
      <p class="fg-3 small mb-1">Today</p>
      <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Stories</h1>
    </header>

    <ul class="list-unstyled d-flex gap-3 overflow-auto mb-0 pb-1" aria-label="Stories strip">
      <li v-for="s in stories" :key="s.id">
        <button
          type="button"
          class="border-0 bg-transparent p-0 d-flex flex-column align-items-center gap-2"
          style="cursor: pointer; color: var(--foreground)"
          @click="open(s.id)"
        >
          <span :class="[$style.ring, seen[s.id] && $style.ringSeen]">
            <Avatar style="border: 2px solid var(--background)">
              <AvatarFallback>{{ s.initials }}</AvatarFallback>
            </Avatar>
          </span>
          <span class="small">{{ s.name }}</span>
        </button>
      </li>
    </ul>

    <div v-if="current" :class="$style.viewer" role="dialog" :aria-label="`${current.name}'s story`">
      <div :class="$style.progressRow" aria-hidden="true">
        <div
          v-for="(_, i) in current.frames"
          :key="i"
          :class="$style.seg"
          :data-done="String(i < frame)"
          :data-active="String(i === frame)"
        >
          <div :class="$style.segFill" />
        </div>
      </div>
      <div class="px-3 d-flex align-items-center justify-content-between" style="color: inherit">
        <div class="d-flex align-items-center gap-2">
          <Avatar><AvatarFallback>{{ current.initials }}</AvatarFallback></Avatar>
          <span class="small fw-medium" style="color: inherit">{{ current.name }}</span>
        </div>
        <Button
          type="button"
          size="icon-sm"
          variant="ghost"
          aria-label="Close story"
          :style="{
            '--bs-btn-color': 'var(--background)',
            '--bs-btn-hover-color': 'var(--background)',
            '--bs-btn-hover-bg': 'color-mix(in oklab, var(--background) 12%, transparent)',
          }"
          @click="active = null"
        >
          <X :size="16" />
        </Button>
      </div>
      <button
        type="button"
        class="flex-grow-1 border-0 d-flex align-items-center justify-content-center px-4 text-center"
        style="background: transparent; color: inherit; cursor: pointer; min-height: 14rem"
        @click="advance"
      >
        <p class="h4 mb-0" style="color: inherit; letter-spacing: -0.03em">{{ current.frames[frame] }}</p>
      </button>
    </div>
    <p v-else class="fg-3 mb-0">Select a story to open the viewer.</p>
  </main>
</template>

<style module>
@layer custom {
  .ring {
    padding: 2px;
    border-radius: 999px;
    background: var(--foreground);
  }

  .ringSeen {
    background: var(--border);
  }

  .viewer {
    background: var(--foreground);
    color: var(--background);
    border-radius: var(--radius);
    min-height: 22rem;
    display: flex;
    flex-direction: column;
  }

  .progressRow {
    display: flex;
    gap: 0.25rem;
    padding: 0.75rem;
  }

  .seg {
    flex: 1;
    height: 0.2rem;
    border-radius: 999px;
    background: color-mix(in oklab, var(--background) 25%, transparent);
    overflow: hidden;
  }

  .segFill {
    height: 100%;
    background: var(--background);
    width: 0;
  }

  .seg[data-done="true"] .segFill {
    width: 100%;
  }

  .seg[data-active="true"] .segFill {
    width: 100%;
    animation: sb-story 4s linear forwards;
  }

  @keyframes sb-story {
    from { width: 0; }
    to { width: 100%; }
  }

  @media (prefers-reduced-motion: reduce) {
    .seg[data-active="true"] .segFill {
      animation: none;
      width: 100%;
    }
  }
}
</style>
