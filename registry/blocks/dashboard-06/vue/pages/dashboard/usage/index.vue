<script setup lang="ts">
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Progress } from "@/components/ui/progress";

const meters = [
  { name: "API requests", used: "8.4M", limit: "10M", percent: 84, status: "Near limit", note: "Resets in 9 days" },
  { name: "Object storage", used: "412 GB", limit: "1 TB", percent: 41, status: "Healthy", note: "Includes media & backups" },
  { name: "Active seats", used: "46", limit: "50", percent: 92, status: "Near limit", note: "4 seats remaining" },
  { name: "Build minutes", used: "1,080", limit: "1,000", percent: 100, status: "Over quota", note: "$0.02/min overage active" },
];

const statusVariant = (status: string) => (status === "Over quota" ? "destructive" : status === "Near limit" ? "default" : "outline");
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 66rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3 border-bottom pb-4">
      <div>
        <p class="fg-3 small mb-1">Plan: Scale · May 1 to May 31</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Usage and quotas</h1>
      </div>
      <Button variant="outline" size="sm">Manage plan limits</Button>
    </header>

    <Row class="g-4">
      <Col v-for="meter in meters" :key="meter.name" :md="6">
        <article class="border p-4 h-100 d-flex flex-column gap-3" style="border-radius: var(--radius)">
          <div class="d-flex align-items-center justify-content-between gap-2">
            <h2 class="h6 mb-0">{{ meter.name }}</h2>
            <Badge :variant="statusVariant(meter.status)">{{ meter.status }}</Badge>
          </div>
          <div class="d-flex align-items-baseline justify-content-between">
            <strong class="h3 mb-0" style="letter-spacing: -0.03em; font-variant-numeric: tabular-nums">{{ meter.used }}</strong>
            <span class="fg-3 small font-monospace">of {{ meter.limit }}</span>
          </div>
          <Progress :value="meter.percent" :aria-label="`${meter.name} usage: ${meter.percent}%`" />
          <span class="fg-3 small">{{ meter.note }}</span>
        </article>
      </Col>
    </Row>
  </main>
</template>
