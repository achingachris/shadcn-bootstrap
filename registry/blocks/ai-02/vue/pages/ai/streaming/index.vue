<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { ArrowUp, Square } from "@lucide/vue";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageHeader,
} from "@/components/ui/message";
import { MessageScroller, MessageScrollerContent } from "@/components/ui/message-scroller";
import { Textarea } from "@/components/ui/textarea";

const FULL_REPLY =
  "Streaming keeps the wait short. Tokens arrive in order so you can read while the model finishes, then stop any time.";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  streaming?: boolean;
};

const prompt = ref("");
const messages = ref<ChatMessage[]>([
  {
    id: "seed-user",
    role: "user",
    text: "Why stream replies instead of waiting for the full answer?",
  },
]);
const streaming = ref(false);
let timer: number | null = null;
let index = 0;

function clearTimer() {
  if (timer != null) {
    window.clearInterval(timer);
    timer = null;
  }
}

function stop() {
  clearTimer();
  streaming.value = false;
  messages.value = messages.value.map((message) =>
    message.streaming ? { ...message, streaming: false } : message,
  );
}

function startStream(assistantId: string) {
  clearTimer();
  index = 0;
  streaming.value = true;
  timer = window.setInterval(() => {
    index += 1;
    const next = FULL_REPLY.slice(0, index);
    messages.value = messages.value.map((message) =>
      message.id === assistantId ? { ...message, text: next, streaming: true } : message,
    );
    if (index >= FULL_REPLY.length) {
      clearTimer();
      streaming.value = false;
      messages.value = messages.value.map((message) =>
        message.id === assistantId ? { ...message, text: FULL_REPLY, streaming: false } : message,
      );
    }
  }, 28);
}

function send() {
  const text = prompt.value.trim();
  if (!text || streaming.value) return;
  const assistantId = `a-${Date.now()}`;
  messages.value = [
    ...messages.value,
    { id: `u-${Date.now()}`, role: "user", text },
    { id: assistantId, role: "assistant", text: "", streaming: true },
  ];
  prompt.value = "";
  startStream(assistantId);
}

// Streams the seeded reply once the page is in the browser, as React's effect does.
onMounted(() => {
  const assistantId = "seed-assistant";
  if (!messages.value.some((message) => message.id === assistantId)) {
    messages.value = [...messages.value, { id: assistantId, role: "assistant", text: "", streaming: true }];
  }
  startStream(assistantId);
});

onBeforeUnmount(clearTimer);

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
        <p class="fg-3 small mb-0">Live reply</p>
        <h1 class="h5 mb-0" style="letter-spacing: -0.03em">Streaming chat</h1>
      </div>
      <Button v-if="streaming" type="button" variant="outline" size="sm" @click="stop">
        <Square :size="12" aria-hidden="true" />
        Stop
      </Button>
      <span v-else class="small fg-3">AI generated</span>
    </header>

    <MessageScroller class="flex-grow-1" style="min-height: 0" :aria-busy="streaming || undefined">
      <MessageScrollerContent class="px-4 py-5 mx-auto w-100 d-flex flex-column gap-5" style="max-width: 42rem">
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
              <MessageHeader>Assistant</MessageHeader>
              <Bubble variant="secondary">
                <BubbleContent aria-live="polite"
                  >{{ message.text }}<span v-if="message.streaming" :class="$style.caret" aria-hidden="true"
                /></BubbleContent>
              </Bubble>
              <MessageFooter>
                <span class="fg-3">{{ message.streaming ? "Generating..." : "AI generated" }}</span>
              </MessageFooter>
            </MessageContent>
          </Message>
        </template>
      </MessageScrollerContent>
    </MessageScroller>

    <div class="border-top px-4 py-3">
      <form class="mx-auto w-100" style="max-width: 42rem" @submit.prevent="send">
        <label for="ai-02-prompt" class="visually-hidden">Message</label>
        <div class="border bg-1 p-2 d-flex flex-column gap-2" style="border-radius: var(--radius)">
          <Textarea
            id="ai-02-prompt"
            v-model="prompt"
            :rows="2"
            placeholder="Ask a follow-up..."
            :disabled="streaming"
            class="border-0 shadow-none bg-transparent"
            @keydown="onKeyDown"
          />
          <div class="d-flex justify-content-between align-items-center gap-2">
            <span class="small fg-3">{{ streaming ? "Press Stop to cancel" : "Enter to send" }}</span>
            <Button v-if="streaming" type="button" variant="outline" size="sm" aria-label="Stop generating" @click="stop">
              <Square :size="12" aria-hidden="true" />
              Stop
            </Button>
            <Button v-else type="submit" size="sm" :disabled="!prompt.trim()" aria-label="Send message">
              <ArrowUp :size="14" aria-hidden="true" />
              Send
            </Button>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>

<style module>
@layer custom {
  .caret {
    display: inline-block;
    width: 0.45ch;
    height: 1.1em;
    margin-inline-start: 0.1ch;
    vertical-align: text-bottom;
    background: currentColor;
    animation: ai02-blink 1s steps(1, end) infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    .caret {
      animation: none;
      opacity: 0.7;
    }
  }
}

@keyframes ai02-blink {
  50% {
    opacity: 0;
  }
}
</style>
