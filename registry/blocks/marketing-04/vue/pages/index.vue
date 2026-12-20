<script setup lang="ts">
import { Star } from "@lucide/vue";
import { Col, Row } from "@/components/ui/grid";

const quotes = [
  ["We stopped keeping the plan in three tools. The review happens where the work is.", "Amina Okonkwo", "Product, Northwind"],
  ["The weekly note replaced a meeting. My team got the hour back.", "Jordan Kim", "Design, Lumen"],
  ["I can see what shipped without asking. That is the whole product, for me.", "Mei Lin", "Engineering, Harbor"],
] as const;
</script>

<template>
  <section class="px-7 py-11">
    <h2 class="mb-5" style="font-size: clamp(1.75rem, 3vw, 2.25rem); letter-spacing: -0.03em">After the first month</h2>
    <Row :gutter="5">
      <Col v-for="[text, name, role] in quotes" :key="name" :span="12" :lg="4">
        <figure class="d-flex flex-column gap-4 h-100 border-top pt-4 mb-0">
          <div class="d-flex gap-1" aria-label="5 out of 5">
            <Star v-for="index in 5" :key="index" :size="14" fill="currentColor" aria-hidden="true" />
          </div>
          <blockquote class="mb-0" style="font-size: 1.125rem; line-height: 1.45">{{ text }}</blockquote>
          <figcaption class="mt-auto">
            <span class="d-block fw-medium">{{ name }}</span>
            <span class="d-block fg-3 small">{{ role }}</span>
          </figcaption>
        </figure>
      </Col>
    </Row>
  </section>
</template>
