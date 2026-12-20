<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from "vue";
import { Check, Copy, Pencil, RefreshCw } from "@lucide/vue";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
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

const VERSIONS = [
  "Lead with the revoke path, then the 14-day expiry, then the seat-free benefit.",
  "External reviewers get a signed link scoped to one brief. Links expire in 14 days and can be revoked instantly.",
  "Issue a time-boxed review link. No workspace seat required. Owners revoke in one click.",
];

const version = ref(0);
const editing = ref(false);
const draft = ref(VERSIONS[0]);
const copied = ref(false);
const texts = ref([...VERSIONS]);
let copyTimer: number | null = null;

onBeforeUnmount(() => {
  if (copyTimer != null) window.clearTimeout(copyTimer);
});

const current = computed(() => texts.value[version.value]);

function regenerate() {
  editing.value = false;
  version.value = (version.value + 1) % texts.value.length;
}

function saveEdit() {
  const next = draft.value.trim();
  if (!next) return;
  texts.value = texts.value.map((item, index) => (index === version.value ? next : item));
  editing.value = false;
}

function startEdit() {
  draft.value = current.value;
  editing.value = true;
}

function cancelEdit() {
  draft.value = current.value;
  editing.value = false;
}

async function copy() {
  try {
    await navigator.clipboard.writeText(current.value);
    copied.value = true;
    if (copyTimer != null) window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(() => {
      copied.value = false;
    }, 1500);
  } catch {
    copied.value = false;
  }
}
</script>

<template>
  <div class="min-vh-100 d-flex flex-column bg-body">
    <header class="px-4 py-3 border-bottom d-flex flex-wrap align-items-center justify-content-between gap-3">
      <div>
        <p class="small fg-3 mb-0">Response controls</p>
        <h1 class="h5 mb-0" style="letter-spacing: -0.03em">Regenerate, edit, copy</h1>
      </div>
      <Badge variant="outline">Version {{ version + 1 }} of {{ texts.length }}</Badge>
    </header>

    <MessageScroller class="flex-grow-1" style="min-height: 0">
      <MessageScrollerContent class="px-4 py-5 mx-auto w-100 d-flex flex-column gap-5" style="max-width: 42rem">
        <Message align="end">
          <MessageAvatar>
            <Avatar size="sm">
              <AvatarFallback>You</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <Bubble align="end">
              <BubbleContent>Rewrite the guest review links blurb for an exec brief.</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>

        <Message>
          <MessageAvatar>
            <Avatar size="sm">
              <AvatarFallback>AI</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <MessageHeader>Assistant</MessageHeader>
            <div v-if="editing" class="d-flex flex-column gap-2">
              <label for="ai-14-edit" class="visually-hidden">Edit reply</label>
              <Textarea id="ai-14-edit" v-model="draft" :rows="4" />
              <div class="d-flex gap-2">
                <Button type="button" size="sm" @click="saveEdit">Save version</Button>
                <Button type="button" size="sm" variant="ghost" @click="cancelEdit">Cancel</Button>
              </div>
            </div>
            <Bubble v-else variant="secondary">
              <BubbleContent>{{ current }}</BubbleContent>
            </Bubble>
            <MessageFooter>
              <div class="d-flex flex-wrap align-items-center gap-1" role="group" aria-label="Reply actions">
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  :disabled="version === 0"
                  aria-label="Previous version"
                  @click="version = Math.max(0, version - 1)"
                >
                  Prev
                </Button>
                <span class="small fg-3 px-1" style="font-variant-numeric: tabular-nums">
                  {{ version + 1 }}/{{ texts.length }}
                </span>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  :disabled="version === texts.length - 1"
                  aria-label="Next version"
                  @click="version = Math.min(texts.length - 1, version + 1)"
                >
                  Next
                </Button>
                <Button type="button" size="sm" variant="ghost" @click="regenerate">
                  <RefreshCw :size="14" aria-hidden="true" />
                  Regenerate
                </Button>
                <Button type="button" size="sm" variant="ghost" @click="startEdit">
                  <Pencil :size="14" aria-hidden="true" />
                  Edit
                </Button>
                <Button type="button" size="sm" variant="ghost" @click="copy">
                  <Check v-if="copied" :size="14" aria-hidden="true" />
                  <Copy v-else :size="14" aria-hidden="true" />
                  {{ copied ? "Copied" : "Copy" }}
                </Button>
              </div>
            </MessageFooter>
          </MessageContent>
        </Message>
      </MessageScrollerContent>
    </MessageScroller>
  </div>
</template>
