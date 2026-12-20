<script setup lang="ts">
import { computed, ref } from "vue";
import { Check } from "@lucide/vue";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Item {
  id: string;
  title: string;
  body: string;
  time: string;
  category: string;
  unread: boolean;
}

const seed: Item[] = [
  { id: "n1", title: "Production deploy succeeded", body: "v2.18.0 is live across all 4 regions.", time: "4m ago", category: "Deploy", unread: true },
  { id: "n2", title: "Amara Osei requested review", body: "PR #482: Token bridge contrast audit.", time: "27m ago", category: "Review", unread: true },
  { id: "n3", title: "Usage alert: API requests at 84%", body: "8.4M of 10M monthly quota consumed.", time: "2h ago", category: "Quota", unread: true },
  { id: "n4", title: "Invoice INV-2026-0419 paid", body: "$4,800.00 settled via ACH.", time: "Yesterday", category: "Billing", unread: false },
];

const items = ref<Item[]>(seed);
const tab = ref<"all" | "unread">("all");

const unreadCount = computed(() => items.value.filter((item) => item.unread).length);
const visible = computed(() => (tab.value === "unread" ? items.value.filter((item) => item.unread) : items.value));

const markRead = (id: string) => {
  items.value = items.value.map((item) => (item.id === id ? { ...item, unread: false } : item));
};

const markAllRead = () => {
  items.value = items.value.map((item) => ({ ...item, unread: false }));
};
</script>

<template>
  <main class="p-4 md:p-7 mx-auto" style="max-width: 46rem">
    <section class="border" style="border-radius: var(--radius)">
      <header class="p-4 border-bottom d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div class="d-flex align-items-center gap-2">
          <h1 class="h5 mb-0">Notifications</h1>
          <Badge :variant="unreadCount > 0 ? 'default' : 'outline'">{{ unreadCount }} unread</Badge>
        </div>
        <div class="d-flex align-items-center gap-2">
          <Button type="button" size="sm" :variant="tab === 'all' ? 'secondary' : 'ghost'" @click="tab = 'all'">All</Button>
          <Button type="button" size="sm" :variant="tab === 'unread' ? 'secondary' : 'ghost'" @click="tab = 'unread'">Unread</Button>
          <Button type="button" size="sm" variant="outline" :disabled="unreadCount === 0" @click="markAllRead">
            <Check :size="14" aria-hidden="true" />
            Mark all read
          </Button>
        </div>
      </header>

      <p v-if="visible.length === 0" class="p-5 text-center fg-3 small mb-0">You are all caught up.</p>
      <ul v-else class="list-unstyled mb-0">
        <li
          v-for="(item, idx) in visible"
          :key="item.id"
          :class="['p-4 d-flex flex-wrap align-items-start justify-content-between gap-3', { 'border-top': idx > 0 }]"
        >
          <div class="d-flex flex-column gap-1">
            <div class="d-flex align-items-center gap-2">
              <span class="fw-medium small">{{ item.title }}</span>
              <Badge v-if="item.unread" variant="default">New</Badge>
              <Badge variant="outline">{{ item.category }}</Badge>
            </div>
            <p class="fg-3 small mb-0">{{ item.body }}</p>
            <span class="fg-3" style="font-size: 0.75rem">{{ item.time }}</span>
          </div>
          <Button v-if="item.unread" type="button" size="sm" variant="ghost" @click="markRead(item.id)">Mark read</Button>
        </li>
      </ul>
    </section>
  </main>
</template>
