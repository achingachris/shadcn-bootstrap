<script setup lang="ts">
import { computed, ref } from "vue";
import { MessageSquare, Pin } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Input } from "@/components/ui/input";

const threads = [
  { id: "1", title: "Alpha.2 class rename checklist", tags: ["Bootstrap", "Docs"], replies: 18, activity: "12m", pinned: true, author: "Jon" },
  { id: "2", title: "Should charts keep Recharts out forever?", tags: ["Charts", "RFC"], replies: 42, activity: "1h", pinned: false, author: "Mei" },
  { id: "3", title: "RTL audit for sidebar menus", tags: ["A11y", "CSS"], replies: 9, activity: "3h", pinned: false, author: "Elena" },
  { id: "4", title: "CLI install targets for Vue SFCs", tags: ["CLI", "Vue"], replies: 6, activity: "Yesterday", pinned: false, author: "Samir" },
  { id: "5", title: "Empty state copy for notification center", tags: ["UX", "Copy"], replies: 3, activity: "2d", pinned: false, author: "Amina" },
];

const allTags = ["All", "Bootstrap", "Charts", "A11y", "CLI", "UX"];

// Thread rows are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
const tag = ref("All");
const q = ref("");

const list = computed(() =>
  threads.filter((t) => {
    const tagOk = tag.value === "All" || t.tags.includes(tag.value);
    const qOk = !q.value || t.title.toLowerCase().includes(q.value.toLowerCase());
    return tagOk && qOk;
  }),
);
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 48rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">Community</p>
        <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Forum</h1>
      </div>
      <Button type="button">New thread</Button>
    </header>

    <div class="d-flex flex-column gap-3">
      <Input v-model="q" placeholder="Search threads" aria-label="Search threads" />
      <div class="d-flex flex-wrap gap-2" role="group" aria-label="Filter by tag">
        <Chip v-for="t in allTags" :key="t" :pressed="tag === t" @update:pressed="tag = t">
          {{ t }}
        </Chip>
      </div>
    </div>

    <ul class="list-unstyled mb-0 border-top">
      <li v-if="list.length === 0" class="py-5 text-center fg-3">No threads match. Try another tag.</li>
      <template v-else>
        <li v-for="t in list" :key="t.id" class="border-bottom py-3">
          <a href="#" class="text-decoration-none fg-body d-flex flex-column gap-2">
            <div class="d-flex align-items-start justify-content-between gap-3">
              <div class="d-flex align-items-center gap-2 min-w-0">
                <Pin v-if="t.pinned" :size="14" class="fg-3 flex-shrink-0" aria-label="Pinned" />
                <span class="fw-medium text-truncate">{{ t.title }}</span>
              </div>
              <span class="fg-3 small flex-shrink-0 d-flex align-items-center gap-1">
                <MessageSquare :size="14" aria-hidden="true" />
                {{ t.replies }}
              </span>
            </div>
            <div class="d-flex flex-wrap align-items-center gap-2">
              <Badge v-for="tagName in t.tags" :key="tagName" variant="outline">{{ tagName }}</Badge>
              <span class="fg-3 small ms-auto">{{ t.author }} · {{ t.activity }}</span>
            </div>
          </a>
        </li>
      </template>
    </ul>
  </main>
</template>
