<script setup lang="ts">
import { computed, ref } from "vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";

type Item = {
  id: string;
  title: string;
  category: string;
  status: string;
};

const items: Item[] = [
  { id: "1", title: "Button", category: "Actions", status: "Stable" },
  { id: "2", title: "Combobox", category: "Forms", status: "Stable" },
  { id: "3", title: "Date picker", category: "Forms", status: "Beta" },
  { id: "4", title: "Chart area", category: "Charts", status: "Stable" },
  { id: "5", title: "Stepper", category: "Navigation", status: "Beta" },
  { id: "6", title: "Drawer", category: "Overlays", status: "Stable" },
  { id: "7", title: "Password strength", category: "Forms", status: "Stable" },
  { id: "8", title: "Radar chart", category: "Charts", status: "Beta" },
];

function counts(list: Item[], key: keyof Item) {
  return list.reduce<Record<string, number>>((acc, item) => {
    const value = item[key];
    acc[value] = (acc[value] ?? 0) + 1;
    return acc;
  }, {});
}

const categories = ref<string[]>([]);
const statuses = ref<string[]>([]);

const categoryCounts = Object.entries(counts(items, "category"));
const statusCounts = Object.entries(counts(items, "status"));

const filtered = computed(() =>
  items.filter((item) => {
    const catOk = categories.value.length === 0 || categories.value.includes(item.category);
    const statusOk = statuses.value.length === 0 || statuses.value.includes(item.status);
    return catOk && statusOk;
  }),
);

const toggle = (list: string[], value: string) =>
  list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

function clearFilters() {
  categories.value = [];
  statuses.value = [];
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto" style="max-width: 56rem">
    <header class="mb-4 d-flex flex-wrap align-items-end justify-content-between gap-2">
      <div>
        <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Component catalog</h1>
        <p class="fg-3 mb-0">{{ filtered.length }} results</p>
      </div>
      <Button
        type="button"
        size="sm"
        variant="outline"
        :disabled="!categories.length && !statuses.length"
        @click="clearFilters"
      >
        Clear filters
      </Button>
    </header>

    <Row :gutter="5">
      <Col :span="12" :md="4" :lg="3">
        <aside class="d-flex flex-column gap-4">
          <section>
            <h2 class="h6 mb-3">Category</h2>
            <div class="d-flex flex-column gap-2">
              <Field
                v-for="[name, count] in categoryCounts"
                :key="name"
                orientation="horizontal"
                class="align-items-center justify-content-between gap-2"
              >
                <div class="d-flex align-items-center gap-2">
                  <Checkbox
                    :id="`cat-${name}`"
                    :model-value="categories.includes(name)"
                    @update:model-value="categories = toggle(categories, name)"
                  />
                  <FieldLabel :for="`cat-${name}`" class="mb-0">{{ name }}</FieldLabel>
                </div>
                <Badge variant="secondary">{{ count }}</Badge>
              </Field>
            </div>
          </section>
          <section>
            <h2 class="h6 mb-3">Status</h2>
            <div class="d-flex flex-column gap-2">
              <Field
                v-for="[name, count] in statusCounts"
                :key="name"
                orientation="horizontal"
                class="align-items-center justify-content-between gap-2"
              >
                <div class="d-flex align-items-center gap-2">
                  <Checkbox
                    :id="`status-${name}`"
                    :model-value="statuses.includes(name)"
                    @update:model-value="statuses = toggle(statuses, name)"
                  />
                  <FieldLabel :for="`status-${name}`" class="mb-0">{{ name }}</FieldLabel>
                </div>
                <Badge variant="secondary">{{ count }}</Badge>
              </Field>
            </div>
          </section>
        </aside>
      </Col>
      <Col :span="12" :md="8" :lg="9">
        <ul class="list-unstyled mb-0 d-flex flex-column">
          <li
            v-for="item in filtered"
            :key="item.id"
            class="border-bottom py-3 d-flex flex-wrap align-items-center justify-content-between gap-2"
          >
            <div>
              <p class="mb-1 fw-medium">{{ item.title }}</p>
              <p class="small fg-3 mb-0">{{ item.category }}</p>
            </div>
            <Badge variant="outline">{{ item.status }}</Badge>
          </li>
          <li v-if="filtered.length === 0" class="py-5 text-center fg-3">No components match these filters.</li>
        </ul>
      </Col>
    </Row>
  </main>
</template>
