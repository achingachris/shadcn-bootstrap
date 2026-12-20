<script setup lang="ts">
import { computed, ref } from "vue";
import { Plus, Search } from "@lucide/vue";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Input } from "@/components/ui/input";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageHeader,
} from "@/components/ui/message";
import { MessageScroller, MessageScrollerContent } from "@/components/ui/message-scroller";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

type Conversation = {
  id: string;
  title: string;
  preview: string;
  dateGroup: "Today" | "Yesterday" | "Last 7 days";
  messages: { role: "user" | "assistant"; text: string }[];
};

const conversations: Conversation[] = [
  {
    id: "c1",
    title: "Release notes draft",
    preview: "Tighten the alpha.2 section",
    dateGroup: "Today",
    messages: [
      { role: "user", text: "Draft release notes for Bootstrap alpha.2 token changes." },
      {
        role: "assistant",
        text: "Lead with the color token rename, then call out the form control class map. Keep each bullet under two lines.",
      },
    ],
  },
  {
    id: "c2",
    title: "Sidebar density",
    preview: "Compact vs comfortable",
    dateGroup: "Today",
    messages: [
      { role: "user", text: "Compare compact and comfortable density for the history list." },
      {
        role: "assistant",
        text: "Compact fits twelve rows above the fold. Comfortable wins when titles wrap past one line.",
      },
    ],
  },
  {
    id: "c3",
    title: "Citation style",
    preview: "Numbered footnotes",
    dateGroup: "Yesterday",
    messages: [
      { role: "user", text: "Should citations be inline or in a side panel?" },
      {
        role: "assistant",
        text: "Use superscript numbers in the answer and keep the source list in a side panel for scanning.",
      },
    ],
  },
  {
    id: "c4",
    title: "Model routing",
    preview: "Fast vs deep agents",
    dateGroup: "Last 7 days",
    messages: [
      { role: "user", text: "When should we route to the deep research agent?" },
      {
        role: "assistant",
        text: "Route when the prompt asks for multi-source synthesis or more than three tool calls.",
      },
    ],
  },
];

const groups = ["Today", "Yesterday", "Last 7 days"] as const;

const query = ref("");
const activeId = ref("c1");
const draft = ref("");

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return conversations;
  return conversations.filter(
    (item) =>
      item.title.toLowerCase().includes(q) ||
      item.preview.toLowerCase().includes(q) ||
      item.messages.some((message) => message.text.toLowerCase().includes(q)),
  );
});

// Only the date groups that still have a conversation after the search.
const sections = computed(() =>
  groups
    .map((group) => ({ group, items: filtered.value.filter((item) => item.dateGroup === group) }))
    .filter((section) => section.items.length > 0),
);

const active = computed(() => conversations.find((item) => item.id === activeId.value) ?? conversations[0]!);
</script>

<template>
  <div :class="$style.shell">
    <aside :class="[$style.sidebar, 'd-flex flex-column bg-1']">
      <div class="p-3 d-flex flex-column gap-3">
        <div class="d-flex align-items-center justify-content-between gap-2">
          <h1 class="h6 mb-0" style="letter-spacing: -0.03em">History</h1>
          <Button type="button" size="sm" variant="outline" aria-label="New chat">
            <Plus :size="14" aria-hidden="true" />
            New
          </Button>
        </div>
        <div class="position-relative">
          <Search
            :size="14"
            aria-hidden="true"
            class="fg-3 position-absolute"
            style="inset-inline-start: 0.75rem; top: 50%; transform: translateY(-50%)"
          />
          <Input v-model="query" placeholder="Search conversations" aria-label="Search conversations" class="ps-7" />
        </div>
      </div>
      <Separator />
      <ScrollArea class="flex-grow-1" role="region" aria-label="Conversation list" style="min-height: 0">
        <div class="p-2 d-flex flex-column gap-3">
          <div v-for="section in sections" :key="section.group" class="d-flex flex-column gap-1">
            <p class="small fg-3 px-2 mb-1 text-uppercase" style="letter-spacing: 0.06em">{{ section.group }}</p>
            <button
              v-for="item in section.items"
              :key="item.id"
              type="button"
              :class="['btn btn-text text-start w-100 px-2 py-2', { [$style.active]: activeId === item.id }]"
              style="border-radius: var(--radius)"
              :aria-current="activeId === item.id ? 'true' : undefined"
              @click="activeId = item.id"
            >
              <span class="d-block fw-medium text-truncate">{{ item.title }}</span>
              <span class="d-block small fg-3 text-truncate">{{ item.preview }}</span>
            </button>
          </div>
          <p v-if="!filtered.length" class="small fg-3 px-2 mb-0" role="status">No conversations match "{{ query }}".</p>
        </div>
      </ScrollArea>
    </aside>

    <section class="d-flex flex-column min-vh-100" style="min-height: 0">
      <header class="px-4 py-3 border-bottom d-flex align-items-center justify-content-between gap-3">
        <div>
          <h2 class="h5 mb-0" style="letter-spacing: -0.03em">{{ active.title }}</h2>
          <p class="small fg-3 mb-0">AI chat · {{ active.dateGroup }}</p>
        </div>
        <Badge variant="outline">{{ filtered.length }} shown</Badge>
      </header>

      <MessageScroller class="flex-grow-1" style="min-height: 0">
        <MessageScrollerContent
          class="px-4 py-5 d-flex flex-column gap-5"
          style="max-width: 42rem; margin-inline: auto; width: 100%"
        >
          <template v-for="(message, index) in active.messages" :key="index">
            <Message v-if="message.role === 'user'" align="end">
              <MessageAvatar>
                <Avatar size="sm">
                  <AvatarFallback>You</AvatarFallback>
                </Avatar>
              </MessageAvatar>
              <MessageContent>
                <Bubble align="end">
                  <BubbleContent>{{ message.text }}</BubbleContent>
                </Bubble>
              </MessageContent>
            </Message>
            <Message v-else>
              <MessageAvatar>
                <Avatar size="sm">
                  <AvatarFallback>AI</AvatarFallback>
                </Avatar>
              </MessageAvatar>
              <MessageContent>
                <MessageHeader>Assistant</MessageHeader>
                <Bubble variant="secondary">
                  <BubbleContent>{{ message.text }}</BubbleContent>
                </Bubble>
              </MessageContent>
            </Message>
          </template>
        </MessageScrollerContent>
      </MessageScroller>

      <div class="border-top px-4 py-3">
        <label for="ai-03-prompt" class="visually-hidden">Continue conversation</label>
        <Textarea id="ai-03-prompt" v-model="draft" :rows="2" placeholder="Continue this thread..." />
      </div>
    </section>
  </div>
</template>

<style module>
@layer custom {
  .shell {
    min-height: 100vh;
    display: grid;
    grid-template-columns: minmax(15rem, 18rem) minmax(0, 1fr);
  }

  .sidebar {
    border-inline-end: 1px solid var(--border);
    min-height: 0;
  }

  .active {
    background: var(--accent);
    color: var(--accent-foreground);
  }

  .active :global(.fg-3) {
    color: inherit;
    opacity: 0.75;
  }

  @media (max-width: 767.98px) {
    .shell {
      grid-template-columns: 1fr;
    }

    .sidebar {
      border-inline-end: 0;
      border-bottom: 1px solid var(--border);
      max-height: 14rem;
    }
  }
}
</style>
