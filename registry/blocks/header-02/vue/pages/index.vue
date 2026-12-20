<script setup lang="ts">
import { ArrowRight, Check } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";

const points = [
  { title: "Shared projects", body: "One list for the team, without a second tool to keep in step." },
  { title: "Notes on the work", body: "The decision stays attached to the task it belongs to." },
  { title: "A weekly review", body: "Friday writes itself from what actually shipped." },
];
</script>

<template>
  <section class="d-flex min-vh-100 align-items-center px-7 py-11">
    <Row :gutter="7" class="align-items-center w-100">
      <Col :span="12" :lg="6">
        <div class="d-flex flex-column align-items-start gap-4">
          <Badge variant="outline">For product teams</Badge>
          <h1 class="mb-0" style="font-size: clamp(2.25rem, 4vw, 3.5rem); letter-spacing: -0.035em; line-height: 1.08; font-weight: 600">
            A workspace that stays out of the way
          </h1>
          <p class="fg-3 mb-0" style="max-width: 32rem; font-size: 1.0625rem; line-height: 1.6">
            The claim sits on the left. The proof sits beside it, so the page can be scanned in one glance.
          </p>
          <div class="d-flex flex-wrap gap-2">
            <Button size="lg" class="gap-2">
              Start a project
              <ArrowRight />
            </Button>
            <Button size="lg" variant="outline">See a sample</Button>
          </div>
        </div>
      </Col>
      <Col :span="12" :lg="6">
        <ul class="d-flex flex-column gap-3 list-unstyled mb-0">
          <li v-for="point in points" :key="point.title" class="d-flex gap-3 rounded-6 border p-4">
            <span
              class="d-inline-flex align-items-center justify-content-center rounded-circle border flex-shrink-0"
              style="width: 2rem; height: 2rem"
            >
              <Check :size="16" />
            </span>
            <span>
              <span class="d-block fw-medium">{{ point.title }}</span>
              <span class="d-block fg-3 mt-1">{{ point.body }}</span>
            </span>
          </li>
        </ul>
      </Col>
    </Row>
  </section>
</template>
