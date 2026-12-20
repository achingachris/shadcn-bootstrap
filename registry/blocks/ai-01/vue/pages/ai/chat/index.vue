<script setup lang="ts">
import { ref } from "vue";
import { ArrowUp, Sparkles } from "@lucide/vue";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageHeader,
} from "@/components/ui/message";
import { MessageScroller, MessageScrollerContent } from "@/components/ui/message-scroller";
import { Textarea } from "@/components/ui/textarea";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
};

const prompt = ref("");
const messages = ref<ChatMessage[]>([]);

function send() {
  const text = prompt.value.trim();
  if (!text) return;
  const user: ChatMessage = { id: `u-${Date.now()}`, role: "user", text };
  const assistant: ChatMessage = {
    id: `a-${Date.now()}`,
    role: "assistant",
    text: "I can help with that. Share more context or attach a file when you are ready.",
  };
  messages.value = [...messages.value, user, assistant];
  prompt.value = "";
}

function onKeyDown(event: KeyboardEvent) {
  if (event.key !== "Enter" || event.shiftKey || event.ctrlKey || event.metaKey || event.altKey) return;
  event.preventDefault();
  if (event.isComposing || event.keyCode === 229) return;
  if (!event.repeat) send();
}
</script>

<template>
  <div class="min-vh-100 d-flex flex-column bg-body">
    <header class="px-4 py-3 border-bottom d-flex align-items-center justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-0">Assistant</p>
        <h1 class="h5 mb-0" style="letter-spacing: -0.03em">Northwind Copilot</h1>
      </div>
      <span class="small fg-3">AI generated replies</span>
    </header>

    <MessageScroller class="flex-grow-1" style="min-height: 0">
      <MessageScrollerContent class="px-4 py-5 mx-auto w-100 d-flex flex-column gap-5" style="max-width: 42rem">
        <Empty v-if="messages.length === 0" class="my-auto py-11">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Sparkles :size="20" aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>Ask anything about your workspace</EmptyTitle>
            <EmptyDescription>
              Draft briefs, summarize threads, or check release notes. Replies are labeled as AI generated.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button type="button" variant="outline" size="sm" @click="prompt = 'Summarize open briefs for this week'">
              Try a prompt
            </Button>
          </EmptyContent>
        </Empty>
        <template v-else>
          <template v-for="message in messages" :key="message.id">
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
                <MessageHeader>Northwind Copilot</MessageHeader>
                <Bubble variant="secondary">
                  <BubbleContent>{{ message.text }}</BubbleContent>
                </Bubble>
                <MessageFooter>
                  <span class="fg-3">AI generated</span>
                </MessageFooter>
              </MessageContent>
            </Message>
          </template>
        </template>
      </MessageScrollerContent>
    </MessageScroller>

    <div class="border-top px-4 py-3">
      <form class="mx-auto w-100 d-flex flex-column gap-2" style="max-width: 42rem" @submit.prevent="send">
        <label for="ai-01-prompt" class="visually-hidden">Message</label>
        <div class="border bg-1 p-2 d-flex flex-column gap-2" style="border-radius: var(--radius)">
          <Textarea
            id="ai-01-prompt"
            v-model="prompt"
            :rows="3"
            placeholder="Message Northwind Copilot..."
            class="border-0 shadow-none bg-transparent"
            @keydown="onKeyDown"
          />
          <div class="d-flex justify-content-end">
            <Button type="submit" size="sm" :disabled="!prompt.trim()" aria-label="Send message">
              <ArrowUp :size="14" aria-hidden="true" />
              Send
            </Button>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>
