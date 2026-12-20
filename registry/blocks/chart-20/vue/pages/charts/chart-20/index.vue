<script setup lang="ts">
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";

const sources = [
  { name: "Organic", value: 420 },
  { name: "Paid", value: 310 },
  { name: "Referral", value: 180 },
];

const outcomes = [
  { name: "Signup", value: 390 },
  { name: "Bounce", value: 320 },
  { name: "Subscribe", value: 200 },
];

// Paths roughly map source rows to outcome rows
const links = [
  { d: "M0 40 C120 40, 120 50, 240 50", w: 28 },
  { d: "M0 40 C120 40, 120 150, 240 150", w: 14 },
  { d: "M0 120 C120 120, 120 50, 240 50", w: 18 },
  { d: "M0 120 C120 120, 120 150, 240 150", w: 16 },
  { d: "M0 120 C120 120, 120 250, 240 250", w: 10 },
  { d: "M0 200 C120 200, 120 250, 240 250", w: 22 },
];
</script>

<template>
  <section class="px-7 py-11">
    <Row>
      <Col :span="12" :lg="10" style="margin-inline: auto">
        <Card>
          <CardHeader>
            <CardTitle>Traffic flow</CardTitle>
            <CardDescription>Sources on the left, outcomes on the right</CardDescription>
          </CardHeader>
          <CardContent>
            <div :class="$style.sankey" role="img" aria-label="Sankey diagram of traffic from source to outcome">
              <div :class="$style.col">
                <div v-for="s in sources" :key="s.name" :class="$style.node">
                  {{ s.name }}
                  <div class="fg-3 fw-normal small">{{ s.value.toLocaleString("en-US") }}</div>
                </div>
              </div>
              <svg :class="$style.flows" viewBox="0 0 240 300" preserveAspectRatio="none" aria-hidden="true">
                <path v-for="link in links" :key="link.d" :class="$style.flow" :d="link.d" :stroke-width="link.w" />
              </svg>
              <div :class="$style.col">
                <div v-for="o in outcomes" :key="o.name" :class="$style.node">
                  {{ o.name }}
                  <div class="fg-3 fw-normal small">{{ o.value.toLocaleString("en-US") }}</div>
                </div>
              </div>
            </div>
            <p :class="[$style.caption, 'mb-0']">Organic and paid feed most signups; referral leans toward subscribe.</p>
          </CardContent>
        </Card>
      </Col>
    </Row>
  </section>
</template>

<style module>
@layer custom {
  .sankey {
    display: grid;
    grid-template-columns: auto 1fr auto;
    gap: 0.75rem;
    align-items: stretch;
    min-height: 16rem;
  }

  .col {
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    gap: 0.5rem;
  }

  .node {
    padding: 0.65rem 0.85rem;
    border-radius: var(--bs-border-radius-sm, 0.375rem);
    background: var(--muted);
    border: 1px solid var(--border);
    font-size: 0.8125rem;
    font-weight: 500;
    min-width: 6.5rem;
  }

  .flows {
    width: 100%;
    height: 100%;
    min-height: 16rem;
  }

  .flow {
    fill: none;
    stroke-linecap: butt;
    opacity: 0.45;
  }

  .flow:nth-child(1) {
    stroke: var(--chart-1);
  }

  .flow:nth-child(2) {
    stroke: var(--chart-2);
  }

  .flow:nth-child(3) {
    stroke: var(--chart-3);
  }

  .flow:nth-child(4) {
    stroke: var(--chart-4);
  }

  .flow:nth-child(5) {
    stroke: var(--chart-5);
  }

  .flow:nth-child(6) {
    stroke: var(--chart-1);
  }

  .caption {
    margin-block-start: 1rem;
    font-size: 0.8125rem;
    color: var(--bs-secondary-color, var(--muted-foreground));
  }
}
</style>
