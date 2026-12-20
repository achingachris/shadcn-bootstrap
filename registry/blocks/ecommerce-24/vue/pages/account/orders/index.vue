<script setup lang="ts">
import { ref } from "vue";
import { Badge, type BadgeVariant } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const orders = [
  { id: "ACM-48291", date: "Mar 9, 2026", status: "Shipped", total: "$194.00", items: "Linen overshirt, Canvas tote" },
  { id: "ACM-47102", date: "Feb 2, 2026", status: "Delivered", total: "$86.00", items: "Merino crew" },
  { id: "ACM-46011", date: "Jan 14, 2026", status: "Canceled", total: "$42.00", items: "Canvas tote" },
];

function statusVariant(status: string): BadgeVariant {
  if (status === "Delivered") return "default";
  if (status === "Shipped") return "secondary";
  return "outline";
}

const reordered = ref<string | null>(null);

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 40rem">
    <header class="border-bottom pb-4">
      <p class="fg-3 small mb-1">Account</p>
      <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Orders</h1>
    </header>

    <ul class="list-unstyled d-flex flex-column gap-0 mb-0">
      <li v-for="(order, index) in orders" :key="order.id">
        <Separator v-if="index > 0" class="my-4" />
        <article class="d-flex flex-column gap-2">
          <div class="d-flex flex-wrap align-items-center justify-content-between gap-2">
            <div>
              <p class="mb-0 fw-medium">{{ order.id }}</p>
              <p class="fg-3 small mb-0">{{ order.date }}</p>
            </div>
            <Badge :variant="statusVariant(order.status)">{{ order.status }}</Badge>
          </div>
          <p class="mb-0">{{ order.items }}</p>
          <p class="mb-0" style="font-variant-numeric: tabular-nums">{{ order.total }}</p>
          <div class="d-flex flex-wrap gap-2">
            <Button as="a" href="#" variant="outline" size="sm">View detail</Button>
            <Button
              v-if="order.status !== 'Canceled'"
              type="button"
              size="sm"
              variant="ghost"
              @click="reordered = order.id"
            >
              {{ reordered === order.id ? "Added to cart" : "Reorder" }}
            </Button>
          </div>
        </article>
      </li>
    </ul>
  </main>
</template>
