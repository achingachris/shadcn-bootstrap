<script setup lang="ts">
import { computed, nextTick, reactive, ref, useTemplateRef, type ComponentPublicInstance } from "vue";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type Errors = Partial<Record<"name" | "email" | "url" | "bio", string>>;

const values = reactive({ name: "", email: "", url: "", bio: "" });
const errors = ref<Errors>({});
const submitted = ref(false);
const summary = useTemplateRef<ComponentPublicInstance>("summary");

function validate(): Errors {
  const next: Errors = {};
  if (!values.name.trim()) next.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = "Enter a valid email.";
  if (values.url && !/^https?:\/\//.test(values.url)) next.url = "URL must start with http:// or https://.";
  if (values.bio.trim().length > 0 && values.bio.trim().length < 20) next.bio = "Bio needs at least 20 characters.";
  return next;
}

const entries = computed(() => Object.entries(errors.value) as [keyof Errors, string][]);

function focusField(id: keyof Errors) {
  document.getElementById(`field-${id}`)?.focus();
}

function onSubmit() {
  const next = validate();
  errors.value = next;
  submitted.value = true;
  if (Object.keys(next).length) {
    // Focus the summary once it has rendered.
    nextTick(() => (summary.value?.$el as HTMLElement | undefined)?.focus());
  }
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 36rem">
    <header>
      <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Public profile</h1>
      <p class="fg-3 mb-0">Fix every item in the summary before saving.</p>
    </header>

    <Alert v-if="submitted && entries.length > 0" ref="summary" variant="destructive" tabindex="-1">
      <AlertTitle>Fix {{ entries.length }} {{ entries.length === 1 ? "issue" : "issues" }}</AlertTitle>
      <AlertDescription>
        <ul class="mb-0 ps-3">
          <li v-for="[id, message] in entries" :key="id">
            <a :href="`#field-${id}`" @click.prevent="focusField(id)">{{ message }}</a>
          </li>
        </ul>
      </AlertDescription>
    </Alert>

    <Alert v-if="submitted && entries.length === 0">
      <AlertTitle>Saved</AlertTitle>
      <AlertDescription>Your profile is up to date.</AlertDescription>
    </Alert>

    <form class="d-flex flex-column gap-4" novalidate @submit.prevent="onSubmit">
      <FieldGroup>
        <Field>
          <FieldLabel for="field-name">Full name</FieldLabel>
          <Input id="field-name" v-model="values.name" :aria-invalid="errors.name ? true : undefined" required />
          <FieldError v-if="errors.name">{{ errors.name }}</FieldError>
        </Field>
        <Row :gutter="3">
          <Col :span="12" :md="6">
            <Field>
              <FieldLabel for="field-email">Email</FieldLabel>
              <Input
                id="field-email"
                v-model="values.email"
                type="email"
                :aria-invalid="errors.email ? true : undefined"
                required
              />
              <FieldError v-if="errors.email">{{ errors.email }}</FieldError>
            </Field>
          </Col>
          <Col :span="12" :md="6">
            <Field>
              <FieldLabel for="field-url">Website</FieldLabel>
              <Input
                id="field-url"
                v-model="values.url"
                type="url"
                placeholder="https://"
                :aria-invalid="errors.url ? true : undefined"
              />
              <FieldError v-if="errors.url">{{ errors.url }}</FieldError>
            </Field>
          </Col>
        </Row>
        <Field>
          <FieldLabel for="field-bio">Bio</FieldLabel>
          <Textarea id="field-bio" v-model="values.bio" :rows="4" :aria-invalid="errors.bio ? true : undefined" />
          <FieldError v-if="errors.bio">{{ errors.bio }}</FieldError>
        </Field>
      </FieldGroup>
      <Button type="submit" class="align-self-start">Save profile</Button>
    </form>
  </main>
</template>
