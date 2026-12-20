<script setup lang="ts">
import { Check, CheckCheck, CornerUpLeft } from "@lucide/vue";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import { Message, MessageAvatar, MessageContent, MessageFooter, MessageGroup, MessageHeader } from "@/components/ui/message";

type BubbleItem = {
  id: string;
  text: string;
  time: string;
  receipt: "sent" | "delivered" | "read";
  reply?: string;
};

const groups: {
  id: string;
  align: "start" | "end";
  name: string;
  initials: string;
  items: BubbleItem[];
}[] = [
  {
    id: "g1",
    align: "start",
    name: "Mei Lin",
    initials: "ML",
    items: [
      { id: "1", text: "Pricing sheet is in the drive folder.", time: "09:41", receipt: "read" },
      { id: "2", text: "I flagged the annual discount row in yellow.", time: "09:42", receipt: "read", reply: "Can you check the EU column?" },
    ],
  },
  {
    id: "g2",
    align: "end",
    name: "You",
    initials: "YA",
    items: [
      { id: "3", text: "Got it. I will review before standup.", time: "09:44", receipt: "delivered" },
      { id: "4", text: "The EU column looks right after the tax fix.", time: "09:48", receipt: "sent" },
    ],
  },
];
</script>

<template>
  <main class="p-4 md:p-7 mx-auto" style="max-width: 40rem">
    <header class="mb-4 d-flex align-items-end justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">Thread</p>
        <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Message grouping</h1>
      </div>
      <p class="fg-3 small mb-0">Today</p>
    </header>

    <MessageGroup class="d-flex flex-column gap-4">
      <Message v-for="group in groups" :key="group.id" :align="group.align" class="d-flex gap-2 align-items-end">
        <MessageAvatar v-if="group.align === 'start'">
          <Avatar>
            <AvatarFallback>{{ group.initials }}</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent class="d-flex flex-column gap-1" style="max-width: min(100%, 22rem)">
          <MessageHeader class="small fg-3 px-1">{{ group.name }}</MessageHeader>
          <BubbleGroup class="d-flex flex-column gap-1">
            <Bubble
              v-for="item in group.items"
              :key="item.id"
              :align="group.align"
              :variant="group.align === 'end' ? 'default' : 'muted'"
            >
              <div
                v-if="item.reply"
                class="px-3 pt-2 small fg-3 border-bottom"
                style="border-color: color-mix(in oklab, currentColor 20%, transparent)"
              >
                <CornerUpLeft :size="12" class="me-1" aria-hidden="true" />
                {{ item.reply }}
              </div>
              <BubbleContent class="px-3 py-2">
                <p class="mb-0 small" style="line-height: 1.5">{{ item.text }}</p>
              </BubbleContent>
              <BubbleReactions :align="group.align === 'end' ? 'end' : 'start'" class="px-1">
                <MessageFooter class="d-flex align-items-center gap-1 fg-3" style="font-size: 0.7rem">
                  <span>{{ item.time }}</span>
                  <template v-if="group.align === 'end'">
                    <CheckCheck v-if="item.receipt === 'read'" :size="12" aria-label="Read" />
                    <CheckCheck v-else-if="item.receipt === 'delivered'" :size="12" aria-label="Delivered" class="fg-3" />
                    <Check v-else :size="12" aria-label="Sent" class="fg-3" />
                  </template>
                </MessageFooter>
              </BubbleReactions>
            </Bubble>
          </BubbleGroup>
          <Button v-if="group.align === 'start'" type="button" variant="ghost" size="sm" class="align-self-start">
            <CornerUpLeft :size="14" aria-hidden="true" />
            Reply
          </Button>
        </MessageContent>
      </Message>
    </MessageGroup>
  </main>
</template>
