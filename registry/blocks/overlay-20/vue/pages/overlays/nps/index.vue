<script setup lang="ts">
import { ref } from "vue";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

const projects = ["Billing export", "Timezone patch", "Onboarding copy"];
const scores = Array.from({ length: 11 }, (_, value) => value);

const open = ref(true);
const score = ref<number | null>(null);
const note = ref("");
const done = ref(false);

function onSubmit() {
  if (score.value == null) return;
  done.value = true;
}

function reopen() {
  open.value = true;
  done.value = false;
  score.value = null;
  note.value = "";
}
</script>

<template>
  <main class="min-vh-100 px-7 py-9">
    <div class="mx-auto" style="max-width: 44rem">
      <p class="fg-3 small mb-2">Home</p>
      <h1 class="h3 mb-2" style="letter-spacing: -0.03em">Good afternoon, Amina</h1>
      <p class="fg-3 mb-5">Three projects need review. The NPS card docks in the corner.</p>
      <ul class="list-unstyled border-top mb-0">
        <li v-for="item in projects" :key="item" class="border-bottom py-3">{{ item }}</li>
      </ul>
    </div>

    <div v-if="open" :class="$style.prompt">
      <Card>
        <CardHeader>
          <CardTitle>{{ done ? "Thank you" : "How likely are you to recommend us?" }}</CardTitle>
          <CardDescription>
            {{ done ? "Your score helps us prioritize the next quarter." : "0 is not likely. 10 is extremely likely." }}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button v-if="done" size="sm" variant="outline" @click="open = false">Close</Button>
          <form v-else class="d-flex flex-column gap-4" @submit.prevent="onSubmit">
            <div :class="$style.scoreGrid" role="radiogroup" aria-label="NPS score">
              <Button
                v-for="value in scores"
                :key="value"
                type="button"
                size="sm"
                :variant="score === value ? 'default' : 'outline'"
                :aria-checked="score === value ? 'true' : 'false'"
                role="radio"
                @click="score = value"
              >
                {{ value }}
              </Button>
            </div>
            <Field v-if="score != null">
              <FieldLabel for="nps-follow-up">
                {{ score >= 9 ? "What is working well?" : "What should we improve?" }}
              </FieldLabel>
              <Textarea id="nps-follow-up" v-model="note" :rows="3" placeholder="One concrete example helps" />
            </Field>
            <div class="d-flex flex-wrap gap-2">
              <Button type="submit" size="sm" :disabled="score == null">Submit</Button>
              <Button type="button" size="sm" variant="ghost" @click="open = false">Not now</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
    <div v-else class="position-fixed bottom-0 end-0 m-4">
      <Button size="sm" variant="outline" @click="reopen">Show NPS prompt</Button>
    </div>
  </main>
</template>

<style module>
@layer custom {
  .prompt {
    position: fixed;
    inset-inline: 1rem;
    bottom: 1rem;
    z-index: 1030;
    max-width: 28rem;
    margin-inline: auto;
  }

  @media (width >= 768px) {
    .prompt {
      inset-inline: auto;
      right: 1.5rem;
      margin-inline: 0;
      width: min(100%, 24rem);
    }
  }

  .scoreGrid {
    display: grid;
    grid-template-columns: repeat(11, minmax(0, 1fr));
    gap: 0.25rem;
  }
}
</style>
