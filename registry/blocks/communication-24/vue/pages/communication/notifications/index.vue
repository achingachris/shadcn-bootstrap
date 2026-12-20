<script setup lang="ts">
import { computed, ref } from "vue";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Chip } from "@/components/ui/chip";

type Note = {
  id: string;
  group: "Today" | "Yesterday" | "Earlier";
  name: string;
  initials: string;
  text: string;
  type: "mention" | "message" | "system";
  unread: boolean;
};

const seed: Note[] = [
  { id: "1", group: "Today", name: "Mei Lin", initials: "ML", text: "mentioned you in Pricing copy", type: "mention", unread: true },
  { id: "2", group: "Today", name: "Design critique", initials: "DC", text: "sent a new message", type: "message", unread: true },
  { id: "3", group: "Yesterday", name: "System", initials: "SY", text: "Weekly digest is ready", type: "system", unread: false },
  { id: "4", group: "Yesterday", name: "Elena Voss", initials: "EV", text: "mentioned you in Cover review", type: "mention", unread: true },
  { id: "5", group: "Earlier", name: "Samir Rahman", initials: "SR", text: "accepted your invite", type: "message", unread: false },
  { id: "6", group: "Earlier", name: "System", initials: "SY", text: "Security alert: new login", type: "system", unread: false },
];

const filters = ["all", "unread", "mention", "message", "system"] as const;

const items = ref<Note[]>([...seed]);
const filter = ref<(typeof filters)[number]>("all");
const selected = ref<string[]>([]);

const visible = computed(() =>
  items.value.filter((n) => {
    if (filter.value === "all") return true;
    if (filter.value === "unread") return n.unread;
    return n.type === filter.value;
  }),
);

const groups = computed(() => {
  const order: Note["group"][] = ["Today", "Yesterday", "Earlier"];
  return order
    .map((g) => ({ name: g, items: visible.value.filter((n) => n.group === g) }))
    .filter((g) => g.items.length > 0);
});

const unreadCount = computed(() => items.value.filter((i) => i.unread).length);
const allVisibleSelected = computed(
  () => visible.value.length > 0 && visible.value.every((n) => selected.value.includes(n.id)),
);

function toggleAllVisible(checked: boolean) {
  const ids = visible.value.map((n) => n.id);
  selected.value = checked
    ? Array.from(new Set([...selected.value, ...ids]))
    : selected.value.filter((id) => !ids.includes(id));
}

function toggleOne(id: string, checked: boolean | undefined) {
  selected.value = checked ? [...selected.value, id] : selected.value.filter((x) => x !== id);
}

function bulkRead() {
  items.value = items.value.map((n) => (selected.value.includes(n.id) ? { ...n, unread: false } : n));
  selected.value = [];
}

function bulkDelete() {
  items.value = items.value.filter((n) => !selected.value.includes(n.id));
  selected.value = [];
}

function markRead(id: string) {
  items.value = items.value.map((x) => (x.id === id ? { ...x, unread: false } : x));
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 44rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">Inbox</p>
        <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Notification center</h1>
      </div>
      <Badge variant="outline">{{ unreadCount }} unread</Badge>
    </header>

    <div class="d-flex flex-wrap gap-2" role="group" aria-label="Filter notifications">
      <Chip v-for="f in filters" :key="f" :pressed="filter === f" class="text-capitalize" @update:pressed="filter = f">
        {{ f }}
      </Chip>
    </div>

    <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 border p-2" style="border-radius: var(--radius)">
      <label class="d-flex align-items-center gap-2 mb-0 px-1">
        <Checkbox
          :model-value="allVisibleSelected"
          aria-label="Select all visible"
          @update:model-value="(c) => toggleAllVisible(!!c)"
        />
        <span class="small">Select all</span>
      </label>
      <div class="d-flex gap-2">
        <Button type="button" size="sm" variant="outline" :disabled="selected.length === 0" @click="bulkRead">
          Mark read
        </Button>
        <Button type="button" size="sm" variant="outline" :disabled="selected.length === 0" @click="bulkDelete">
          Delete
        </Button>
      </div>
    </div>

    <p v-if="groups.length === 0" class="fg-3 text-center py-5 mb-0">No notifications in this filter.</p>
    <template v-else>
      <section v-for="g in groups" :key="g.name" :aria-labelledby="`group-${g.name}`">
        <h2 :id="`group-${g.name}`" class="h6 fg-3 mb-2">{{ g.name }}</h2>
        <ul class="list-unstyled mb-0 border-top">
          <li v-for="n in g.items" :key="n.id" class="border-bottom py-3 d-flex align-items-start gap-3">
            <Checkbox
              :model-value="selected.includes(n.id)"
              :aria-label="`Select notification from ${n.name}`"
              class="mt-2"
              @update:model-value="(c) => toggleOne(n.id, c)"
            />
            <Avatar><AvatarFallback>{{ n.initials }}</AvatarFallback></Avatar>
            <button
              type="button"
              class="border-0 bg-transparent text-start flex-grow-1 p-0"
              style="color: var(--foreground); cursor: pointer"
              @click="markRead(n.id)"
            >
              <span class="d-flex align-items-center gap-2 mb-1">
                <span class="fw-medium">{{ n.name }}</span>
                <Badge v-if="n.unread">New</Badge>
                <Badge variant="outline" class="text-capitalize">{{ n.type }}</Badge>
              </span>
              <span class="d-block">{{ n.text }}</span>
            </button>
          </li>
        </ul>
      </section>
    </template>
  </main>
</template>
