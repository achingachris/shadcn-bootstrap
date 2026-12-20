<script setup lang="ts">
import { computed, ref } from "vue";
import { Minus, Plus, Trash2 } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Separator } from "@/components/ui/separator";
import { Image } from "@/components/ui/image";

type Line = { id: string; name: string; meta: string; price: number; qty: number };

const seed: Line[] = [
  { id: "1", name: "Merino crew", meta: "Ink · M", price: 86, qty: 1 },
  { id: "2", name: "Wide canvas pant", meta: "Stone · 32", price: 98, qty: 1 },
  { id: "3", name: "Leather belt", meta: "Black · 85cm", price: 54, qty: 1 },
];

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

const lines = ref<Line[]>(seed);
const subtotal = computed(() => lines.value.reduce((sum, line) => sum + line.price * line.qty, 0));
const shipping = computed(() => (subtotal.value >= 150 ? 0 : 12));
const total = computed(() => subtotal.value + shipping.value);

function setQty(id: string, qty: number) {
  lines.value = lines.value.map((line) => (line.id === id ? { ...line, qty: Math.max(1, qty) } : line));
}

function remove(id: string) {
  lines.value = lines.value.filter((item) => item.id !== id);
}

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <main class="p-4 md:p-7 mx-auto" style="max-width: 68rem">
    <header class="border-bottom pb-4 mb-5">
      <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Cart</h1>
      <p class="fg-3 mb-0" style="font-variant-numeric: tabular-nums">
        {{ lines.length }} line{{ lines.length === 1 ? "" : "s" }}
      </p>
    </header>

    <div v-if="lines.length === 0" class="d-flex flex-column gap-3">
      <p class="mb-0">Your cart is empty.</p>
      <Button as="a" href="#" class="align-self-start">Continue shopping</Button>
    </div>
    <Row v-else :gutter="6">
      <Col :span="12" :lg="8">
        <ul class="list-unstyled d-flex flex-column gap-4 mb-0">
          <li v-for="line in lines" :key="line.id" class="d-flex gap-3 border-bottom pb-4">
            <div class="ratio-1x1 position-relative overflow-hidden d-block border flex-shrink-0" style="inline-size: 6rem">
              <Image src="/placeholder.svg" alt="" class="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
            </div>
            <div class="flex-grow-1 min-w-0 d-flex flex-column gap-2">
              <div class="d-flex justify-content-between gap-3">
                <div class="min-w-0">
                  <p class="mb-0 fw-medium">{{ line.name }}</p>
                  <p class="fg-3 small mb-0">{{ line.meta }}</p>
                </div>
                <p class="mb-0" style="font-variant-numeric: tabular-nums">
                  {{ formatPrice(line.price * line.qty) }}
                </p>
              </div>
              <div class="d-flex flex-wrap align-items-center gap-2">
                <div class="d-inline-flex align-items-center border" role="group" :aria-label="`Quantity for ${line.name}`">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    aria-label="Decrease quantity"
                    :disabled="line.qty <= 1"
                    @click="setQty(line.id, line.qty - 1)"
                  >
                    <Minus :size="14" aria-hidden="true" />
                  </Button>
                  <span class="px-2" style="font-variant-numeric: tabular-nums; min-inline-size: 1.5rem; text-align: center">
                    {{ line.qty }}
                  </span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    aria-label="Increase quantity"
                    @click="setQty(line.id, line.qty + 1)"
                  >
                    <Plus :size="14" aria-hidden="true" />
                  </Button>
                </div>
                <Button type="button" variant="ghost" size="sm" @click="remove(line.id)">
                  <Trash2 :size="14" aria-hidden="true" />
                  Remove
                </Button>
              </div>
            </div>
          </li>
        </ul>
      </Col>
      <Col :span="12" :lg="4">
        <aside class="border p-4 d-flex flex-column gap-3 lg:sticky-top" style="top: 1.5rem">
          <h2 class="h5 mb-0">Order summary</h2>
          <div class="d-flex justify-content-between" style="font-variant-numeric: tabular-nums">
            <span class="fg-3">Subtotal</span>
            <span>{{ formatPrice(subtotal) }}</span>
          </div>
          <div class="d-flex justify-content-between" style="font-variant-numeric: tabular-nums">
            <span class="fg-3">Shipping</span>
            <span>{{ shipping === 0 ? "Free" : formatPrice(shipping) }}</span>
          </div>
          <Separator />
          <div class="d-flex justify-content-between fw-medium" style="font-variant-numeric: tabular-nums">
            <span>Total</span>
            <span>{{ formatPrice(total) }}</span>
          </div>
          <Button as="a" href="#">Checkout</Button>
          <p class="fg-3 small mb-0">Free shipping on orders over $150.</p>
        </aside>
      </Col>
    </Row>
  </main>
</template>
