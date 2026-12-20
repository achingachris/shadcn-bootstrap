<script setup lang="ts">
import { ref, type Ref } from "vue";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const requests = [
  { id: "1", type: "Access", requester: "priya@northwind.com", submitted: "Mar 12, 2026", status: "In progress" },
  { id: "2", type: "Deletion", requester: "guest@agency.co", submitted: "Mar 4, 2026", status: "Completed" },
  { id: "3", type: "Export", requester: "noah@northwind.com", submitted: "Feb 21, 2026", status: "Completed" },
];

const analytics = ref(true);
const productEmail = ref(false);
const shareUsage = ref(true);
const requested = ref(false);

// Each row holds its own ref, as React passes each row its state and setter.
const consents: { id: string; label: string; note: string; checked: Ref<boolean> }[] = [
  {
    id: "analytics",
    label: "Product analytics",
    note: "Collect anonymous usage events to improve the product.",
    checked: analytics,
  },
  {
    id: "email",
    label: "Product update emails",
    note: "Occasional notes about new features. Not billing or security mail.",
    checked: productEmail,
  },
  {
    id: "share",
    label: "Share usage with partners",
    note: "Allow aggregated metrics with contracted analytics vendors.",
    checked: shareUsage,
  },
];
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 48rem">
    <header class="border-bottom pb-4">
      <p class="fg-3 small mb-1">Settings</p>
      <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Privacy and consent</h1>
      <p class="fg-3 mb-0">Consent toggles and subject access requests for this workspace.</p>
    </header>

    <section class="d-flex flex-column">
      <div
        v-for="(item, index) in consents"
        :key="item.id"
        :class="['d-flex align-items-center justify-content-between gap-3 py-4', { 'border-top': index > 0 }]"
      >
        <div>
          <p :id="`${item.id}-label`" class="fw-medium mb-1">{{ item.label }}</p>
          <p class="fg-3 small mb-0">{{ item.note }}</p>
        </div>
        <Switch
          :model-value="item.checked.value"
          :aria-labelledby="`${item.id}-label`"
          @update:model-value="item.checked.value = !!$event"
        />
      </div>
    </section>

    <section class="d-flex flex-column gap-3">
      <div class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <h2 class="h4 mb-1">Data requests</h2>
          <p class="fg-3 small mb-0">Access, export, and deletion requests from members.</p>
        </div>
        <Button type="button" variant="outline" size="sm" @click="requested = true">Request my data</Button>
      </div>
      <p v-if="requested" role="status" class="fg-3 small mb-0">
        Access request submitted. Expect a reply within 30 days.
      </p>
      <div class="border" style="border-radius: var(--radius)">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Type</TableHead>
              <TableHead>Requester</TableHead>
              <TableHead>Submitted</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow v-for="row in requests" :key="row.id">
              <TableCell class="small fw-medium">{{ row.type }}</TableCell>
              <TableCell class="small">{{ row.requester }}</TableCell>
              <TableCell class="small fg-3">{{ row.submitted }}</TableCell>
              <TableCell>
                <Badge :variant="row.status === 'Completed' ? 'outline' : 'secondary'">{{ row.status }}</Badge>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </section>
  </main>
</template>
