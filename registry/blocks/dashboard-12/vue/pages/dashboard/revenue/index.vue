<script setup lang="ts">
import { computed, ref } from "vue";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";

type Cadence = "monthly" | "quarterly";

const summaries: Record<
  Cadence,
  {
    headline: [string, string, string][];
    tiers: [string, string, number, string][];
  }
> = {
  monthly: {
    headline: [
      ["MRR", "$128,400", "+14.2% MoM"],
      ["New business", "$21,900", "38 accounts"],
      ["Expansion", "$9,400", "14 upgrades"],
      ["Churned MRR", "$3,120", "2.4% logo churn"],
    ],
    tiers: [
      ["Enterprise", "$68,200", 53, "var(--chart-1)"],
      ["Team", "$41,800", 33, "var(--chart-2)"],
      ["Pro", "$18,400", 14, "var(--chart-3)"],
    ],
  },
  quarterly: {
    headline: [
      ["Q2 Revenue", "$374,900", "+19.6% QoQ"],
      ["New business", "$64,200", "109 accounts"],
      ["Expansion", "$28,600", "41 upgrades"],
      ["Churned MRR", "$8,940", "2.1% logo churn"],
    ],
    tiers: [
      ["Enterprise", "$204,500", 55, "var(--chart-1)"],
      ["Team", "$118,900", 32, "var(--chart-2)"],
      ["Pro", "$51,500", 13, "var(--chart-3)"],
    ],
  },
};

const cadence = ref<Cadence>("monthly");
const current = computed(() => summaries[cadence.value]);
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 68rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3 border-bottom pb-4">
      <div>
        <p class="fg-3 small mb-1">Finance</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Revenue summary</h1>
      </div>
      <div class="d-inline-flex border p-1 gap-1" style="border-radius: var(--radius)" role="group" aria-label="Reporting period">
        <Button type="button" size="sm" :variant="cadence === 'monthly' ? 'default' : 'ghost'" @click="cadence = 'monthly'">
          Monthly
        </Button>
        <Button type="button" size="sm" :variant="cadence === 'quarterly' ? 'default' : 'ghost'" @click="cadence = 'quarterly'">
          Quarterly
        </Button>
      </div>
    </header>

    <Row class="g-0 border-bottom">
      <Col v-for="[label, value, note] in current.headline" :key="label" :span="6" :lg="3" class="pb-4 pe-4">
        <span class="fg-3 small d-block mb-1">{{ label }}</span>
        <strong class="h2 d-block mb-1" style="letter-spacing: -0.04em; font-variant-numeric: tabular-nums">{{ value }}</strong>
        <span class="fg-3 small">{{ note }}</span>
      </Col>
    </Row>

    <section class="d-flex flex-column gap-3" aria-label="Revenue by plan tier">
      <h2 class="h6 mb-0">Breakdown by plan tier</h2>
      <div class="d-flex overflow-hidden" style="height: 0.875rem; border-radius: var(--radius)">
        <div
          v-for="[name, , share, color] in current.tiers"
          :key="name"
          :style="{ width: `${share}%`, background: color }"
          :title="`${name}: ${share}%`"
        />
      </div>
      <Row class="g-3 pt-2">
        <Col v-for="[name, total, share, color] in current.tiers" :key="name" :sm="4">
          <div class="border p-3 d-flex align-items-center justify-content-between" style="border-radius: var(--radius)">
            <span class="d-inline-flex align-items-center gap-2 small fw-medium">
              <span :style="{ width: '10px', height: '10px', borderRadius: '2px', background: color, display: 'inline-block' }" />
              {{ name }}
            </span>
            <span class="font-monospace small">
              {{ total }} <span class="fg-3">({{ share }}%)</span>
            </span>
          </div>
        </Col>
      </Row>
    </section>
  </main>
</template>
