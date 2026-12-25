<script setup lang="ts">
import { ref } from "vue";
import { Check, Copy, Gift } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

const rewards = [
  { at: 1, label: "1 month Pro for you" },
  { at: 3, label: "Custom theme pack" },
  { at: 5, label: "Team plan discount" },
];

const invited = 3;
const goal = 5;
const link = "https://example.com/r/ya-northwind";
const copied = ref(false);
const pct = Math.round((invited / goal) * 100);

async function copy() {
  try {
    await navigator.clipboard.writeText(link);
  } catch {
    // demo
  }
  copied.value = true;
  window.setTimeout(() => (copied.value = false), 1500);
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto" style="max-width: 36rem">
    <Card>
      <CardHeader>
        <div class="d-flex align-items-center gap-2 mb-2">
          <Gift :size="18" aria-hidden="true" />
          <CardDescription class="mb-0">Referral program</CardDescription>
        </div>
        <CardTitle class="h3 mb-0" style="letter-spacing: -0.03em">Invite friends, unlock rewards</CardTitle>
      </CardHeader>
      <CardContent class="d-flex flex-column gap-4">
        <div>
          <div class="d-flex justify-content-between gap-2 mb-2">
            <span class="fw-medium">{{ invited }} of {{ goal }} invites</span>
            <span class="fg-3 small">{{ pct }}%</span>
          </div>
          <Progress :value="pct" aria-label="Referral progress" />
        </div>

        <div class="d-flex gap-2">
          <input readonly :value="link" aria-label="Referral link" class="form-control">
          <Button type="button" variant="outline" @click="copy">
            <Check v-if="copied" :size="14" />
            <Copy v-else :size="14" />
            {{ copied ? "Copied" : "Copy" }}
          </Button>
        </div>

        <Separator />

        <ol class="list-unstyled mb-0 d-flex flex-column gap-3">
          <li v-for="r in rewards" :key="r.at" class="d-flex align-items-center justify-content-between gap-3">
            <div>
              <p class="mb-0 fw-medium">{{ r.label }}</p>
              <p class="mb-0 fg-3 small">At {{ r.at }} successful invite{{ r.at === 1 ? "" : "s" }}</p>
            </div>
            <span :class="invited >= r.at ? 'fw-medium' : 'fg-3'" :aria-label="invited >= r.at ? 'Unlocked' : 'Locked'">
              {{ invited >= r.at ? "Unlocked" : "Locked" }}
            </span>
          </li>
        </ol>
      </CardContent>
    </Card>
  </main>
</template>
