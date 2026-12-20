<script setup lang="ts">
import { computed, ref } from "vue";
import { SmilePlus } from "@lucide/vue";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const picker = [
  { id: "thumb", label: "Thumbs up", glyph: "👍" },
  { id: "heart", label: "Heart", glyph: "❤️" },
  { id: "eyes", label: "Eyes", glyph: "👀" },
  { id: "party", label: "Party", glyph: "🎉" },
  { id: "check", label: "Check", glyph: "✅" },
];

const counts = ref<Record<string, number>>({ thumb: 4, heart: 2, eyes: 1 });
const mine = ref<Record<string, boolean>>({ thumb: true });
const open = ref(false);

// Reactions with a count, in the order they were first added.
const reactions = computed(() =>
  Object.entries(counts.value)
    .filter(([, n]) => n > 0)
    .flatMap(([id, n]) => {
      const item = picker.find((p) => p.id === id);
      return item ? [{ id, n, item }] : [];
    }),
);

function toggle(id: string) {
  const next = !mine.value[id];
  counts.value = { ...counts.value, [id]: Math.max(0, (counts.value[id] ?? 0) + (next ? 1 : -1)) };
  mine.value = { ...mine.value, [id]: next };
  open.value = false;
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto" style="max-width: 32rem">
    <Card>
      <CardHeader>
        <div class="d-flex align-items-center gap-3 mb-2">
          <Avatar><AvatarFallback>SR</AvatarFallback></Avatar>
          <div>
            <CardTitle class="h6 mb-0">Samir Rahman</CardTitle>
            <CardDescription class="mb-0">Posted a status update</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent class="d-flex flex-column gap-3">
        <p class="mb-0" style="line-height: 1.55">
          Staging is green on the EU cluster. Smoke tests passed for the region selector.
        </p>

        <div class="d-flex flex-wrap align-items-center gap-2 position-relative">
          <Button
            v-for="r in reactions"
            :key="r.id"
            type="button"
            size="sm"
            :variant="mine[r.id] ? 'default' : 'outline'"
            :aria-pressed="!!mine[r.id]"
            @click="toggle(r.id)"
          >
            <span aria-hidden="true">{{ r.item.glyph }}</span>
            <span>{{ r.n }}</span>
            <span class="visually-hidden">{{ r.item.label }}</span>
          </Button>
          <Button type="button" size="sm" variant="ghost" :aria-expanded="open" aria-label="Add reaction" @click="open = !open">
            <SmilePlus :size="16" aria-hidden="true" />
          </Button>
          <div
            v-if="open"
            role="listbox"
            aria-label="Reaction picker"
            class="position-absolute border bg-body p-2 d-flex gap-1 shadow-sm"
            style="bottom: calc(100% + 0.5rem); inset-inline-start: 0; border-radius: var(--radius); z-index: 2"
          >
            <Button
              v-for="p in picker"
              :key="p.id"
              type="button"
              size="icon-sm"
              variant="ghost"
              :aria-label="p.label"
              @click="toggle(p.id)"
            >
              <span aria-hidden="true">{{ p.glyph }}</span>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  </main>
</template>
