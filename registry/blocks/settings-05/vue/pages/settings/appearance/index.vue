<script setup lang="ts">
import { computed, ref, type StyleValue } from "vue";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Field, FieldLabel } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const accents = [
  { id: "neutral", label: "Neutral" },
  { id: "blue", label: "Blue" },
  { id: "green", label: "Green" },
  { id: "orange", label: "Orange" },
] as const;

const themes = [
  { value: "light", label: "Light", note: "Always use the light palette" },
  { value: "dark", label: "Dark", note: "Always use the dark palette" },
  { value: "system", label: "System", note: "Follow the OS preference" },
];

const densities = [
  { value: "compact", label: "Compact" },
  { value: "comfortable", label: "Comfortable" },
  { value: "spacious", label: "Spacious" },
];

const theme = ref("system");
const accent = ref("neutral");
const density = ref("comfortable");

const previewPad = computed(() => (density.value === "compact" ? "p-3" : density.value === "spacious" ? "p-5" : "p-4"));
const buttonSize = computed(() => (density.value === "compact" ? "sm" : "default"));

const previewStyle = computed<StyleValue>(() => ({
  borderRadius: "var(--radius)",
  background: theme.value === "dark" ? "var(--foreground)" : "var(--background)",
  color: theme.value === "dark" ? "var(--background)" : "inherit",
}));

const primaryStyle = computed<StyleValue>(() =>
  theme.value === "dark"
    ? {
        "--bs-btn-color": "var(--foreground)",
        "--bs-btn-bg": "var(--background)",
        "--bs-btn-border-color": "var(--background)",
        "--bs-btn-hover-color": "var(--foreground)",
        "--bs-btn-hover-bg": "var(--background)",
        "--bs-btn-hover-border-color": "var(--background)",
      }
    : undefined,
);
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto" style="max-width: 58rem">
    <header class="border-bottom pb-4 mb-5">
      <p class="fg-3 small mb-1">Settings</p>
      <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Appearance</h1>
      <p class="fg-3 mb-0">Theme, accent color, and density. Preview updates as you choose.</p>
    </header>

    <Row class="g-5">
      <Col :span="12" :lg="5" class="d-flex flex-column gap-5">
        <Field>
          <FieldLabel class="mb-3">Theme</FieldLabel>
          <RadioGroup v-model="theme" aria-label="Theme" class="d-flex flex-column gap-2">
            <div
              v-for="option in themes"
              :key="option.value"
              class="radio-group-item d-flex align-items-start gap-3 border p-3"
              style="border-radius: var(--radius)"
            >
              <RadioGroupItem :value="option.value" :id="`theme-${option.value}`" class="mt-1" />
              <div>
                <Label :for="`theme-${option.value}`" class="fw-medium">{{ option.label }}</Label>
                <p class="fg-3 small mb-0">{{ option.note }}</p>
              </div>
            </div>
          </RadioGroup>
        </Field>

        <Field>
          <FieldLabel class="mb-3">Accent</FieldLabel>
          <div class="d-flex flex-wrap gap-2" role="group" aria-label="Accent color">
            <Button
              v-for="item in accents"
              :key="item.id"
              type="button"
              size="sm"
              :variant="accent === item.id ? 'default' : 'outline'"
              :aria-pressed="accent === item.id"
              @click="accent = item.id"
            >
              {{ item.label }}
            </Button>
          </div>
        </Field>

        <Field>
          <FieldLabel class="mb-3">Density</FieldLabel>
          <RadioGroup v-model="density" aria-label="Density" class="d-flex flex-wrap gap-2">
            <div v-for="option in densities" :key="option.value" class="radio-group-item d-flex align-items-center gap-2">
              <RadioGroupItem :value="option.value" :id="`density-${option.value}`" />
              <Label :for="`density-${option.value}`">{{ option.label }}</Label>
            </div>
          </RadioGroup>
        </Field>
      </Col>

      <Col :span="12" :lg="7">
        <div class="border h-100 d-flex flex-column gap-3" :style="previewStyle">
          <div :class="`border-bottom ${previewPad}`">
            <p class="small mb-1" style="opacity: 0.7">Live preview</p>
            <h2 class="h4 mb-0" style="letter-spacing: -0.03em; color: inherit">Northwind workspace</h2>
          </div>
          <div :class="`${previewPad} d-flex flex-column gap-3`">
            <div class="d-flex flex-wrap align-items-center gap-2">
              <Badge variant="outline">Accent: {{ accent }}</Badge>
              <Badge variant="secondary">{{ theme }} theme</Badge>
              <Badge variant="outline">{{ density }}</Badge>
            </div>
            <p class="mb-0 small" style="opacity: 0.8">
              Buttons, tables, and sidebars use this density. Accent paints primary actions and focus rings.
            </p>
            <div class="d-flex flex-wrap gap-2">
              <Button type="button" :size="buttonSize" :style="primaryStyle">Primary action</Button>
              <Button type="button" variant="outline" :size="buttonSize">Secondary</Button>
            </div>
          </div>
        </div>
      </Col>
    </Row>
  </main>
</template>
