<script setup lang="ts">
import { computed, ref } from "vue";
import { Bell } from "@lucide/vue";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Item = { id: string; name: string; initials: string; text: string; time: string; unread: boolean; kind: "all" | "mentions" };

const seed: Item[] = [
  { id: "1", name: "Mei Lin", initials: "ML", text: "mentioned you in Pricing copy", time: "2m", unread: true, kind: "mentions" },
  { id: "2", name: "Design critique", initials: "DC", text: "New message in the thread", time: "18m", unread: true, kind: "all" },
  { id: "3", name: "Samir Rahman", initials: "SR", text: "accepted your invite", time: "1h", unread: false, kind: "all" },
  { id: "4", name: "Elena Voss", initials: "EV", text: "mentioned you in Cover review", time: "3h", unread: true, kind: "mentions" },
];

const tabs = ["all", "mentions"] as const;

const items = ref<Item[]>(seed);
const unread = computed(() => items.value.filter((i) => i.unread).length);

const list = (kind: "all" | "mentions") => items.value.filter((i) => (kind === "all" ? true : i.kind === "mentions"));

function markAllRead() {
  items.value = items.value.map((i) => ({ ...i, unread: false }));
}

function markRead(id: string) {
  items.value = items.value.map((x) => (x.id === id ? { ...x, unread: false } : x));
}
</script>

<template>
  <main class="p-4 md:p-7 d-flex justify-content-center">
    <DropdownMenu>
      <DropdownMenuTrigger
        :as="Button"
        type="button"
        variant="outline"
        class="position-relative"
        :aria-label="`Notifications${unread ? `, ${unread} unread` : ''}`"
        data-bs-placement="bottom-end"
        data-bs-strategy="fixed"
      >
        <Bell :size="16" aria-hidden="true" />
        Notifications
        <Badge v-if="unread > 0" class="ms-1">{{ unread }}</Badge>
      </DropdownMenuTrigger>
      <DropdownMenuContent class="p-0" style="width: 22rem">
        <div class="px-3 py-2 d-flex align-items-center justify-content-between">
          <DropdownMenuLabel class="p-0">Notifications</DropdownMenuLabel>
          <Button type="button" size="sm" variant="ghost" :disabled="unread === 0" @click="markAllRead">
            Mark all read
          </Button>
        </div>
        <DropdownMenuSeparator class="my-0" />
        <Tabs default-value="all" class="px-2 pb-2 pt-2">
          <TabsList class="w-100">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="mentions">Mentions</TabsTrigger>
          </TabsList>
          <TabsContent v-for="tab in tabs" :key="tab" :value="tab" class="mt-2">
            <ul class="list-unstyled mb-0">
              <li v-if="list(tab).length === 0" class="px-2 py-4 text-center fg-3 small">You are caught up.</li>
              <template v-else>
                <li v-for="i in list(tab)" :key="i.id">
                  <button
                    type="button"
                    class="w-100 border-0 text-start d-flex gap-3 px-2 py-2"
                    :style="{
                      background: i.unread ? 'var(--muted)' : 'transparent',
                      color: 'var(--foreground)',
                      borderRadius: 'var(--radius)',
                      cursor: 'pointer',
                    }"
                    @click="markRead(i.id)"
                  >
                    <Avatar><AvatarFallback>{{ i.initials }}</AvatarFallback></Avatar>
                    <span class="min-w-0">
                      <span class="d-block small">
                        <strong>{{ i.name }}</strong> {{ i.text }}
                      </span>
                      <span class="fg-3" style="font-size: 0.75rem">{{ i.time }}</span>
                    </span>
                  </button>
                </li>
              </template>
            </ul>
          </TabsContent>
        </Tabs>
      </DropdownMenuContent>
    </DropdownMenu>
  </main>
</template>
