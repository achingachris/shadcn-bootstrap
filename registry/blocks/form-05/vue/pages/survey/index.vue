<script setup lang="ts">
import { ref } from "vue";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";

const total = 4;

const step = ref(1);
const role = ref<string | undefined>("");
const topics = ref<string[]>([]);
const score = ref<number | undefined>(7);
const note = ref<string | undefined>("");
const done = ref(false);

function toggleTopic(id: string) {
  topics.value = topics.value.includes(id) ? topics.value.filter((t) => t !== id) : [...topics.value, id];
}

function retake() {
  done.value = false;
  step.value = 1;
}

function next() {
  if (step.value === total) done.value = true;
  else step.value += 1;
}
</script>

<template>
  <main v-if="done" class="p-4 md:p-7 mx-auto d-flex flex-column gap-3" style="max-width: 28rem">
    <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Thanks</h1>
    <p class="fg-3 mb-0">Your answers help us shape the next release.</p>
    <Button type="button" variant="outline" class="align-self-start" @click="retake">Retake survey</Button>
  </main>

  <main v-else class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 28rem">
    <header class="d-flex flex-column gap-2">
      <div class="d-flex justify-content-between small fg-3">
        <span>Product feedback</span>
        <span>Step {{ step }} of {{ total }}</span>
      </div>
      <Progress :value="(step / total) * 100" aria-label="Survey progress" />
      <h1 class="h3 mb-0" style="letter-spacing: -0.03em">
        <template v-if="step === 1">Who are you?</template>
        <template v-if="step === 2">What do you use?</template>
        <template v-if="step === 3">How would you rate us?</template>
        <template v-if="step === 4">Anything else?</template>
      </h1>
    </header>

    <RadioGroup v-if="step === 1" v-model="role" class="d-flex flex-column gap-2">
      <label
        v-for="option in ['Designer', 'Engineer', 'Founder', 'Other']"
        :key="option"
        class="d-flex align-items-center gap-3 border p-3 mb-0"
        style="border-radius: var(--radius); cursor: pointer"
      >
        <RadioGroupItem :id="`role-${option}`" :value="option" />
        <span>{{ option }}</span>
      </label>
    </RadioGroup>

    <FieldGroup v-if="step === 2">
      <Field
        v-for="topic in ['Dashboard', 'Forms', 'Charts', 'Blocks']"
        :key="topic"
        orientation="horizontal"
        class="align-items-center gap-3"
      >
        <Checkbox
          :id="`topic-${topic}`"
          :model-value="topics.includes(topic)"
          @update:model-value="toggleTopic(topic)"
        />
        <FieldLabel :for="`topic-${topic}`" class="mb-0">{{ topic }}</FieldLabel>
      </Field>
    </FieldGroup>

    <Field v-if="step === 3">
      <FieldLabel for="nps">Likelihood to recommend: {{ score }}</FieldLabel>
      <Slider id="nps" v-model="score" :min="0" :max="10" :step="1" />
      <div class="d-flex justify-content-between small fg-3">
        <span>Not likely</span>
        <span>Very likely</span>
      </div>
    </Field>

    <Field v-if="step === 4">
      <FieldLabel for="open">Open feedback</FieldLabel>
      <Textarea id="open" v-model="note" :rows="5" placeholder="What should we improve next?" />
    </Field>

    <div class="d-flex justify-content-between gap-2">
      <Button type="button" variant="outline" :disabled="step === 1" @click="step = Math.max(1, step - 1)">Back</Button>
      <Button type="button" :disabled="step === 1 && !role" @click="next">
        {{ step === total ? "Submit" : "Continue" }}
      </Button>
    </div>
  </main>
</template>
