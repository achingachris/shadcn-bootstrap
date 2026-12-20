<script setup lang="ts">
import { ArrowLeft, Download, Share2 } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";
import { Separator } from "@/components/ui/separator";

const timeline = [
  { label: "Initiated", detail: "Mar 4 · 09:12", done: true },
  { label: "Authorized", detail: "Mar 4 · 09:12", done: true },
  { label: "Settled", detail: "Mar 4 · 09:14", done: true },
  { label: "Receipt ready", detail: "Mar 4 · 09:14", done: true },
];

const receipt = [
  ["Merchant", "Harbor Coffee"],
  ["Category", "Food and drink"],
  ["Method", "Visa ···9021"],
  ["Reference", "TX-8842-19"],
  ["Location", "Nairobi, KE"],
];

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <main class="p-4 md:p-7 mx-auto" style="max-width: 52rem">
    <div class="mb-4">
      <Button variant="ghost" size="sm" as="a" href="#">
        <ArrowLeft :size="14" aria-hidden="true" />
        Back to activity
      </Button>
    </div>

    <Row :gutter="5">
      <Col :span="12" :lg="5">
        <div class="d-flex flex-column gap-3 mb-4">
          <Badge class="align-self-start theme-success">Settled</Badge>
          <div>
            <p class="fg-3 small mb-1">Payment</p>
            <h1
              class="mb-0 fw-semibold"
              style="
                font-size: clamp(2rem, 5vw, 2.75rem);
                letter-spacing: -0.05em;
                font-variant-numeric: tabular-nums;
                line-height: 1;
              "
            >
              -$6.40
            </h1>
          </div>
          <p class="mb-0">Harbor Coffee · Card ending 9021</p>
        </div>

        <div class="d-flex flex-wrap gap-2 mb-5">
          <Button type="button" size="sm">
            <Download :size="14" aria-hidden="true" />
            Download receipt
          </Button>
          <Button type="button" size="sm" variant="outline">
            <Share2 :size="14" aria-hidden="true" />
            Share
          </Button>
        </div>

        <h2 class="h6 mb-3">Status</h2>
        <ol class="list-unstyled mb-0">
          <li v-for="(step, index) in timeline" :key="step.label" class="d-flex gap-3">
            <div class="d-flex flex-column align-items-center">
              <span
                class="rounded-3 flex-shrink-0"
                :style="{
                  width: '0.65rem',
                  height: '0.65rem',
                  marginTop: '0.35rem',
                  background: step.done ? 'var(--foreground)' : 'var(--border)',
                }"
                aria-hidden="true"
              />
              <span
                v-if="index < timeline.length - 1"
                class="flex-grow-1"
                style="width: 1px; min-height: 1.5rem; background: var(--border)"
                aria-hidden="true"
              />
            </div>
            <div :class="{ 'pb-3': index < timeline.length - 1 }">
              <p class="mb-0 fw-medium">{{ step.label }}</p>
              <p class="fg-3 small mb-0">{{ step.detail }}</p>
            </div>
          </li>
        </ol>
      </Col>

      <Col :span="12" :lg="7">
        <Card>
          <CardHeader>
            <CardTitle>Receipt</CardTitle>
          </CardHeader>
          <CardContent>
            <dl class="mb-0">
              <div v-for="([label, value], index) in receipt" :key="label">
                <Separator v-if="index > 0" class="my-3" />
                <div class="d-flex justify-content-between gap-3">
                  <dt class="fg-3 mb-0">{{ label }}</dt>
                  <dd class="mb-0 text-end fw-medium">{{ value }}</dd>
                </div>
              </div>
            </dl>
          </CardContent>
        </Card>
      </Col>
    </Row>
  </main>
</template>
