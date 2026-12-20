<script setup lang="ts">
import { computed, ref } from "vue";
import { Coins, Layers3 } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

const WINDOW = 128_000;

const promptTokens = ref(18_400);
const completionTokens = ref(2_650);

const used = computed(() => promptTokens.value + completionTokens.value);
const percent = computed(() => Math.min(100, Math.round((used.value / WINDOW) * 100)));
const cost = computed(() => {
  const input = (promptTokens.value / 1_000_000) * 2.5;
  const output = (completionTokens.value / 1_000_000) * 10;
  return input + output;
});

const tone = computed(() =>
  percent.value >= 85 ? "Near limit" : percent.value >= 60 ? "Healthy headroom" : "Plenty of room",
);

function simulate() {
  promptTokens.value += 4_000;
  completionTokens.value += 800;
}

function reset() {
  promptTokens.value = 18_400;
  completionTokens.value = 2_650;
}
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto" style="max-width: 40rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-5">
      <div>
        <p class="small fg-3 mb-1">Session meter</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Tokens and cost</h1>
        <p class="fg-3 mb-0">Context window for Flash 4 · {{ WINDOW.toLocaleString() }} tokens</p>
      </div>
      <Badge variant="outline">{{ tone }}</Badge>
    </header>

    <Card>
      <CardHeader>
        <CardTitle>Context used</CardTitle>
        <CardDescription>
          <span style="font-variant-numeric: tabular-nums">{{ used.toLocaleString() }} / {{ WINDOW.toLocaleString() }}</span>
        </CardDescription>
      </CardHeader>
      <CardContent class="d-flex flex-column gap-4">
        <div>
          <Progress :value="percent" aria-label="Context window usage" class="mb-2" />
          <p class="small fg-3 mb-0" style="font-variant-numeric: tabular-nums">
            {{ percent }}% of the window · {{ (WINDOW - used).toLocaleString() }} remaining
          </p>
        </div>

        <Separator />

        <div class="d-flex flex-column gap-3">
          <div class="d-flex align-items-center justify-content-between gap-3">
            <div class="d-flex align-items-center gap-2">
              <Layers3 :size="16" aria-hidden="true" class="fg-3" />
              <div>
                <p class="mb-0 fw-medium">Prompt</p>
                <p class="small fg-3 mb-0">System, history, attachments</p>
              </div>
            </div>
            <p class="mb-0 fw-medium" style="font-variant-numeric: tabular-nums">
              {{ promptTokens.toLocaleString() }}
            </p>
          </div>
          <div class="d-flex align-items-center justify-content-between gap-3">
            <div class="d-flex align-items-center gap-2">
              <Layers3 :size="16" aria-hidden="true" class="fg-3" />
              <div>
                <p class="mb-0 fw-medium">Completion</p>
                <p class="small fg-3 mb-0">This turn's reply</p>
              </div>
            </div>
            <p class="mb-0 fw-medium" style="font-variant-numeric: tabular-nums">
              {{ completionTokens.toLocaleString() }}
            </p>
          </div>
          <div class="d-flex align-items-center justify-content-between gap-3">
            <div class="d-flex align-items-center gap-2">
              <Coins :size="16" aria-hidden="true" class="fg-3" />
              <div>
                <p class="mb-0 fw-medium">Estimated cost</p>
                <p class="small fg-3 mb-0">Sample rates for the demo</p>
              </div>
            </div>
            <p class="mb-0 fw-medium" style="font-variant-numeric: tabular-nums">${{ cost.toFixed(4) }}</p>
          </div>
        </div>

        <div class="d-flex flex-wrap gap-2">
          <Button type="button" size="sm" variant="outline" @click="simulate">Simulate next turn</Button>
          <Button type="button" size="sm" variant="ghost" @click="reset">Reset</Button>
        </div>
      </CardContent>
    </Card>
  </main>
</template>
