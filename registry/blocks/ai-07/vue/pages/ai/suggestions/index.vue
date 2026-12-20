<script setup lang="ts">
import { ref } from "vue";
import { ArrowUp, Sparkles } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Textarea } from "@/components/ui/textarea";

const suggestions = [
  "Summarize yesterday's deploy notes",
  "Draft a polite follow-up email",
  "List open risks in the Q3 brief",
  "Explain the token bridge in plain language",
];

const prompt = ref("");
const submitted = ref<string | null>(null);

function fill(text: string) {
  prompt.value = text;
  submitted.value = null;
}

function submit() {
  const text = prompt.value.trim();
  if (!text) return;
  submitted.value = text;
  prompt.value = "";
}
</script>

<template>
  <main class="min-vh-100 d-flex flex-column">
    <div class="flex-grow-1 d-flex align-items-center justify-content-center px-4 py-7">
      <div class="w-100 d-flex flex-column gap-5" style="max-width: 36rem">
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Sparkles :size="20" aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>Start with a suggestion</EmptyTitle>
            <EmptyDescription>
              Chips fill the prompt so you can edit before sending. Nothing leaves until you press Send.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>

        <div class="d-flex flex-wrap gap-2 justify-content-center" role="group" aria-label="Prompt suggestions">
          <Chip v-for="item in suggestions" :key="item" variant="outline" as="button" type="button" @click="fill(item)">
            {{ item }}
          </Chip>
        </div>
      </div>
    </div>

    <div class="border-top px-4 py-3">
      <form class="mx-auto w-100 d-flex flex-column gap-2" style="max-width: 36rem" @submit.prevent="submit">
        <label for="ai-07-prompt" class="form-label mb-0">Prompt</label>
        <div class="border bg-1 p-2 d-flex flex-column gap-2" style="border-radius: var(--radius)">
          <Textarea
            id="ai-07-prompt"
            v-model="prompt"
            :rows="3"
            placeholder="Or write your own..."
            class="border-0 shadow-none bg-transparent"
          />
          <div class="d-flex justify-content-between align-items-center gap-2">
            <span class="small fg-3" role="status">
              {{ submitted ? `Sent: ${submitted}` : "Select a chip to fill" }}
            </span>
            <Button type="submit" size="sm" :disabled="!prompt.trim()">
              <ArrowUp :size="14" aria-hidden="true" />
              Send
            </Button>
          </div>
        </div>
      </form>
    </div>
  </main>
</template>
