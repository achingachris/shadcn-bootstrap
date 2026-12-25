<script setup lang="ts">
import { computed, ref } from "vue";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

const colors = [
  { id: "navy", label: "Navy" },
  { id: "stone", label: "Stone" },
  { id: "rust", label: "Rust" },
] as const;

const sizes = ["28", "30", "32", "34", "36"] as const;

/** Unavailable combinations for the demo. */
const unavailable = new Set(["navy:36", "stone:28", "rust:30", "rust:36"]);

const color = ref<(typeof colors)[number]["id"]>("navy");
const size = ref<(typeof sizes)[number]>("32");

const isUnavailable = computed(() => unavailable.has(`${color.value}:${size.value}`));

const sizeAvailability = computed(() =>
  sizes.map((item) => ({
    size: item,
    available: !unavailable.has(`${color.value}:${item}`),
  })),
);
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 28rem">
    <header>
      <p class="fg-3 small mb-1">Variants</p>
      <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Straight jean</h1>
    </header>

    <div>
      <Label class="mb-2 d-block">Color</Label>
      <div class="d-flex flex-wrap gap-2" role="radiogroup" aria-label="Color">
        <button
          v-for="item in colors"
          :key="item.id"
          type="button"
          role="radio"
          :aria-checked="color === item.id"
          :class="['btn', color === item.id ? 'btn-solid' : 'btn-outline']"
          @click="color = item.id"
        >
          {{ item.label }}
        </button>
      </div>
    </div>

    <div>
      <Label class="mb-2 d-block">Waist</Label>
      <div class="d-flex flex-wrap gap-2" role="radiogroup" aria-label="Waist size">
        <button
          v-for="item in sizeAvailability"
          :key="item.size"
          type="button"
          role="radio"
          :aria-checked="size === item.size"
          :aria-disabled="!item.available"
          :disabled="!item.available"
          :class="['btn', size === item.size ? 'btn-solid' : 'btn-outline']"
          :style="!item.available ? { textDecoration: 'line-through', opacity: 0.45 } : undefined"
          @click="item.available && (size = item.size)"
        >
          {{ item.size }}
        </button>
      </div>
    </div>

    <Alert v-if="isUnavailable">
      <AlertTitle>Unavailable</AlertTitle>
      <AlertDescription>That color and waist combination is out of stock. Pick another size.</AlertDescription>
    </Alert>
    <p v-else class="fg-3 small mb-0">In stock for this combination.</p>

    <Button type="button" :disabled="isUnavailable">Add to cart</Button>
  </main>
</template>
