<script setup lang="ts">
import { computed, ref } from "vue";
import { Keyboard, Search } from "@lucide/vue";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { Separator } from "@/components/ui/separator";

const shortcuts = [
  { id: "s1", action: "Open command palette", keys: ["⌘", "K"], group: "General" },
  { id: "s2", action: "Save draft", keys: ["⌘", "S"], group: "General" },
  { id: "s3", action: "Search workspace", keys: ["/", ""], group: "General" },
  { id: "s4", action: "New document", keys: ["⌘", "N"], group: "Editing" },
  { id: "s5", action: "Bold selection", keys: ["⌘", "B"], group: "Editing" },
  { id: "s6", action: "Toggle sidebar", keys: ["⌘", "\\"], group: "Navigation" },
  { id: "s7", action: "Go to inbox", keys: ["G", "I"], group: "Navigation" },
  { id: "s8", action: "Go to settings", keys: ["G", ","], group: "Navigation" },
];

const query = ref("");

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return shortcuts;
  return shortcuts.filter(
    (item) =>
      item.action.toLowerCase().includes(q) ||
      item.group.toLowerCase().includes(q) ||
      item.keys.join("").toLowerCase().includes(q),
  );
});

const groups = computed(() => [...new Set(filtered.value.map((item) => item.group))]);
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto" style="max-width: 40rem">
    <header class="mb-5">
      <p class="fg-3 small mb-1">Productivity</p>
      <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Keyboard shortcuts</h1>
      <p class="fg-3 mb-0">Search the catalog from a dialog you can open anywhere.</p>
    </header>

    <Dialog>
      <DialogTrigger :as="Button" type="button">
        <Keyboard :size="16" aria-hidden="true" />
        View shortcuts
      </DialogTrigger>
      <DialogContent class="p-0 overflow-hidden" style="width: min(100%, 32rem)">
        <DialogHeader class="px-4 pt-4 pb-0">
          <DialogTitle>Keyboard shortcuts</DialogTitle>
          <DialogDescription>Filter by action, group, or key.</DialogDescription>
        </DialogHeader>
        <div class="px-4 py-3">
          <label class="visually-hidden" for="shortcut-search">Search shortcuts</label>
          <div class="position-relative">
            <Search
              :size="16"
              aria-hidden="true"
              class="position-absolute top-50 translate-middle-y ms-3 fg-3"
            />
            <Input
              id="shortcut-search"
              v-model="query"
              placeholder="Search shortcuts"
              class="ps-9"
              style="padding-inline-start: 2.25rem"
            />
          </div>
        </div>
        <Separator />
        <div class="px-4 py-3 overflow-auto" style="max-height: 20rem">
          <p v-if="groups.length === 0" class="fg-3 small mb-0">No shortcuts match "{{ query }}".</p>
          <template v-else>
            <div v-for="group in groups" :key="group" class="mb-4">
              <p class="fg-3 small text-uppercase mb-2" style="letter-spacing: 0.06em">{{ group }}</p>
              <ul class="list-unstyled mb-0">
                <li
                  v-for="item in filtered.filter((entry) => entry.group === group)"
                  :key="item.id"
                  class="d-flex align-items-center justify-content-between gap-3 py-2 border-bottom"
                >
                  <span class="small">{{ item.action }}</span>
                  <KbdGroup>
                    <Kbd v-for="key in item.keys.filter(Boolean)" :key="`${item.id}-${key}`">{{ key }}</Kbd>
                  </KbdGroup>
                </li>
              </ul>
            </div>
          </template>
        </div>
      </DialogContent>
    </Dialog>
  </main>
</template>
