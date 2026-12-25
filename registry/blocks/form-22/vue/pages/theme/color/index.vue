<script setup lang="ts">
import { computed, ref } from "vue";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const swatches = ["#0a0a0a", "#2563eb", "#16a34a", "#dc2626", "#ca8a04", "#7c3aed"];

function luminance(hex: string) {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return 0;
  const rgb = [0, 2, 4].map((i) => {
    const channel = parseInt(clean.slice(i, i + 2), 16) / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

function contrast(hex: string, against: number) {
  const l = luminance(hex);
  const lighter = Math.max(l, against);
  const darker = Math.min(l, against);
  return (lighter + 0.05) / (darker + 0.05);
}

const color = ref("#2563eb");
const ratioOnWhite = computed(() => contrast(color.value, 1));
const ratioOnBlack = computed(() => contrast(color.value, 0));
const valid = computed(() => /^#[0-9a-fA-F]{6}$/.test(color.value));

function setColor(value: string | number | undefined) {
  color.value = String(value ?? "");
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 28rem">
    <header>
      <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Accent color</h1>
      <p class="fg-3 mb-0">Pick a swatch or enter a hex value.</p>
    </header>

    <div class="d-flex flex-wrap gap-2" role="group" aria-label="Swatches">
      <button
        v-for="swatch in swatches"
        :key="swatch"
        type="button"
        :class="$style.swatch"
        :style="{ background: swatch }"
        :aria-label="swatch"
        :aria-pressed="color.toLowerCase() === swatch.toLowerCase()"
        @click="color = swatch"
      />
    </div>

    <Field>
      <FieldLabel for="hex">Hex</FieldLabel>
      <div class="d-flex gap-2">
        <Input
          id="hex"
          :model-value="color"
          :spellcheck="false"
          :aria-invalid="valid ? undefined : true"
          @update:model-value="setColor"
        />
        <input
          type="color"
          aria-label="Color picker"
          :value="valid ? color : '#000000'"
          style="width: 3rem; height: 2.5rem; padding: 0; border: 1px solid var(--border); border-radius: var(--radius); background: transparent"
          @input="setColor(($event.target as HTMLInputElement).value)"
        >
      </div>
      <FieldDescription v-if="!valid" class="fg-danger">Use a 6-digit hex like #2563eb.</FieldDescription>
    </Field>

    <div
      :class="$style.preview"
      :style="{ background: valid ? color : 'var(--bg-1)', color: ratioOnWhite >= 4.5 ? '#fff' : '#000' }"
    >
      <p class="mb-1 fw-medium" style="color: inherit">Sample label</p>
      <p class="small mb-0" style="color: inherit; opacity: 0.85">
        Contrast vs white: {{ ratioOnWhite.toFixed(2) }} · vs black: {{ ratioOnBlack.toFixed(2) }}
      </p>
    </div>

    <p class="small fg-3 mb-0">
      Aim for 4.5:1 against the surface you place text on.
      {{ ratioOnWhite >= 4.5 || ratioOnBlack >= 4.5 ? "This color clears AA on at least one." : "Try a darker or lighter accent." }}
    </p>

    <Button type="button" class="align-self-start" :disabled="!valid">Apply accent</Button>
  </main>
</template>

<style module>
@layer custom {
  .swatch {
    width: 2rem;
    height: 2rem;
    border-radius: 9999px;
    border: 2px solid transparent;
    padding: 0;
    cursor: pointer;
  }

  .swatch[aria-pressed="true"] {
    border-color: var(--foreground);
    outline: 2px solid var(--background);
    outline-offset: -4px;
  }

  .preview {
    border-radius: var(--radius);
    padding: 1.25rem 1.5rem;
    border: 1px solid var(--border);
  }
}
</style>
