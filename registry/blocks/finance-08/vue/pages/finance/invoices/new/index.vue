<script setup lang="ts">
import { computed, ref } from "vue";
import { Plus, Trash2 } from "@lucide/vue";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

interface Line {
  id: string;
  description: string;
  qty: number;
  rate: number;
}

const seed: Line[] = [
  { id: "1", description: "Brand workshop (half day)", qty: 1, rate: 1200 },
  { id: "2", description: "UI kit deliverable", qty: 1, rate: 800 },
  { id: "3", description: "Rush revision hours", qty: 4, rate: 95 },
];

const client = ref("Northwind Health");
const lines = ref<Line[]>(seed);
const taxRate = ref(8);

const subtotal = computed(() => lines.value.reduce((sum, line) => sum + line.qty * line.rate, 0));
const tax = computed(() => subtotal.value * (taxRate.value / 100));
const total = computed(() => subtotal.value + tax.value);

function updateLine(id: string, patch: Partial<Line>) {
  lines.value = lines.value.map((line) => (line.id === id ? { ...line, ...patch } : line));
}

function addLine() {
  lines.value = [...lines.value, { id: String(Date.now()), description: "", qty: 1, rate: 0 }];
}

function removeLine(id: string) {
  lines.value = lines.value.filter((l) => l.id !== id);
}

const currency = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "USD" });
</script>

<template>
  <main class="p-4 md:p-7 mx-auto" style="max-width: 64rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-5">
      <div>
        <p class="fg-3 small mb-1">Invoices</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">New invoice</h1>
      </div>
      <div class="d-flex flex-wrap gap-2">
        <Button type="button" variant="outline">Save draft</Button>
        <Button type="button">Send invoice</Button>
      </div>
    </header>

    <Row :gutter="5">
      <Col :span="12" :lg="8">
        <Field class="mb-4">
          <FieldLabel for="invoice-client">Bill to</FieldLabel>
          <Input id="invoice-client" v-model="client" />
        </Field>

        <div class="d-flex align-items-center justify-content-between gap-3 mb-3">
          <h2 class="h5 mb-0">Line items</h2>
          <Button type="button" size="sm" variant="outline" @click="addLine">
            <Plus :size="14" aria-hidden="true" />
            Add line
          </Button>
        </div>

        <ul class="list-unstyled mb-0 d-flex flex-column gap-3">
          <li v-for="line in lines" :key="line.id" class="border rounded-3 p-3">
            <div :class="$style.lineGrid">
              <Field class="mb-0">
                <FieldLabel :for="`desc-${line.id}`">Description</FieldLabel>
                <Input
                  :id="`desc-${line.id}`"
                  :model-value="line.description"
                  @update:model-value="(value) => updateLine(line.id, { description: String(value ?? '') })"
                />
              </Field>
              <Field class="mb-0">
                <FieldLabel :for="`qty-${line.id}`">Qty</FieldLabel>
                <Input
                  :id="`qty-${line.id}`"
                  type="number"
                  :min="0"
                  :model-value="line.qty"
                  @update:model-value="(value) => updateLine(line.id, { qty: Number(value) || 0 })"
                />
              </Field>
              <Field class="mb-0">
                <FieldLabel :for="`rate-${line.id}`">Rate</FieldLabel>
                <Input
                  :id="`rate-${line.id}`"
                  type="number"
                  :min="0"
                  step="0.01"
                  :model-value="line.rate"
                  @update:model-value="(value) => updateLine(line.id, { rate: Number(value) || 0 })"
                />
              </Field>
              <div class="d-flex flex-column align-items-end justify-content-end">
                <span class="fg-3 small mb-1">Line</span>
                <div class="d-flex align-items-center gap-2">
                  <span class="fw-medium" style="font-variant-numeric: tabular-nums">{{ currency(line.qty * line.rate) }}</span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Remove line"
                    :disabled="lines.length === 1"
                    @click="removeLine(line.id)"
                  >
                    <Trash2 :size="14" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </div>
          </li>
        </ul>
      </Col>

      <Col :span="12" :lg="4">
        <aside
          class="border rounded-3 p-4 d-flex flex-column gap-3 position-sticky"
          style="top: 1rem"
          aria-labelledby="invoice-totals"
        >
          <h2 id="invoice-totals" class="h5 mb-0">Totals</h2>
          <Field>
            <FieldLabel for="tax-rate">Tax rate (%)</FieldLabel>
            <Input
              id="tax-rate"
              type="number"
              :min="0"
              step="0.1"
              :model-value="taxRate"
              @update:model-value="(value) => (taxRate = Number(value) || 0)"
            />
          </Field>
          <Separator />
          <div class="d-flex justify-content-between gap-3">
            <span class="fg-3">Subtotal</span>
            <span style="font-variant-numeric: tabular-nums">{{ currency(subtotal) }}</span>
          </div>
          <div class="d-flex justify-content-between gap-3">
            <span class="fg-3">Tax</span>
            <span style="font-variant-numeric: tabular-nums">{{ currency(tax) }}</span>
          </div>
          <Separator />
          <div class="d-flex justify-content-between gap-3 align-items-baseline">
            <span class="fw-semibold">Due</span>
            <span class="fw-semibold" style="font-size: 1.5rem; letter-spacing: -0.03em; font-variant-numeric: tabular-nums">
              {{ currency(total) }}
            </span>
          </div>
        </aside>
      </Col>
    </Row>
  </main>
</template>

<style module>
@layer custom {
  .lineGrid {
    display: grid;
    gap: 0.75rem;
    grid-template-columns: 1fr;
  }

  @media (min-width: 768px) {
    .lineGrid {
      grid-template-columns: minmax(0, 1fr) 5rem 7rem auto;
      align-items: end;
    }
  }
}
</style>
