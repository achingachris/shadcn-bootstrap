<script setup lang="ts">
import { computed, ref } from "vue";
import { ArrowRight, Check, Globe } from "@lucide/vue";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const teamSizes = [
  { value: "1-5", label: "Just a few (1 to 5)" },
  { value: "6-25", label: "Growing team (6 to 25)" },
  { value: "26-100", label: "Multiple squads (26 to 100)" },
  { value: "100+", label: "Organization (100+)" },
];

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
const name = ref("Northwind");
const slug = ref("northwind");
const slugEdited = ref(false);
const size = ref("6-25");
const region = ref("eu-west");
const created = ref(false);

const monogram = computed(() => (name.value.trim()[0] ?? "N").toUpperCase());
const activeSlug = computed(() => slug.value || "workspace");

function onName(value: string | number | undefined) {
  name.value = String(value ?? "");
  if (!slugEdited.value) slug.value = slugify(name.value);
}

// The Input component, whose root element is the <input>.
const slugInput = ref<{ $el: HTMLInputElement } | null>(null);

function onSlug(value: string | number | undefined) {
  slugEdited.value = true;
  slug.value = slugify(String(value ?? ""));
  // Show the cleaned slug even when it matches the last one (a typed space), as React's controlled input does.
  const input = slugInput.value?.$el;
  if (input && input.value !== slug.value) input.value = slug.value;
}
</script>

<template>
  <main class="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
    <div class="w-100" style="max-width: 60rem">
      <header class="d-flex flex-wrap align-items-center justify-content-between gap-2 border-bottom pb-3 mb-5">
        <span class="fw-semibold">Acme</span>
        <span class="fg-3 small">Create workspace</span>
      </header>

      <Row :gutter="6" class="align-items-start">
        <Col :span="12" :lg="6">
          <section v-if="created" role="status" class="d-flex flex-column gap-4">
            <Check :size="24" aria-hidden="true" />
            <div>
              <h1 class="h2 mb-2" style="letter-spacing: -0.04em">{{ name || "Workspace" }} is ready</h1>
              <p class="fg-3 mb-0">
                Your workspace is provisioned at
                <span class="font-monospace">acme.app/{{ activeSlug }}</span>.
              </p>
            </div>
            <div class="d-flex flex-wrap gap-2">
              <Button as="a" href="#">Open workspace</Button>
              <Button type="button" variant="outline" @click="created = false">Edit details</Button>
            </div>
          </section>
          <form v-else class="d-flex flex-column gap-4" @submit.prevent="created = true">
            <div>
              <h1 class="h2 mb-2" style="letter-spacing: -0.04em">Create your workspace</h1>
              <p class="fg-3 mb-0">Workspaces hold projects, members, and billing. You can add more later.</p>
            </div>

            <FieldGroup>
              <Field>
                <FieldLabel for="ws-name">Workspace name</FieldLabel>
                <Input id="ws-name" required :model-value="name" @update:model-value="onName" />
              </Field>

              <Field>
                <FieldLabel for="ws-slug">Workspace URL</FieldLabel>
                <InputGroup>
                  <InputGroupAddon>acme.app/</InputGroupAddon>
                  <Input id="ws-slug" ref="slugInput" required :model-value="slug" @update:model-value="onSlug" />
                </InputGroup>
                <FieldDescription>Lowercase letters, numbers, and hyphens only.</FieldDescription>
              </Field>

              <Field>
                <FieldLabel for="ws-region">Data residency region</FieldLabel>
                <NativeSelect id="ws-region" v-model="region">
                  <NativeSelectOption value="eu-west">Europe (Frankfurt)</NativeSelectOption>
                  <NativeSelectOption value="af-east">Africa (Nairobi)</NativeSelectOption>
                  <NativeSelectOption value="us-east">United States (Virginia)</NativeSelectOption>
                </NativeSelect>
              </Field>

              <FieldSet>
                <FieldLegend id="ws-size-label" variant="label">Team size</FieldLegend>
                <RadioGroup
                  v-model="size"
                  aria-labelledby="ws-size-label"
                  class="d-grid grid-cols-1 sm:grid-cols-2 gap-2"
                >
                  <label
                    v-for="item in teamSizes"
                    :key="item.value"
                    :for="`size-${item.value}`"
                    class="d-flex align-items-center gap-2 border p-3 mb-0 small"
                    :style="{
                      borderRadius: 'var(--radius)',
                      cursor: 'pointer',
                      borderColor: size === item.value ? 'var(--foreground)' : undefined,
                    }"
                  >
                    <RadioGroupItem :id="`size-${item.value}`" :value="item.value" />
                    <span>{{ item.label }}</span>
                  </label>
                </RadioGroup>
              </FieldSet>
            </FieldGroup>

            <Button type="submit" class="align-self-start">
              Create workspace
              <ArrowRight :size="15" aria-hidden="true" />
            </Button>
          </form>
        </Col>

        <Col :span="12" :lg="6">
          <aside
            class="bg-1 border p-5 md:p-6 d-flex flex-column gap-4"
            style="border-radius: calc(var(--radius) + 6px)"
            aria-label="Workspace preview"
          >
            <div class="d-flex align-items-center justify-content-between gap-2 border-bottom pb-3">
              <span class="fg-3 small font-monospace text-truncate">https://acme.app/{{ activeSlug }}</span>
              <Badge variant="outline">{{ region }}</Badge>
            </div>

            <div class="bg-body border p-4 d-flex flex-column gap-4" style="border-radius: var(--radius)">
              <div class="d-flex align-items-center gap-3">
                <span
                  class="d-inline-flex align-items-center justify-content-center fw-semibold flex-shrink-0"
                  style="width: 2.75rem; height: 2.75rem; border-radius: var(--radius); background: var(--foreground); color: var(--background)"
                >
                  {{ monogram }}
                </span>
                <div class="min-w-0">
                  <p class="mb-0 fw-semibold text-truncate">{{ name || "Untitled workspace" }}</p>
                  <p class="fg-3 small mb-0">{{ size }} seats · Free trial</p>
                </div>
              </div>

              <dl class="d-flex flex-column gap-2 border-top pt-3 mb-0 small">
                <div class="d-flex justify-content-between gap-2">
                  <dt class="fg-3 fw-normal">Default role</dt>
                  <dd class="mb-0">Editor</dd>
                </div>
                <div class="d-flex justify-content-between gap-2">
                  <dt class="fg-3 fw-normal">Residency</dt>
                  <dd class="mb-0 d-inline-flex align-items-center gap-1">
                    <Globe :size="13" aria-hidden="true" />
                    {{ region }}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </Col>
      </Row>
    </div>
  </main>
</template>
