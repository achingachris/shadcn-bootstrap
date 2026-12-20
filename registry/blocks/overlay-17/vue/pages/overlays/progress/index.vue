<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";
import { Progress } from "@/components/ui/progress";
import { Stepper, StepperDescription, StepperIndicator, StepperItem, StepperTitle } from "@/components/ui/stepper";

const bar = ref(18);
const circle = ref(42);
const step = ref(2);

let timer: number | undefined;

onMounted(() => {
  timer = window.setInterval(() => {
    bar.value = bar.value >= 100 ? 12 : bar.value + 8;
    circle.value = circle.value >= 100 ? 20 : circle.value + 6;
  }, 900);
});

onBeforeUnmount(() => window.clearInterval(timer));
</script>

<template>
  <main class="min-vh-100 px-7 py-9">
    <div class="mx-auto" style="max-width: 52rem">
      <p class="fg-3 small mb-2">Imports · Progress</p>
      <h1 class="h3 mb-6" style="letter-spacing: -0.03em">Bring data in</h1>

      <Row :gutter="4">
        <Col :span="12" :md="6">
          <Card class="h-100">
            <CardHeader>
              <CardTitle>Upload bar</CardTitle>
              <CardDescription>customers.csv · determinate progress</CardDescription>
            </CardHeader>
            <CardContent class="d-flex flex-column gap-3">
              <div class="d-flex justify-content-between small">
                <span>Uploading</span>
                <span style="font-variant-numeric: tabular-nums">{{ bar }}%</span>
              </div>
              <Progress :value="bar" aria-label="Upload progress" />
            </CardContent>
          </Card>
        </Col>
        <Col :span="12" :md="6">
          <Card class="h-100">
            <CardHeader>
              <CardTitle>Sync circle</CardTitle>
              <CardDescription>Mirror job across regions</CardDescription>
            </CardHeader>
            <CardContent class="d-flex align-items-center gap-4">
              <div
                :class="$style.circle"
                :style="{ '--_value': circle }"
                role="progressbar"
                aria-valuemin="0"
                aria-valuemax="100"
                :aria-valuenow="circle"
                aria-label="Sync progress"
              >
                <div :class="$style.circleInner">{{ circle }}%</div>
              </div>
              <p class="fg-3 small mb-0">Circle uses a conic fill so light and dark both stay crisp.</p>
            </CardContent>
          </Card>
        </Col>
        <Col :span="12">
          <div class="border rounded-3 p-4">
            <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
              <div>
                <p class="mb-1 fw-medium">Setup steps</p>
                <p class="fg-3 small mb-0">Move the active step without leaving the page.</p>
              </div>
              <div class="d-flex gap-2">
                <Button size="sm" variant="outline" :disabled="step <= 1" @click="step--">Back</Button>
                <Button size="sm" :disabled="step >= 3" @click="step++">Next</Button>
              </div>
            </div>
            <Stepper :value="step" orientation="horizontal">
              <StepperItem :step="1">
                <StepperIndicator />
                <div>
                  <StepperTitle>Connect</StepperTitle>
                  <StepperDescription>Source credentials</StepperDescription>
                </div>
              </StepperItem>
              <StepperItem :step="2">
                <StepperIndicator />
                <div>
                  <StepperTitle>Map fields</StepperTitle>
                  <StepperDescription>Match columns</StepperDescription>
                </div>
              </StepperItem>
              <StepperItem :step="3">
                <StepperIndicator />
                <div>
                  <StepperTitle>Review</StepperTitle>
                  <StepperDescription>Run import</StepperDescription>
                </div>
              </StepperItem>
            </Stepper>
          </div>
        </Col>
      </Row>
    </div>
  </main>
</template>

<style module>
@layer custom {
  .circle {
    --_size: 5.5rem;
    --_track: color-mix(in oklch, var(--border) 90%, transparent);
    --_value: 0;
    width: var(--_size);
    height: var(--_size);
    border-radius: 999px;
    background: conic-gradient(var(--foreground) calc(var(--_value) * 1%), var(--_track) 0);
    display: grid;
    place-items: center;
  }

  .circleInner {
    width: calc(var(--_size) - 0.85rem);
    height: calc(var(--_size) - 0.85rem);
    border-radius: 999px;
    background: var(--background);
    display: grid;
    place-items: center;
    font-variant-numeric: tabular-nums;
    font-size: 0.925rem;
    font-weight: 600;
  }
}
</style>
