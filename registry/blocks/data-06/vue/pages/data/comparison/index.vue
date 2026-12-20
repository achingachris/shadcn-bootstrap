<script setup lang="ts">
import { computed, ref } from "vue";
import { Check, Minus } from "@lucide/vue";

import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const specs: { feature: string; starter: boolean | string; team: boolean | string; enterprise: boolean | string }[] = [
  { feature: "Unlimited projects", starter: true, team: true, enterprise: true },
  { feature: "Custom domains", starter: "3", team: "25", enterprise: "Unlimited" },
  { feature: "SAML SSO & SCIM", starter: false, team: false, enterprise: true },
  { feature: "Audit log retention", starter: "7 days", team: "90 days", enterprise: "7 years" },
  { feature: "Data residency (EU / US)", starter: false, team: true, enterprise: true },
  { feature: "99.99% uptime SLA", starter: false, team: false, enterprise: true },
];

// One cell per plan; React renders each with its CellValue helper.
const plans = ["starter", "team", "enterprise"] as const;

const diffOnly = ref(false);

const visible = computed(() =>
  diffOnly.value ? specs.filter((row) => !(row.starter === row.team && row.team === row.enterprise)) : specs,
);
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 66rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">Plan capabilities</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Comparison table</h1>
      </div>
      <label class="d-inline-flex align-items-center gap-2 small" style="cursor: pointer">
        <Switch v-model="diffOnly" />
        Show differences only
      </label>
    </header>

    <div class="border" style="border-radius: var(--radius)">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead style="min-width: 14rem">Specification</TableHead>
            <TableHead>Starter</TableHead>
            <TableHead>Team</TableHead>
            <TableHead>Enterprise</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="row in visible" :key="row.feature">
            <TableCell class="fw-medium">{{ row.feature }}</TableCell>
            <TableCell v-for="plan in plans" :key="plan">
              <Check v-if="row[plan] === true" :size="15" aria-label="Included" />
              <Minus v-else-if="row[plan] === false" :size="15" class="fg-3" aria-label="Not included" />
              <span v-else class="font-monospace small">{{ row[plan] }}</span>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  </main>
</template>
