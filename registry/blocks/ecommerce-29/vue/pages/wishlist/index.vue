<script setup lang="ts">
import { ref } from "vue";
import { ShoppingBag, Trash2 } from "@lucide/vue";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Image } from "@/components/ui/image";

type Item = { id: string; name: string; price: string; meta: string };

const seed: Item[] = [
  { id: "1", name: "Wool overcoat", price: "$320", meta: "Charcoal" },
  { id: "2", name: "Pleated skirt", price: "$110", meta: "Ink" },
  { id: "3", name: "Leather belt", price: "$54", meta: "Black" },
  { id: "4", name: "Ribbed tank", price: "$36", meta: "White" },
];

const items = ref<Item[]>(seed);
const moved = ref<string | null>(null);

function remove(id: string) {
  items.value = items.value.filter((row) => row.id !== id);
}

function moveToCart(id: string) {
  moved.value = id;
  remove(id);
}

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 64rem">
    <header class="border-bottom pb-4">
      <p class="fg-3 small mb-1">Saved</p>
      <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Wishlist</h1>
      <p class="fg-3 mb-0" style="font-variant-numeric: tabular-nums">
        {{ items.length }} item{{ items.length === 1 ? "" : "s" }}
      </p>
    </header>

    <div v-if="items.length === 0" class="d-flex flex-column gap-3">
      <p class="mb-0">Nothing saved yet.</p>
      <Button as="a" href="#" class="align-self-start">Browse products</Button>
    </div>
    <Row v-else :cols="{ base: 1, md: 2 }" :gutter="4">
      <Col v-for="item in items" :key="item.id">
        <article class="d-flex gap-3 border p-3 h-100">
          <div
            class="ratio-1x1 position-relative overflow-hidden d-block border flex-shrink-0"
            style="inline-size: 6rem"
          >
            <Image src="/placeholder.svg" alt="" class="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
          </div>
          <div class="d-flex flex-column gap-2 flex-grow-1 min-w-0">
            <div>
              <p class="mb-0 fw-medium text-truncate">{{ item.name }}</p>
              <p class="fg-3 small mb-0">{{ item.meta }}</p>
              <p class="mb-0 mt-1" style="font-variant-numeric: tabular-nums">{{ item.price }}</p>
            </div>
            <div class="d-flex flex-wrap gap-2 mt-auto">
              <Button type="button" size="sm" @click="moveToCart(item.id)">
                <ShoppingBag :size="14" aria-hidden="true" />
                {{ moved === item.id ? "Moved" : "Move to cart" }}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                :aria-label="`Remove ${item.name}`"
                @click="remove(item.id)"
              >
                <Trash2 :size="14" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </article>
      </Col>
    </Row>
  </main>
</template>
