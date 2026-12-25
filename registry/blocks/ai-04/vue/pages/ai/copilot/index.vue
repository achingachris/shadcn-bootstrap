<script setup lang="ts">
import { ref } from "vue";
import { ArrowUp, PanelRightClose, Sparkles } from "@lucide/vue";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Chip } from "@/components/ui/chip";
import { Message, MessageAvatar, MessageContent, MessageHeader } from "@/components/ui/message";
import { MessageScroller, MessageScrollerContent } from "@/components/ui/message-scroller";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

const actions = ["Tighten the lead", "Add risks section", "Rewrite for execs"];

const open = ref(true);
const prompt = ref("");
const body = ref(
  "Guest Review Links let external clients comment on a single brief without a full workspace seat. Links expire in 14 days and can be revoked instantly.",
);
const replies = ref<{ role: "user" | "assistant"; text: string }[]>([
  {
    role: "assistant",
    text: "I can refine this brief in place. Select a section or ask for a rewrite.",
  },
]);

function ask(text: string) {
  const clean = text.trim();
  if (!clean) return;
  replies.value = [
    ...replies.value,
    { role: "user", text: clean },
    {
      role: "assistant",
      text: "Suggested edit: lead with the revoke path, then expiry, then the seat-free benefit. Want me to apply it to the document?",
    },
  ];
  prompt.value = "";
}
</script>

<template>
  <div :class="open ? $style.shell : undefined" :style="open ? undefined : { minHeight: '100vh' }">
    <section class="d-flex flex-column min-vh-100">
      <header class="px-4 py-3 border-bottom d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div>
          <p class="small fg-3 mb-0">Briefs / Q3 Launch</p>
          <h1 class="h4 mb-0" style="letter-spacing: -0.04em">Guest Review Links</h1>
        </div>
        <div class="d-flex align-items-center gap-2">
          <Badge variant="outline">Draft</Badge>
          <Button
            type="button"
            variant="outline"
            size="sm"
            :aria-pressed="open"
            :aria-label="open ? 'Hide copilot' : 'Show copilot'"
            @click="open = !open"
          >
            <Sparkles :size="14" aria-hidden="true" />
            Copilot
          </Button>
        </div>
      </header>

      <ScrollArea class="flex-grow-1" role="region" aria-label="Document" style="min-height: 0">
        <article class="px-4 md:px-7 py-7 mx-auto w-100" style="max-width: 40rem">
          <label for="ai-04-doc" class="visually-hidden">Document body</label>
          <Textarea
            id="ai-04-doc"
            v-model="body"
            :rows="14"
            class="border-0 shadow-none px-0"
            style="font-size: 1.0625rem; line-height: 1.7"
          />
        </article>
      </ScrollArea>
    </section>

    <aside v-if="open" :class="`${$style.panel} d-flex flex-column bg-1`">
      <div class="px-3 py-3 d-flex align-items-center justify-content-between gap-2">
        <div>
          <p class="small fg-3 mb-0">AI assistant</p>
          <h2 class="h6 mb-0">Copilot</h2>
        </div>
        <Button type="button" variant="ghost" size="icon" aria-label="Close copilot" @click="open = false">
          <PanelRightClose :size="16" aria-hidden="true" />
        </Button>
      </div>
      <Separator />
      <div class="px-3 py-3 d-flex flex-wrap gap-2">
        <Chip v-for="action in actions" :key="action" variant="outline" as="button" type="button" @click="ask(action)">
          {{ action }}
        </Chip>
      </div>
      <MessageScroller class="flex-grow-1" style="min-height: 0">
        <MessageScrollerContent class="px-3 pb-3 d-flex flex-column gap-4">
          <template v-for="(message, index) in replies" :key="index">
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
                <MessageHeader>Copilot</MessageHeader>
                <Bubble variant="secondary">
                  <BubbleContent>{{ message.text }}</BubbleContent>
                </Bubble>
              </MessageContent>
            </Message>
          </template>
        </MessageScrollerContent>
      </MessageScroller>
      <div class="border-top p-3">
        <form class="d-flex flex-column gap-2" @submit.prevent="ask(prompt)">
          <label for="ai-04-prompt" class="visually-hidden">Ask copilot</label>
          <Textarea id="ai-04-prompt" v-model="prompt" :rows="2" placeholder="Ask about this document..." />
          <div class="d-flex justify-content-end">
            <Button type="submit" size="sm" :disabled="!prompt.trim()">
              <ArrowUp :size="14" aria-hidden="true" />
              Ask
            </Button>
          </div>
        </form>
      </div>
    </aside>
  </div>
</template>

<style module>
@layer custom {
  .shell {
    min-height: 100vh;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(18rem, 22rem);
  }

  .panel {
    border-inline-start: 1px solid var(--border);
    min-height: 0;
  }

  @media (max-width: 991.98px) {
    .shell {
      grid-template-columns: 1fr;
    }

    .panel {
      border-inline-start: 0;
      border-top: 1px solid var(--border);
      min-height: 22rem;
    }
  }
}
</style>
