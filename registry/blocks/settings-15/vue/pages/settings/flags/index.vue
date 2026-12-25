<script setup lang="ts">
import { computed, ref } from "vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type Flag = {
  id: string;
  key: string;
  description: string;
  env: "Production" | "Staging" | "Development";
  enabled: boolean;
  rollout: number;
};

const seed: Flag[] = [
  {
    id: "1",
    key: "checkout.express",
    description: "One-click checkout on invoices",
    env: "Production",
    enabled: true,
    rollout: 25,
  },
  {
    id: "2",
    key: "editor.ai_suggest",
    description: "Inline AI rewrite suggestions",
    env: "Staging",
    enabled: true,
    rollout: 100,
  },
  {
    id: "3",
    key: "nav.command_palette",
    description: "Global command palette",
    env: "Production",
    enabled: true,
    rollout: 100,
  },
  {
    id: "4",
    key: "billing.usage_alerts",
    description: "Email when usage crosses 80%",
    env: "Development",
    enabled: false,
    rollout: 0,
  },
];

const flags = ref(seed);
const selectedId = ref(seed[0]!.id);
const selected = computed(() => flags.value.find((flag) => flag.id === selectedId.value) ?? flags.value[0]!);

function updateSelected(patch: Partial<Flag>) {
  flags.value = flags.value.map((flag) => (flag.id === selected.value.id ? { ...flag, ...patch } : flag));
}

function setEnabled(id: string, next: boolean | undefined) {
  flags.value = flags.value.map((item) => (item.id === id ? { ...item, enabled: !!next } : item));
}

function setRollout(value: number | undefined) {
  updateSelected({ rollout: value ?? 0 });
}
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 56rem">
    <header class="border-bottom pb-4">
      <p class="fg-3 small mb-1">Settings</p>
      <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Feature flags</h1>
      <p class="fg-3 mb-0">Toggle flags per environment and set a gradual rollout.</p>
    </header>

    <div class="border" style="border-radius: var(--radius)">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Flag</TableHead>
            <TableHead>Environment</TableHead>
            <TableHead>Rollout</TableHead>
            <TableHead class="text-end">Enabled</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow
            v-for="flag in flags"
            :key="flag.id"
            :class="{ 'table-active': flag.id === selectedId }"
            style="cursor: pointer"
            @click="selectedId = flag.id"
          >
            <TableCell>
              <p class="font-monospace small fw-medium mb-0">{{ flag.key }}</p>
              <p class="fg-3 small mb-0">{{ flag.description }}</p>
            </TableCell>
            <TableCell>
              <Badge variant="outline">{{ flag.env }}</Badge>
            </TableCell>
            <TableCell class="font-monospace small">{{ flag.rollout }}%</TableCell>
            <TableCell class="text-end" @click.stop>
              <Switch
                :model-value="flag.enabled"
                :aria-label="`Enable ${flag.key}`"
                @update:model-value="(next) => setEnabled(flag.id, next)"
              />
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>

    <section class="border p-4 d-flex flex-column gap-4" style="border-radius: var(--radius)">
      <div>
        <h2 class="h5 mb-1 font-monospace">{{ selected.key }}</h2>
        <p class="fg-3 small mb-0">{{ selected.description }}</p>
      </div>
      <Field>
        <div class="d-flex align-items-center justify-content-between gap-3 mb-2">
          <FieldLabel for="rollout">Rollout percentage</FieldLabel>
          <span class="font-monospace small">{{ selected.rollout }}%</span>
        </div>
        <Slider
          id="rollout"
          :min="0"
          :max="100"
          :step="5"
          :model-value="selected.rollout"
          :disabled="!selected.enabled"
          aria-label="Rollout percentage"
          @update:model-value="setRollout"
        />
        <FieldDescription>Traffic percentage that receives this flag when it is enabled.</FieldDescription>
      </Field>
      <div>
        <Button type="button" size="sm">Save flag</Button>
      </div>
    </section>
  </main>
</template>
