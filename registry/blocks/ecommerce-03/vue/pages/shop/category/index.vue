<script setup lang="ts">
import { computed, ref } from "vue";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Col, Row } from "@/components/ui/grid";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Image } from "@/components/ui/image";

type Product = {
  id: string;
  name: string;
  price: number;
  color: string;
  size: string;
};

const catalog: Product[] = [
  { id: "1", name: "Canvas chore coat", price: 168, color: "Olive", size: "M" },
  { id: "2", name: "Soft shell jacket", price: 210, color: "Black", size: "L" },
  { id: "3", name: "Field jacket", price: 195, color: "Sand", size: "S" },
  { id: "4", name: "Quilted liner", price: 140, color: "Black", size: "M" },
  { id: "5", name: "Rain shell", price: 220, color: "Olive", size: "L" },
  { id: "6", name: "Utility blazer", price: 248, color: "Sand", size: "M" },
];

const colors = ["Black", "Olive", "Sand"] as const;
const sizes = ["S", "M", "L"] as const;

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

const selectedColors = ref<string[]>([]);
const selectedSizes = ref<string[]>([]);

function toggle(list: string[], value: string) {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

function clearFilters() {
  selectedColors.value = [];
  selectedSizes.value = [];
}

const filtered = computed(() =>
  catalog.filter(
    (product) =>
      (selectedColors.value.length === 0 || selectedColors.value.includes(product.color)) &&
      (selectedSizes.value.length === 0 || selectedSizes.value.includes(product.size)),
  ),
);
</script>

<template>
  <main class="p-4 md:p-7 mx-auto" style="max-width: 74rem">
    <header class="mb-5 border-bottom pb-4">
      <p class="fg-3 small mb-1">Outerwear</p>
      <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Jackets</h1>
      <p class="fg-3 mb-0" style="font-variant-numeric: tabular-nums">{{ filtered.length }} products</p>
    </header>

    <Row :gutter="6">
      <Col :span="12" :lg="3">
        <aside class="d-flex flex-column gap-4 lg:sticky-top" style="top: 1.5rem">
          <div>
            <h2 class="h6 mb-3">Color</h2>
            <div class="d-flex flex-column gap-2">
              <div v-for="color in colors" :key="color" class="d-flex align-items-center gap-2">
                <Checkbox
                  :id="`color-${color}`"
                  :model-value="selectedColors.includes(color)"
                  @update:model-value="selectedColors = toggle(selectedColors, color)"
                />
                <Label :for="`color-${color}`">{{ color }}</Label>
              </div>
            </div>
          </div>
          <Separator />
          <div>
            <h2 class="h6 mb-3">Size</h2>
            <div class="d-flex flex-column gap-2">
              <div v-for="size in sizes" :key="size" class="d-flex align-items-center gap-2">
                <Checkbox
                  :id="`size-${size}`"
                  :model-value="selectedSizes.includes(size)"
                  @update:model-value="selectedSizes = toggle(selectedSizes, size)"
                />
                <Label :for="`size-${size}`">{{ size }}</Label>
              </div>
            </div>
          </div>
          <Button
            v-if="selectedColors.length > 0 || selectedSizes.length > 0"
            type="button"
            variant="outline"
            size="sm"
            @click="clearFilters"
          >
            Clear filters
          </Button>
        </aside>
      </Col>
      <Col :span="12" :lg="9">
        <div v-if="filtered.length === 0" class="border-top pt-4">
          <h2 class="h5 mb-2">No matches</h2>
          <p class="fg-3 mb-3">Try clearing a filter to see more jackets.</p>
          <Button type="button" variant="outline" @click="clearFilters">Clear filters</Button>
        </div>
        <Row v-else :cols="{ base: 2, md: 3 }" :gutter="4">
          <Col v-for="product in filtered" :key="product.id">
            <article class="d-flex flex-column gap-2 h-100">
              <a href="#" class="position-relative overflow-hidden d-block border bg-2 text-decoration-none" style="aspect-ratio: 3 / 4" :aria-label="product.name">
                <Image src="/placeholder.svg" alt="" class="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
              </a>
              <a href="#" class="fw-medium text-decoration-none" style="color: inherit">{{ product.name }}</a>
              <p class="fg-3 small mb-0">{{ product.color }} · {{ product.size }}</p>
              <p class="mb-0" style="font-variant-numeric: tabular-nums">{{ formatPrice(product.price) }}</p>
            </article>
          </Col>
        </Row>
      </Col>
    </Row>
  </main>
</template>
