<script setup lang="ts">
import { Col, Row } from "@/components/ui/grid";

const cases = [
  { title: "Product", body: "A brief, a review, and a record of what shipped.", points: ["Shared drafts", "Line comments", "A Friday note"] },
  { title: "Support", body: "The answer lives next to the account, not in a side inbox.", points: ["One thread", "A guest link", "The history"] },
  { title: "Finance", body: "The numbers sit on the project. No one rebuilds the slide.", points: ["Seats and usage", "An export", "A monthly close"] },
];
</script>

<template>
  <section class="px-7 py-11">
    <h2 class="mb-5" style="max-width: 18rem; letter-spacing: -0.03em">Three jobs, one project</h2>
    <Row :gutter="0" class="border-top">
      <Col v-for="(item, index) in cases" :key="item.title" :span="12" :lg="4" :class="index === 1 ? 'bg-1' : undefined">
        <div class="d-flex flex-column gap-4 h-100 p-4">
          <h3 class="h3 mb-0">{{ item.title }}</h3>
          <p class="mb-0">{{ item.body }}</p>
          <ul class="d-flex flex-column gap-2 list-unstyled mb-0 mt-auto">
            <li v-for="point in item.points" :key="point" class="border-top pt-2">{{ point }}</li>
          </ul>
        </div>
      </Col>
    </Row>
  </section>
</template>
