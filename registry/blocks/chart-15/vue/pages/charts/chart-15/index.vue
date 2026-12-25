<script setup lang="ts">
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";

const steps = [
  { name: "Visited", value: 12400 },
  { name: "Signed up", value: 4100 },
  { name: "Activated", value: 2650 },
  { name: "Trial started", value: 1480 },
  { name: "Paid", value: 620 },
];

const max = steps[0].value;

// Each step's width, and its drop-off and kept rate against the step before it.
const rows = steps.map((step, i) => {
  const prev = steps[i - 1];
  const width = `${Math.max((step.value / max) * 100, 28)}%`;
  const drop = prev ? ((prev.value - step.value) / prev.value) * 100 : 0;
  const rate = prev ? (step.value / prev.value) * 100 : 100;
  return { ...step, width, drop, rate };
});
</script>

<template>
  <section class="px-7 py-11">
    <Row>
      <Col :span="12" :lg="8" style="margin-inline: auto">
        <Card>
          <CardHeader>
            <CardTitle>Signup funnel</CardTitle>
            <CardDescription>Step-to-step conversion for the last 30 days</CardDescription>
          </CardHeader>
          <CardContent>
            <div :class="$style.funnel" role="list" aria-label="Conversion funnel">
              <div
                v-for="(step, i) in rows"
                :key="step.name"
                class="w-100 d-flex flex-column align-items-center"
                role="listitem"
              >
                <div v-if="i > 0" :class="$style.meta">
                  <span :class="$style.drop">
                    Drop-off {{ step.drop.toFixed(0) }}% · kept {{ step.rate.toFixed(0) }}%
                  </span>
                </div>
                <div :class="$style.step" :style="{ width: step.width }" tabindex="0">
                  <span class="fw-medium">{{ step.name }}</span>
                  <span class="font-monospace">{{ step.value.toLocaleString("en-US") }}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </Col>
    </Row>
  </section>
</template>

<style module>
@layer custom {
  .funnel {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    align-items: center;
  }

  .step {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.85rem 1rem;
    border-radius: var(--bs-border-radius, 0.5rem);
    background: var(--chart-1);
    color: var(--background);
    min-height: 3rem;
  }

  .meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1rem;
    width: min(100%, 28rem);
    margin-block: 0.15rem 0.35rem;
    font-size: 0.8125rem;
  }

  .drop {
    color: var(--bs-secondary-color, var(--muted-foreground));
  }
}
</style>
