<script setup lang="ts">
import { computed, ref } from "vue";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Col, Row } from "@/components/ui/grid";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Image } from "@/components/ui/image";

const related = [
  { id: "r1", name: "Merino crew", price: 86 },
  { id: "r2", name: "Wool scarf", price: 64 },
  { id: "r3", name: "Leather belt", price: 54 },
];

const bundle = [
  { id: "b1", name: "Boxy linen shirt", price: 128, locked: true },
  { id: "b2", name: "Wide canvas pant", price: 98, locked: false },
  { id: "b3", name: "Canvas tote", price: 42, locked: false },
];

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

const picked = ref<string[]>(["b1", "b2", "b3"]);

const bundleTotal = computed(() =>
  bundle.filter((item) => picked.value.includes(item.id)).reduce((sum, item) => sum + item.price, 0),
);
const displayTotal = computed(() => (picked.value.length === 3 ? 242 : bundleTotal.value));

function toggle(id: string, locked: boolean) {
  if (locked) return;
  picked.value = picked.value.includes(id) ? picked.value.filter((item) => item !== id) : [...picked.value, id];
}

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 64rem">
    <section class="d-flex flex-column gap-4">
      <header>
        <p class="fg-3 small mb-1">Complete the look</p>
        <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Bundle and save</h1>
      </header>

      <div class="border p-4 d-flex flex-column gap-3">
        <div v-for="item in bundle" :key="item.id" class="d-flex align-items-center gap-3">
          <Checkbox
            :id="`bundle-${item.id}`"
            :model-value="picked.includes(item.id)"
            :disabled="item.locked"
            @update:model-value="toggle(item.id, item.locked)"
          />
          <div
            class="ratio-1x1 position-relative overflow-hidden d-block border flex-shrink-0"
            style="inline-size: 3.5rem"
          >
            <Image src="/placeholder.svg" alt="" class="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
          </div>
          <Label :for="`bundle-${item.id}`" class="flex-grow-1 mb-0">
            <span class="d-block fw-medium">{{ item.name }}</span>
            <span class="fg-3 small" style="font-variant-numeric: tabular-nums">
              {{ formatPrice(item.price) }}{{ item.locked ? " · In your cart" : "" }}
            </span>
          </Label>
        </div>
        <Separator />
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div>
            <p class="mb-0 fw-medium" style="font-variant-numeric: tabular-nums">{{ formatPrice(displayTotal) }}</p>
            <p v-if="picked.length === 3" class="fg-3 small mb-0">Save $26 versus buying separately.</p>
            <p v-else class="fg-3 small mb-0">Select all three for the bundle price.</p>
          </div>
          <Button type="button" :disabled="picked.length === 0">Add selected</Button>
        </div>
      </div>
    </section>

    <section class="d-flex flex-column gap-4">
      <header>
        <p class="fg-3 small mb-1">You may also like</p>
        <h2 class="h4 mb-0" style="letter-spacing: -0.03em">Recommendations</h2>
      </header>
      <Row :cols="{ base: 1, md: 3 }" :gutter="4">
        <Col v-for="item in related" :key="item.id">
          <article class="d-flex flex-column gap-2 h-100">
            <a href="#" class="ratio-1x1 position-relative overflow-hidden d-block border text-decoration-none">
              <Image src="/placeholder.svg" alt="" class="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
            </a>
            <a href="#" class="fw-medium text-decoration-none" style="color: inherit">{{ item.name }}</a>
            <p class="mb-0" style="font-variant-numeric: tabular-nums">{{ formatPrice(item.price) }}</p>
            <Button type="button" variant="outline" size="sm" class="align-self-start">Add to cart</Button>
          </article>
        </Col>
      </Row>
    </section>
  </main>
</template>
