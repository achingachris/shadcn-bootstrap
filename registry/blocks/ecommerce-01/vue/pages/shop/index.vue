<script setup lang="ts">
import { computed, ref } from "vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Field, FieldLabel } from "@/components/ui/field";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Image } from "@/components/ui/image";

type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  badge?: string;
};

const products: Product[] = [
  { id: "p1", name: "Linen overshirt", price: 128, category: "Tops", badge: "New" },
  { id: "p2", name: "Wide canvas pant", price: 98, category: "Bottoms" },
  { id: "p3", name: "Merino crew", price: 86, category: "Tops" },
  { id: "p4", name: "Leather belt", price: 54, category: "Accessories" },
  { id: "p5", name: "Wool overcoat", price: 320, category: "Outerwear", badge: "Sale" },
  { id: "p6", name: "Canvas tote", price: 42, category: "Accessories" },
  { id: "p7", name: "Pleated skirt", price: 110, category: "Bottoms" },
  { id: "p8", name: "Ribbed tank", price: 36, category: "Tops" },
];

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

const sort = ref("featured");

const sorted = computed(() => {
  const list = [...products];
  if (sort.value === "price-asc") list.sort((a, b) => a.price - b.price);
  else if (sort.value === "price-desc") list.sort((a, b) => b.price - a.price);
  else if (sort.value === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  return list;
});
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 72rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3 border-bottom pb-4">
      <div>
        <p class="fg-3 small mb-1">Shop</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">All products</h1>
        <p class="fg-3 mb-0" style="font-variant-numeric: tabular-nums">{{ sorted.length }} results</p>
      </div>
      <Field class="mb-0 w-auto" style="min-width: 12rem">
        <FieldLabel for="product-sort">Sort by</FieldLabel>
        <NativeSelect id="product-sort" v-model="sort" aria-label="Sort products">
          <NativeSelectOption value="featured">Featured</NativeSelectOption>
          <NativeSelectOption value="price-asc">Price: low to high</NativeSelectOption>
          <NativeSelectOption value="price-desc">Price: high to low</NativeSelectOption>
          <NativeSelectOption value="name">Name</NativeSelectOption>
        </NativeSelect>
      </Field>
    </header>

    <Row :cols="{ base: 2, md: 3, lg: 4 }" :gutter="4">
      <Col v-for="product in sorted" :key="product.id">
        <article class="d-flex flex-column gap-3 h-100">
          <a href="#" class="ratio-1x1 position-relative overflow-hidden d-block border bg-2 text-decoration-none position-relative">
            <Image src="/placeholder.svg" alt="" class="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
            <Badge v-if="product.badge" class="position-absolute top-0 start-0 m-2">{{ product.badge }}</Badge>
          </a>
          <div class="d-flex flex-column gap-1">
            <p class="fg-3 small mb-0">{{ product.category }}</p>
            <a href="#" class="fw-medium text-decoration-none" style="color: inherit">{{ product.name }}</a>
            <p class="mb-0" style="font-variant-numeric: tabular-nums">{{ formatPrice(product.price) }}</p>
          </div>
          <Button type="button" variant="outline" size="sm" class="align-self-start">View</Button>
        </article>
      </Col>
    </Row>
  </main>
</template>
