<script setup lang="ts">
import { ref } from "vue";
import { Archive, ChevronLeft, ChevronRight, Pin, Trash2 } from "@lucide/vue";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Entry {
  id: string;
  title: string;
  meta: string;
  pinned: boolean;
}

const seed: Entry[] = [
  { id: "m1", title: "Confirm EU data residency sign-off", meta: "Legal · Due today", pinned: true },
  { id: "m2", title: "Publish Bootstrap 6 alpha.2 migration note", meta: "Docs · Updated 1h ago", pinned: false },
  { id: "m3", title: "Rotate staging webhook signing key", meta: "Security · Due tomorrow", pinned: false },
  { id: "m4", title: "Send Q2 enterprise usage summary", meta: "Billing · Draft", pinned: false },
];

const items = ref<Entry[]>(seed);
const revealed = ref<string | null>("m2");

const togglePin = (id: string) => {
  items.value = items.value.map((item) => (item.id === id ? { ...item, pinned: !item.pinned } : item));
};

const removeItem = (id: string) => {
  items.value = items.value.filter((item) => item.id !== id);
};
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 52rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-2">
      <div>
        <p class="fg-3 small mb-1">Actionable items</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">List with inline and reveal actions</h1>
      </div>
      <Button v-if="items.length === 0" type="button" size="sm" variant="outline" @click="items = seed">
        Restore items
      </Button>
    </header>

    <ul class="list-unstyled mb-0 border overflow-hidden" style="border-radius: var(--radius)">
      <li
        v-for="(item, idx) in items"
        :key="item.id"
        :class="['d-flex align-items-stretch justify-content-between', { 'border-top': idx > 0 }]"
      >
        <div class="p-3 md:p-4 flex-fill d-flex align-items-center justify-content-between gap-3">
          <div>
            <div class="d-flex align-items-center gap-2">
              <span class="fw-medium small">{{ item.title }}</span>
              <Badge v-if="item.pinned" variant="secondary">Pinned</Badge>
            </div>
            <span class="fg-3 small">{{ item.meta }}</span>
          </div>
          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            :aria-expanded="revealed === item.id"
            :aria-label="revealed === item.id ? `Hide actions for ${item.title}` : `Reveal actions for ${item.title}`"
            @click="revealed = revealed === item.id ? null : item.id"
          >
            <ChevronRight v-if="revealed === item.id" :size="15" aria-hidden="true" />
            <ChevronLeft v-else :size="15" aria-hidden="true" />
          </Button>
        </div>

        <div v-if="revealed === item.id" class="d-flex align-items-center gap-1 px-3 border-start bg-1">
          <Button type="button" size="sm" variant="ghost" @click="togglePin(item.id)">
            <Pin :size="14" aria-hidden="true" />
            {{ item.pinned ? "Unpin" : "Pin" }}
          </Button>
          <Button type="button" size="sm" variant="ghost" @click="removeItem(item.id)">
            <Archive :size="14" aria-hidden="true" />
            Archive
          </Button>
          <Button type="button" size="sm" variant="destructive" @click="removeItem(item.id)">
            <Trash2 :size="14" aria-hidden="true" />
            Delete
          </Button>
        </div>
      </li>
    </ul>
  </main>
</template>
