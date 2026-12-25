<script setup lang="ts">
import { ref } from "vue";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const methods = [
  { id: "standard", title: "Standard", eta: "Arrives Mar 18 to Mar 21", price: "$12" },
  { id: "express", title: "Express", eta: "Arrives Mar 14", price: "$24" },
  { id: "overnight", title: "Overnight", eta: "Arrives Mar 12 by 8pm", price: "$42" },
];

const method = ref("standard");
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 32rem">
    <header class="border-bottom pb-4">
      <p class="fg-3 small mb-1">Checkout</p>
      <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Shipping method</h1>
    </header>

    <RadioGroup v-model="method" aria-label="Shipping method" class="d-flex flex-column gap-2">
      <label
        v-for="item in methods"
        :key="item.id"
        :for="`ship-${item.id}`"
        class="border p-3 d-flex align-items-start gap-3"
        :style="method === item.id ? { outline: '2px solid var(--foreground)', outlineOffset: '-2px' } : undefined"
      >
        <div class="radio-group-item pt-1">
          <RadioGroupItem :id="`ship-${item.id}`" :value="item.id" />
        </div>
        <div class="flex-grow-1 min-w-0">
          <Label :for="`ship-${item.id}`" class="fw-medium">{{ item.title }}</Label>
          <p class="fg-3 small mb-0">{{ item.eta }}</p>
        </div>
        <span class="fw-medium" style="font-variant-numeric: tabular-nums">{{ item.price }}</span>
      </label>
    </RadioGroup>

    <Button type="button" class="align-self-start">Continue to payment</Button>
  </main>
</template>
