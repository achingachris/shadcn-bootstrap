<script setup lang="ts">
import { ShoppingBag } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { Image } from "@/components/ui/image";

const lines = [
  { id: "1", name: "Ribbed tank", meta: "White · S", price: "$36" },
  { id: "2", name: "Wool scarf", meta: "Charcoal", price: "$64" },
];

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <header class="border-bottom px-4 py-3 md:px-7 d-flex align-items-center justify-content-between">
    <a href="#" class="fw-semibold text-decoration-none" style="color: inherit">Acme</a>
    <nav class="d-none md:d-flex gap-4 small">
      <a href="#" class="text-decoration-none" style="color: inherit">New</a>
      <a href="#" class="text-decoration-none" style="color: inherit">Women</a>
      <a href="#" class="text-decoration-none" style="color: inherit">Men</a>
    </nav>
    <Popover id="mini-cart">
      <PopoverTrigger :as="Button" type="button" variant="outline" size="sm" aria-label="Open mini cart, 2 items">
        <ShoppingBag :size="16" aria-hidden="true" />
        2
      </PopoverTrigger>
      <PopoverContent align="end" class="p-0" style="min-inline-size: 18rem; max-inline-size: 22rem">
        <PopoverHeader class="px-3 pt-3 pb-2">
          <PopoverTitle>Cart</PopoverTitle>
        </PopoverHeader>
        <div class="d-flex flex-column gap-3 px-3 pb-3">
          <div v-for="line in lines" :key="line.id" class="d-flex gap-2">
            <div class="ratio-1x1 position-relative overflow-hidden d-block border flex-shrink-0" style="inline-size: 3.25rem">
              <Image src="/placeholder.svg" alt="" class="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
            </div>
            <div class="min-w-0 flex-grow-1">
              <p class="mb-0 small fw-medium text-truncate">{{ line.name }}</p>
              <p class="fg-3 small mb-0">{{ line.meta }}</p>
            </div>
            <p class="small mb-0" style="font-variant-numeric: tabular-nums">{{ line.price }}</p>
          </div>
          <Separator />
          <div class="d-flex justify-content-between small" style="font-variant-numeric: tabular-nums">
            <span>Subtotal</span>
            <span class="fw-medium">$100</span>
          </div>
          <div class="d-grid gap-2">
            <Button as="a" href="#" size="sm">Checkout</Button>
            <Button as="a" href="#" variant="outline" size="sm">View cart</Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  </header>
</template>
