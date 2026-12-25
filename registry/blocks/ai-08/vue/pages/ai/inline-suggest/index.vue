<script setup lang="ts">
import { ref } from "vue";
import { Check, Sparkles, X } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const SUGGESTION =
  " Links expire after 14 days, and owners can revoke access in one click without affecting other briefs.";

const body = ref(
  "Guest Review Links let external clients comment on a single brief without creating a workspace seat.",
);
const suggestion = ref<string | null>(SUGGESTION);
const status = ref<string | null>(null);

function accept() {
  if (!suggestion.value) return;
  body.value += suggestion.value;
  suggestion.value = null;
  status.value = "Suggestion accepted";
}

function dismiss() {
  suggestion.value = null;
  status.value = "Suggestion dismissed";
}

function suggestAgain() {
  suggestion.value = SUGGESTION;
  status.value = null;
}

function edit(value: string | undefined) {
  body.value = value ?? "";
  suggestion.value = null;
}
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto" style="max-width: 40rem">
    <header class="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-5">
      <div>
        <p class="small fg-3 mb-1">Inline assist</p>
        <h1 class="h3 mb-0" style="letter-spacing: -0.04em">Accept or dismiss</h1>
      </div>
      <Badge variant="outline">AI suggestion</Badge>
    </header>

    <div class="border p-4 d-flex flex-column gap-3" style="border-radius: var(--radius)">
      <label for="ai-08-doc" class="form-label mb-0">Brief body</label>
      <!-- white-space: pre-wrap shows any space in the markup, so the spans sit on one line. -->
      <div class="border-0" style="font-size: 1.0625rem; line-height: 1.7; white-space: pre-wrap" aria-live="polite"><span>{{ body }}</span><span v-if="suggestion" :class="$style.ghost" aria-label="Suggested continuation">{{ suggestion }}</span></div>

      <div v-if="suggestion" :class="$style.bar" role="group" aria-label="Suggestion actions">
        <Button type="button" size="sm" @click="accept">
          <Check :size="14" aria-hidden="true" />
          Accept
        </Button>
        <Button type="button" size="sm" variant="outline" @click="dismiss">
          <X :size="14" aria-hidden="true" />
          Dismiss
        </Button>
        <span class="small fg-3 d-inline-flex align-items-center gap-1 ms-1">
          <Sparkles :size="12" aria-hidden="true" />
          Tab to accept in the product app
        </span>
      </div>
      <div v-else class="d-flex flex-wrap align-items-center gap-2">
        <Button type="button" size="sm" variant="outline" @click="suggestAgain">
          <Sparkles :size="14" aria-hidden="true" />
          Suggest again
        </Button>
        <span v-if="status" class="small fg-3" role="status">{{ status }}</span>
      </div>

      <Textarea
        id="ai-08-doc"
        :model-value="body"
        :rows="5"
        aria-describedby="ai-08-help"
        @update:model-value="edit"
      />
      <p id="ai-08-help" class="small fg-3 mb-0">Editing the field clears the pending suggestion.</p>
    </div>
  </main>
</template>

<style module>
@layer custom {
  .ghost {
    background: color-mix(in oklch, var(--primary) 14%, transparent);
    box-decoration-break: clone;
    border-radius: 0.15em;
  }

  .bar {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    margin-block-start: 0.5rem;
  }
}
</style>
