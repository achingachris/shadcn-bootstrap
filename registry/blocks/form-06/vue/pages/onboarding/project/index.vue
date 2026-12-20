<script setup lang="ts">
import { reactive, ref } from "vue";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Stepper, StepperDescription, StepperIndicator, StepperItem, StepperTitle } from "@/components/ui/stepper";
import { Textarea } from "@/components/ui/textarea";

type Data = {
  name: string;
  slug: string;
  plan: string;
  summary: string;
};

const empty: Data = { name: "", slug: "", plan: "", summary: "" };

const step = ref(1);
const data = reactive<Data>({ ...empty });
const errors = ref<Partial<Record<keyof Data, string>>>({});
const done = ref(false);

function validate(current: number) {
  const next: Partial<Record<keyof Data, string>> = {};
  if (current === 1) {
    if (!data.name.trim()) next.name = "Project name is required.";
    if (!/^[a-z0-9-]+$/.test(data.slug)) next.slug = "Use lowercase letters, numbers, and hyphens.";
  }
  if (current === 2 && !data.plan) next.plan = "Pick a plan.";
  if (current === 3 && data.summary.trim().length < 10) next.summary = "Add at least 10 characters.";
  errors.value = next;
  return Object.keys(next).length === 0;
}

function setSlug(value: string | number | undefined) {
  data.slug = String(value ?? "").toLowerCase();
}

function setPlan(plan: string | undefined) {
  data.plan = plan ?? "";
}

function onContinue() {
  if (step.value < 4) {
    if (validate(step.value)) step.value += 1;
  } else {
    done.value = true;
  }
}
</script>

<template>
  <main v-if="done" class="p-4 md:p-7 mx-auto d-flex flex-column gap-3" style="max-width: 36rem">
    <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Project created</h1>
    <p class="fg-3 mb-0">{{ data.name }} is ready on the {{ data.plan }} plan.</p>
  </main>

  <main v-else class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 40rem">
    <header>
      <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Create a project</h1>
      <p class="fg-3 mb-0">Four short steps, then a review.</p>
    </header>

    <Stepper :value="step" orientation="horizontal" class="contains-inline">
      <StepperItem :step="1">
        <StepperIndicator />
        <div>
          <StepperTitle>Basics</StepperTitle>
          <StepperDescription>Name and slug</StepperDescription>
        </div>
      </StepperItem>
      <StepperItem :step="2">
        <StepperIndicator />
        <div>
          <StepperTitle>Plan</StepperTitle>
          <StepperDescription>Billing tier</StepperDescription>
        </div>
      </StepperItem>
      <StepperItem :step="3">
        <StepperIndicator />
        <div>
          <StepperTitle>Details</StepperTitle>
          <StepperDescription>Short summary</StepperDescription>
        </div>
      </StepperItem>
      <StepperItem :step="4">
        <StepperIndicator />
        <div>
          <StepperTitle>Review</StepperTitle>
          <StepperDescription>Confirm</StepperDescription>
        </div>
      </StepperItem>
    </Stepper>

    <FieldGroup v-if="step === 1">
      <Field>
        <FieldLabel for="project-name">Project name</FieldLabel>
        <Input id="project-name" v-model="data.name" :aria-invalid="errors.name ? true : undefined" />
        <FieldError v-if="errors.name">{{ errors.name }}</FieldError>
      </Field>
      <Field>
        <FieldLabel for="project-slug">Slug</FieldLabel>
        <Input
          id="project-slug"
          :model-value="data.slug"
          placeholder="acme-dashboard"
          :aria-invalid="errors.slug ? true : undefined"
          @update:model-value="setSlug"
        />
        <FieldError v-if="errors.slug">{{ errors.slug }}</FieldError>
      </Field>
    </FieldGroup>

    <Field v-if="step === 2">
      <FieldLabel>Plan</FieldLabel>
      <Select :model-value="data.plan" @update:model-value="setPlan">
        <SelectTrigger aria-label="Plan" :aria-invalid="errors.plan ? true : undefined">
          <SelectValue placeholder="Select a plan" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="starter">Starter</SelectItem>
          <SelectItem value="team">Team</SelectItem>
          <SelectItem value="business">Business</SelectItem>
        </SelectContent>
      </Select>
      <FieldError v-if="errors.plan">{{ errors.plan }}</FieldError>
    </Field>

    <Field v-if="step === 3">
      <FieldLabel for="summary">Summary</FieldLabel>
      <Textarea id="summary" v-model="data.summary" :rows="4" :aria-invalid="errors.summary ? true : undefined" />
      <FieldError v-if="errors.summary">{{ errors.summary }}</FieldError>
    </Field>

    <dl v-if="step === 4" class="mb-0 d-flex flex-column gap-3 border-top border-bottom py-4">
      <div>
        <dt class="small fg-3 mb-1">Name</dt>
        <dd class="mb-0 fw-medium">{{ data.name }}</dd>
      </div>
      <div>
        <dt class="small fg-3 mb-1">Slug</dt>
        <dd class="mb-0 font-monospace">{{ data.slug }}</dd>
      </div>
      <div>
        <dt class="small fg-3 mb-1">Plan</dt>
        <dd class="mb-0 text-capitalize">{{ data.plan }}</dd>
      </div>
      <div>
        <dt class="small fg-3 mb-1">Summary</dt>
        <dd class="mb-0">{{ data.summary }}</dd>
      </div>
    </dl>

    <div class="d-flex justify-content-between gap-2">
      <Button type="button" variant="outline" :disabled="step === 1" @click="step -= 1">Back</Button>
      <Button type="button" @click="onContinue">{{ step === 4 ? "Create project" : "Continue" }}</Button>
    </div>
  </main>
</template>
