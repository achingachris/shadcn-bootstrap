<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { Pause, Play, Square } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

interface Entry {
  id: string;
  project: string;
  note: string;
  minutes: number;
}

const seed: Entry[] = [
  { id: "e1", project: "Blocks catalog", note: "Task list block", minutes: 95 },
  { id: "e2", project: "Theme generator", note: "Font picker polish", minutes: 40 },
  { id: "e3", project: "Docs coverage", note: "Bootstrap forms menu", minutes: 55 },
];

function formatTime(totalSeconds: number) {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
}

function formatMinutes(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

const entries = ref<Entry[]>(seed);
const project = ref("Blocks catalog");
const note = ref("");
const seconds = ref(0);
const running = ref(false);

// Ticks once a second while running; the cleanup clears the interval on pause and on unmount.
watch(running, (isRunning, _previous, onCleanup) => {
  if (!isRunning) return;
  const id = window.setInterval(() => seconds.value++, 1000);
  onCleanup(() => window.clearInterval(id));
});

function stopAndSave() {
  if (seconds.value < 1) {
    running.value = false;
    return;
  }
  const minutes = Math.max(1, Math.round(seconds.value / 60));
  entries.value = [
    { id: `e${Date.now()}`, project: project.value, note: note.value.trim() || "Untitled entry", minutes },
    ...entries.value,
  ];
  seconds.value = 0;
  running.value = false;
  note.value = "";
}

const todayTotal = computed(
  () => entries.value.reduce((sum, e) => sum + e.minutes, 0) + Math.floor(seconds.value / 60),
);
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 40rem">
    <header>
      <p class="fg-3 small mb-1">Today</p>
      <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Time tracker</h1>
    </header>

    <section
      class="p-4 md:p-5 d-flex flex-column gap-4"
      style="background: var(--foreground); color: var(--background); border-radius: var(--radius)"
    >
      <div class="d-flex align-items-end justify-content-between gap-3">
        <div>
          <p class="small mb-1" style="opacity: 0.7">Running timer</p>
          <p class="mb-0 font-monospace fw-semibold" style="font-size: 2.25rem; letter-spacing: -0.04em; color: inherit">
            {{ formatTime(seconds) }}
          </p>
        </div>
        <Badge variant="outline" style="color: inherit; border-color: currentColor">
          {{ formatMinutes(todayTotal) }} today
        </Badge>
      </div>

      <div class="d-grid gap-3" style="grid-template-columns: 1fr">
        <Field>
          <FieldLabel for="timer-project" style="color: inherit">Project</FieldLabel>
          <Input
            id="timer-project"
            v-model="project"
            style="background: transparent; color: inherit; border-color: color-mix(in oklab, var(--background) 35%, transparent)"
          />
        </Field>
        <Field>
          <FieldLabel for="timer-note" style="color: inherit">Note</FieldLabel>
          <Input
            id="timer-note"
            v-model="note"
            placeholder="What are you working on?"
            style="background: transparent; color: inherit; border-color: color-mix(in oklab, var(--background) 35%, transparent)"
          />
        </Field>
      </div>

      <div class="d-flex flex-wrap gap-2">
        <Button
          type="button"
          size="sm"
          style="
            --bs-btn-color: var(--foreground);
            --bs-btn-bg: var(--background);
            --bs-btn-border-color: var(--background);
            --bs-btn-hover-color: var(--foreground);
            --bs-btn-hover-bg: color-mix(in oklab, var(--background) 90%, transparent);
            --bs-btn-hover-border-color: var(--background);
          "
          @click="running = !running"
        >
          <Pause v-if="running" :size="14" aria-hidden="true" />
          <Play v-else :size="14" aria-hidden="true" />
          {{ running ? "Pause" : "Start" }}
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          style="color: inherit; border-color: currentColor; background: transparent"
          @click="stopAndSave"
        >
          <Square :size="14" aria-hidden="true" />
          Stop and save
        </Button>
      </div>
    </section>

    <section class="d-flex flex-column gap-2">
      <div class="d-flex align-items-center justify-content-between border-bottom pb-2">
        <h2 class="h6 mb-0">Today's entries</h2>
        <span class="fg-3 small">{{ entries.length }} logged</span>
      </div>
      <p v-if="entries.length === 0" class="fg-3 small mb-0 py-4">
        No entries yet. Start the timer to log your first block.
      </p>
      <ul v-else class="list-unstyled mb-0">
        <li
          v-for="entry in entries"
          :key="entry.id"
          class="d-flex align-items-center justify-content-between gap-3 py-3 border-bottom"
        >
          <div>
            <p class="small fw-medium mb-0">{{ entry.project }}</p>
            <p class="fg-3 small mb-0">{{ entry.note }}</p>
          </div>
          <span class="font-monospace small">{{ formatMinutes(entry.minutes) }}</span>
        </li>
      </ul>
    </section>
  </main>
</template>
