<script setup lang="ts">
import { computed, ref } from "vue";
import { ShoppingBag, Trash2 } from "@lucide/vue";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Image } from "@/components/ui/image";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

type Line = { id: string; name: string; meta: string; price: number; qty: number };

const seed: Line[] = [
  { id: "1", name: "Linen overshirt", meta: "Sand · M", price: 128, qty: 1 },
  { id: "2", name: "Canvas tote", meta: "Natural", price: 42, qty: 2 },
];

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

const lines = ref<Line[]>(seed);
const subtotal = computed(() => lines.value.reduce((sum, line) => sum + line.price * line.qty, 0));
const count = computed(() => lines.value.reduce((sum, line) => sum + line.qty, 0));

function remove(id: string) {
  lines.value = lines.value.filter((item) => item.id !== id);
}

// The checkout link is a plain <a> so the block runs anywhere Vue does; with vue-router, swap it for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <main class="p-4 md:p-7 mx-auto" style="max-width: 40rem">
    <header class="d-flex align-items-center justify-content-between border-bottom pb-3 mb-4">
      <span class="fw-semibold">Acme</span>
      <Sheet id="cart-drawer">
        <SheetTrigger :as="Button" type="button" variant="outline" size="sm" :aria-label="`Open cart, ${count} items`">
          <ShoppingBag :size="16" aria-hidden="true" />
          Cart ({{ count }})
        </SheetTrigger>
        <SheetContent side="right" class="d-flex flex-column">
          <SheetHeader>
            <SheetTitle>Your cart</SheetTitle>
            <SheetDescription>
              {{ count === 0 ? "No items yet." : `${count} item${count === 1 ? "" : "s"}` }}
            </SheetDescription>
          </SheetHeader>

          <div class="flex-grow-1 overflow-y-auto d-flex flex-column gap-3 py-3">
            <p v-if="lines.length === 0" class="fg-3 mb-0">Your cart is empty.</p>
            <template v-else>
              <div v-for="line in lines" :key="line.id" class="d-flex gap-3">
                <div class="ratio-1x1 position-relative overflow-hidden d-block border flex-shrink-0" style="inline-size: 4.5rem">
                  <Image src="/placeholder.svg" alt="" class="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
                </div>
                <div class="flex-grow-1 min-w-0">
                  <p class="mb-0 fw-medium text-truncate">{{ line.name }}</p>
                  <p class="fg-3 small mb-1">{{ line.meta }}</p>
                  <p class="small mb-0" style="font-variant-numeric: tabular-nums">
                    {{ formatPrice(line.price) }} · Qty {{ line.qty }}
                  </p>
                </div>
                <Button type="button" variant="ghost" size="sm" :aria-label="`Remove ${line.name}`" @click="remove(line.id)">
                  <Trash2 :size="14" aria-hidden="true" />
                </Button>
              </div>
            </template>
          </div>

          <Separator />
          <div class="d-flex justify-content-between py-3" style="font-variant-numeric: tabular-nums">
            <span>Subtotal</span>
            <span class="fw-medium">{{ formatPrice(subtotal) }}</span>
          </div>
          <SheetFooter class="d-flex flex-column gap-2">
            <Button v-if="lines.length > 0" as="a" href="#">Checkout</Button>
            <Button v-else type="button" disabled>Checkout</Button>
            <SheetClose :as="Button" type="button" variant="outline">Continue shopping</SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </header>
    <p class="fg-3 mb-0">Open the cart from the header to review line items and the subtotal.</p>
  </main>
</template>
