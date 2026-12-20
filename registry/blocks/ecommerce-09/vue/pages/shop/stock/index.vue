<script setup lang="ts">
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Image } from "@/components/ui/image";

const items = [
  {
    id: "in",
    name: "Crew socks",
    price: "$14",
    status: "In stock",
    detail: "Ships today",
    badge: "default" as const,
    cta: "Add to cart",
  },
  {
    id: "low",
    name: "Cap toe oxford",
    price: "$210",
    status: "Only 3 left",
    detail: "Low stock",
    badge: "secondary" as const,
    cta: "Add to cart",
  },
  {
    id: "back",
    name: "Structured tote",
    price: "$96",
    status: "Back-order",
    detail: "Ships in 3 weeks",
    badge: "outline" as const,
    cta: "Pre-order",
  },
  {
    id: "out",
    name: "Waxed field coat",
    price: "$340",
    status: "Sold out",
    detail: "Notify when available",
    badge: "destructive" as const,
    cta: "Notify me",
  },
];
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 64rem">
    <header class="border-bottom pb-4">
      <p class="fg-3 small mb-1">Inventory</p>
      <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Stock indicators</h1>
    </header>

    <Row :cols="{ base: 1, md: 2 }" :gutter="4">
      <Col v-for="item in items" :key="item.id">
        <article class="border p-4 h-100 d-flex gap-3">
          <div class="ratio-1x1 position-relative overflow-hidden d-block border flex-shrink-0" style="inline-size: 6rem">
            <Image src="/placeholder.svg" alt="" class="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
          </div>
          <div class="d-flex flex-column gap-2 flex-grow-1 min-w-0">
            <div class="d-flex flex-wrap align-items-center gap-2">
              <h2 class="h6 mb-0 text-truncate">{{ item.name }}</h2>
              <Badge :variant="item.badge">{{ item.status }}</Badge>
            </div>
            <p class="fg-3 small mb-0">{{ item.detail }}</p>
            <p class="mb-0" style="font-variant-numeric: tabular-nums">{{ item.price }}</p>
            <Button
              type="button"
              size="sm"
              :variant="item.id === 'out' ? 'outline' : 'default'"
              class="align-self-start mt-auto"
            >
              {{ item.cta }}
            </Button>
          </div>
        </article>
      </Col>
    </Row>
  </main>
</template>
