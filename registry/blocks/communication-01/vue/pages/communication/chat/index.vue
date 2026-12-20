<script setup lang="ts">
import { computed, ref } from "vue";
import { Search } from "@lucide/vue";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

const threads = [
  { id: "t1", name: "Design critique", initials: "DC", preview: "Ship the cover variants before Friday.", time: "2m", unread: 2, online: true },
  { id: "t2", name: "Mei Lin", initials: "ML", preview: "Attached the pricing sheet.", time: "18m", unread: 0, online: true },
  { id: "t3", name: "Release notes", initials: "RN", preview: "Can we keep the changelog short?", time: "1h", unread: 0, online: false },
  { id: "t4", name: "Samir Rahman", initials: "SR", preview: "Staging is green on EU.", time: "Yesterday", unread: 1, online: false },
];

const messages = [
  { id: "m1", from: "them", text: "Cover A reads cleaner in dark mode. Can we keep that?", time: "10:02" },
  { id: "m2", from: "me", text: "Yes. I will drop B and keep the monochrome lockup.", time: "10:04" },
  { id: "m3", from: "them", text: "Ship the cover variants before Friday.", time: "10:05" },
];

const unreadCount = threads.filter((t) => t.unread).length;

const activeId = ref("t1");
const query = ref("");
const active = computed(() => threads.find((t) => t.id === activeId.value) ?? threads[0]);
const filtered = computed(() => threads.filter((t) => t.name.toLowerCase().includes(query.value.toLowerCase())));
</script>

<template>
  <main class="p-4 md:p-7">
    <div :class="$style.layout">
      <aside :class="$style.list" aria-label="Conversations">
        <div class="p-3 d-flex flex-column gap-3">
          <div class="d-flex align-items-center justify-content-between">
            <h1 class="h6 mb-0">Messages</h1>
            <Badge variant="outline">{{ unreadCount }} new</Badge>
          </div>
          <div class="position-relative">
            <Search :size="14" class="position-absolute top-50 translate-middle-y ms-3 fg-3" aria-hidden="true" />
            <Input
              v-model="query"
              placeholder="Search threads"
              aria-label="Search threads"
              class="ps-9"
              style="padding-inline-start: 2.25rem"
            />
          </div>
        </div>
        <ScrollArea style="height: 24rem">
          <ul class="list-unstyled mb-0">
            <li v-for="t in filtered" :key="t.id">
              <button
                type="button"
                :data-active="t.id === activeId ? 'true' : 'false'"
                :class="['w-100 text-start border-0 p-3 d-flex gap-3', $style.threadBtn]"
                style="background: transparent; color: var(--foreground); cursor: pointer"
                @click="activeId = t.id"
              >
                <Avatar>
                  <AvatarFallback>{{ t.initials }}</AvatarFallback>
                </Avatar>
                <span class="min-w-0 flex-grow-1">
                  <span class="d-flex justify-content-between gap-2">
                    <span class="fw-medium small text-truncate">{{ t.name }}</span>
                    <span class="fg-3" style="font-size: 0.75rem">{{ t.time }}</span>
                  </span>
                  <span class="d-flex justify-content-between gap-2 mt-1">
                    <span class="fg-3 text-truncate" style="font-size: 0.8rem">{{ t.preview }}</span>
                    <Badge v-if="t.unread > 0">{{ t.unread }}</Badge>
                  </span>
                </span>
              </button>
            </li>
          </ul>
        </ScrollArea>
      </aside>

      <section class="d-flex flex-column min-w-0" :aria-label="`Conversation with ${active.name}`">
        <header class="px-4 py-3 d-flex align-items-center justify-content-between border-bottom">
          <div class="d-flex align-items-center gap-3">
            <Avatar>
              <AvatarFallback>{{ active.initials }}</AvatarFallback>
            </Avatar>
            <div>
              <p class="mb-0 fw-medium">{{ active.name }}</p>
              <p class="mb-0 fg-3 small">{{ active.online ? "Online" : "Away" }}</p>
            </div>
          </div>
          <Button type="button" variant="outline" size="sm">Details</Button>
        </header>
        <div class="flex-grow-1 p-4 d-flex flex-column gap-3">
          <div
            v-for="m in messages"
            :key="m.id"
            :class="['d-flex', m.from === 'me' ? 'justify-content-end' : 'justify-content-start']"
          >
            <div
              class="px-3 py-2"
              :style="{
                maxWidth: '28rem',
                borderRadius: 'var(--radius)',
                background: m.from === 'me' ? 'var(--foreground)' : 'var(--muted)',
                color: m.from === 'me' ? 'var(--background)' : 'var(--foreground)',
              }"
            >
              <p class="mb-1 small" style="color: inherit; line-height: 1.5">{{ m.text }}</p>
              <p class="mb-0" style="font-size: 0.7rem; opacity: 0.7; color: inherit">{{ m.time }}</p>
            </div>
          </div>
        </div>
        <Separator />
        <form class="p-3 d-flex gap-2" @submit.prevent>
          <Input aria-label="Message" placeholder="Write a message" class="flex-grow-1" />
          <Button type="submit">Send</Button>
        </form>
      </section>
    </div>
  </main>
</template>

<style module>
@layer custom {
  .layout {
    display: grid;
    grid-template-columns: minmax(14rem, 18rem) minmax(0, 1fr);
    min-height: 36rem;
    background: var(--background);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    overflow: hidden;
  }

  .list {
    border-inline-end: 1px solid var(--border);
    background: var(--muted);
  }

  .threadBtn[data-active="true"] {
    background: var(--background);
  }

  @media (max-width: 767.98px) {
    .layout {
      grid-template-columns: 1fr;
      min-height: auto;
    }

    .list {
      border-inline-end: 0;
      border-bottom: 1px solid var(--border);
      max-height: 14rem;
    }
  }
}
</style>
