<script setup lang="ts">
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Separator } from "@/components/ui/separator";
import { Image } from "@/components/ui/image";

const items = [
  { id: "1", name: "Linen overshirt", meta: "Sand · M", price: "$128.00" },
  { id: "2", name: "Canvas tote", meta: "Natural", price: "$42.00" },
];

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 56rem">
    <header class="d-flex flex-wrap align-items-start justify-content-between gap-3 border-bottom pb-4">
      <div>
        <p class="fg-3 small mb-1">Placed Mar 9, 2026</p>
        <h1 class="h2 mb-2" style="letter-spacing: -0.04em">Order ACM-48291</h1>
        <Badge variant="secondary">Shipped</Badge>
      </div>
      <div class="d-flex flex-wrap gap-2">
        <Button as="a" href="#" variant="outline" size="sm">Track shipment</Button>
        <Button as="a" href="#" variant="outline" size="sm">Download receipt</Button>
      </div>
    </header>

    <section class="d-flex flex-column gap-3">
      <h2 class="h5 mb-0">Items</h2>
      <div v-for="item in items" :key="item.id" class="d-flex gap-3">
        <div class="ratio-1x1 position-relative overflow-hidden d-block border flex-shrink-0" style="inline-size: 4.5rem">
          <Image src="/placeholder.svg" alt="" class="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
        </div>
        <div class="flex-grow-1 min-w-0">
          <p class="mb-0 fw-medium">{{ item.name }}</p>
          <p class="fg-3 small mb-0">{{ item.meta }}</p>
        </div>
        <p class="mb-0" style="font-variant-numeric: tabular-nums">{{ item.price }}</p>
      </div>
    </section>

    <Separator />

    <Row :gutter="5">
      <Col :span="12" :md="4">
        <h2 class="h6 mb-2">Shipping address</h2>
        <p class="mb-0">
          Amina Okonkwo
          <br />
          14 Moi Avenue
          <br />
          Nairobi
        </p>
      </Col>
      <Col :span="12" :md="4">
        <h2 class="h6 mb-2">Billing address</h2>
        <p class="mb-0">Same as shipping</p>
      </Col>
      <Col :span="12" :md="4">
        <h2 class="h6 mb-2">Payment</h2>
        <p class="mb-0">
          Visa ending 4242
          <br />
          Charged $194.00
        </p>
      </Col>
    </Row>

    <Separator />

    <div class="d-flex flex-column gap-2 md:ms-auto" style="max-inline-size: 16rem; font-variant-numeric: tabular-nums">
      <div class="d-flex justify-content-between">
        <span class="fg-3">Subtotal</span>
        <span>$170.00</span>
      </div>
      <div class="d-flex justify-content-between">
        <span class="fg-3">Shipping</span>
        <span>$12.00</span>
      </div>
      <div class="d-flex justify-content-between">
        <span class="fg-3">Tax</span>
        <span>$12.00</span>
      </div>
      <div class="d-flex justify-content-between fw-medium">
        <span>Total</span>
        <span>$194.00</span>
      </div>
    </div>
  </main>
</template>
