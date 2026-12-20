<script setup lang="ts">
import { computed, ref } from "vue";
import { ThumbsDown, ThumbsUp } from "@lucide/vue";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Field, FieldLabel } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageHeader,
} from "@/components/ui/message";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";

const reasons = [
  { id: "wrong", label: "Incorrect or outdated" },
  { id: "vague", label: "Too vague" },
  { id: "tone", label: "Wrong tone" },
  { id: "other", label: "Something else" },
];

const vote = ref<"up" | "down" | null>(null);
const reason = ref("wrong");
const detail = ref("");
const submitted = ref(false);

const reasonLabel = computed(() =>
  reason.value ? ` (${reasons.find((item) => item.id === reason.value)?.label ?? reason.value})` : "",
);

function choose(next: "up" | "down") {
  vote.value = next;
  submitted.value = false;
}

function cancel() {
  vote.value = null;
  detail.value = "";
}
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto" style="max-width: 40rem">
    <header class="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-5">
      <div>
        <p class="small fg-3 mb-1">Quality loop</p>
        <h1 class="h3 mb-0" style="letter-spacing: -0.04em">Rate this reply</h1>
      </div>
      <Badge variant="outline">AI generated</Badge>
    </header>

    <Message class="mb-5">
      <MessageAvatar>
        <Avatar size="sm">
          <AvatarFallback>AI</AvatarFallback>
        </Avatar>
      </MessageAvatar>
      <MessageContent>
        <MessageHeader>Assistant</MessageHeader>
        <Bubble variant="secondary">
          <BubbleContent>
            Use an unlayered bridge after Bootstrap, map colors onto `--bs-*`, and keep font tokens inside theme files so scoped themes can override them.
          </BubbleContent>
        </Bubble>
        <MessageFooter>
          <div class="d-flex align-items-center gap-1" role="group" aria-label="Message feedback">
            <Button
              type="button"
              size="icon-sm"
              :variant="vote === 'up' ? 'default' : 'ghost'"
              :aria-pressed="vote === 'up'"
              aria-label="Thumbs up"
              @click="choose('up')"
            >
              <ThumbsUp :size="14" aria-hidden="true" />
            </Button>
            <Button
              type="button"
              size="icon-sm"
              :variant="vote === 'down' ? 'default' : 'ghost'"
              :aria-pressed="vote === 'down'"
              aria-label="Thumbs down"
              @click="choose('down')"
            >
              <ThumbsDown :size="14" aria-hidden="true" />
            </Button>
          </div>
        </MessageFooter>
      </MessageContent>
    </Message>

    <form
      v-if="vote === 'down' && !submitted"
      class="border p-4 d-flex flex-column gap-4"
      style="border-radius: var(--radius)"
      @submit.prevent="submitted = true"
    >
      <div>
        <h2 class="h6 mb-1">What went wrong?</h2>
        <p class="small fg-3 mb-0">A short reason helps improve future replies.</p>
      </div>

      <RadioGroup v-model="reason" aria-label="Feedback reason">
        <div v-for="item in reasons" :key="item.id" class="radio-group-item d-flex align-items-center gap-3">
          <RadioGroupItem :value="item.id" :id="`reason-${item.id}`" />
          <Label :for="`reason-${item.id}`">{{ item.label }}</Label>
        </div>
      </RadioGroup>

      <Field>
        <FieldLabel for="ai-13-detail">Details (optional)</FieldLabel>
        <Textarea
          id="ai-13-detail"
          v-model="detail"
          :rows="3"
          placeholder="What should the answer have covered?"
        />
      </Field>

      <div class="d-flex gap-2">
        <Button type="submit" size="sm">Submit feedback</Button>
        <Button type="button" size="sm" variant="ghost" @click="cancel">Cancel</Button>
      </div>
    </form>

    <p v-if="vote === 'up' && !submitted" class="fg-3 mb-0" role="status">Thanks. Marked as helpful.</p>

    <p v-if="submitted" class="fg-3 mb-0" role="status">Feedback recorded{{ reasonLabel }}.</p>
  </main>
</template>
