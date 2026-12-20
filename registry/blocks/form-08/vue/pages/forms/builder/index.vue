<script setup lang="ts">
import { computed, ref, type Component } from "vue";
import { CheckSquare, GripVertical, List, Plus, Type } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

type FieldType = "text" | "select" | "checkbox";

type BuilderField = {
  id: string;
  type: FieldType;
  label: string;
  required: boolean;
};

const palette: { type: FieldType; label: string; icon: Component }[] = [
  { type: "text", label: "Short text", icon: Type },
  { type: "select", label: "Dropdown", icon: List },
  { type: "checkbox", label: "Checkbox", icon: CheckSquare },
];

let nextId = 3;

const fields = ref<BuilderField[]>([
  { id: "1", type: "text", label: "Full name", required: true },
  { id: "2", type: "select", label: "Role", required: false },
]);
const selectedId = ref("1");
const selected = computed(() => fields.value.find((f) => f.id === selectedId.value) ?? fields.value[0]);

function addField(type: FieldType) {
  const id = String(++nextId);
  const field: BuilderField = {
    id,
    type,
    label: type === "text" ? "Untitled text" : type === "select" ? "Untitled select" : "Untitled checkbox",
    required: false,
  };
  fields.value = [...fields.value, field];
  selectedId.value = id;
}

function updateSelected(patch: Partial<BuilderField>) {
  const id = selected.value.id;
  fields.value = fields.value.map((f) => (f.id === id ? { ...f, ...patch } : f));
}

function setLabel(label: string | number | undefined) {
  updateSelected({ label: String(label ?? "") });
}

function setType(type: string | undefined) {
  if (type) updateSelected({ type: type as FieldType });
}

function setRequired(required: boolean | undefined) {
  updateSelected({ required: !!required });
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 64rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div>
        <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Form builder</h1>
        <p class="fg-3 mb-0">Drag fields from the palette, then tune settings.</p>
      </div>
      <Badge variant="outline">{{ fields.length }} fields</Badge>
    </header>

    <Row :gutter="4">
      <Col :span="12" :lg="3">
        <aside class="d-flex flex-column gap-2">
          <p class="small fg-3 text-uppercase mb-1" style="letter-spacing: 0.06em">Palette</p>
          <Button
            v-for="item in palette"
            :key="item.type"
            type="button"
            variant="outline"
            class="justify-content-start"
            @click="addField(item.type)"
          >
            <component :is="item.icon" :size="14" aria-hidden="true" />
            {{ item.label }}
            <Plus :size="14" class="ms-auto" aria-hidden="true" />
          </Button>
        </aside>
      </Col>

      <Col :span="12" :lg="5">
        <section class="border p-3 d-flex flex-column gap-2" style="border-radius: var(--radius); min-height: 20rem">
          <p class="small fg-3 text-uppercase mb-1" style="letter-spacing: 0.06em">Canvas</p>
          <button
            v-for="field in fields"
            :key="field.id"
            type="button"
            :class="[
              'd-flex align-items-center gap-2 text-start border-0 w-100 py-3 px-3',
              selectedId === field.id ? 'bg-1' : 'bg-transparent',
            ]"
            style="border-radius: var(--radius); cursor: pointer"
            @click="selectedId = field.id"
          >
            <GripVertical :size="14" class="fg-3" aria-hidden="true" />
            <span class="flex-grow-1">
              <span class="d-block fw-medium">{{ field.label }}</span>
              <span class="small fg-3 text-capitalize">{{ field.type }}</span>
            </span>
            <Badge v-if="field.required">Required</Badge>
          </button>
        </section>
      </Col>

      <Col :span="12" :lg="4">
        <section class="border p-3 d-flex flex-column gap-3" style="border-radius: var(--radius)">
          <p class="small fg-3 text-uppercase mb-0" style="letter-spacing: 0.06em">Field settings</p>
          <Field>
            <FieldLabel for="field-label">Label</FieldLabel>
            <Input id="field-label" :model-value="selected.label" @update:model-value="setLabel" />
          </Field>
          <Field>
            <FieldLabel>Type</FieldLabel>
            <Select :model-value="selected.type" @update:model-value="setType">
              <SelectTrigger aria-label="Field type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="text">Short text</SelectItem>
                <SelectItem value="select">Dropdown</SelectItem>
                <SelectItem value="checkbox">Checkbox</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <Field orientation="horizontal" class="align-items-center justify-content-between">
            <FieldLabel for="field-required" class="mb-0">Required</FieldLabel>
            <Switch id="field-required" :model-value="selected.required" @update:model-value="setRequired" />
          </Field>
        </section>
      </Col>
    </Row>
  </main>
</template>
