<script setup lang="ts">
import { ref } from "vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const eventOptions = [
  { id: "member.invited", label: "member.invited" },
  { id: "member.removed", label: "member.removed" },
  { id: "invoice.paid", label: "invoice.paid" },
  { id: "invoice.failed", label: "invoice.failed" },
  { id: "flag.updated", label: "flag.updated" },
];

const deliveries = [
  { id: "d1", event: "invoice.paid", status: 200, time: "Mar 18, 14:02", latency: "182 ms" },
  { id: "d2", event: "member.invited", status: 200, time: "Mar 18, 11:40", latency: "96 ms" },
  { id: "d3", event: "flag.updated", status: 500, time: "Mar 17, 22:11", latency: "2.1 s" },
  { id: "d4", event: "invoice.failed", status: 200, time: "Mar 17, 09:04", latency: "140 ms" },
];

const url = ref("https://hooks.northwind.com/sb");
const selected = ref<string[]>(["member.invited", "invoice.paid", "invoice.failed"]);
const saved = ref(false);

function setUrl(value: string | number | undefined) {
  url.value = String(value ?? "");
  saved.value = false;
}

function toggleEvent(id: string, next: boolean | undefined) {
  selected.value = next ? [...selected.value, id] : selected.value.filter((item) => item !== id);
  saved.value = false;
}
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 48rem">
    <header class="border-bottom pb-4">
      <p class="fg-3 small mb-1">Settings</p>
      <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Webhooks</h1>
      <p class="fg-3 mb-0">Endpoint URL, subscribed events, and recent delivery attempts.</p>
    </header>

    <section class="d-flex flex-column gap-4">
      <Field>
        <FieldLabel for="hook-url">Endpoint URL</FieldLabel>
        <Input id="hook-url" type="url" :model-value="url" class="font-monospace" @update:model-value="setUrl" />
      </Field>

      <div>
        <p class="fw-medium small mb-3">Events</p>
        <ul class="list-unstyled mb-0 d-flex flex-column gap-2">
          <li v-for="event in eventOptions" :key="event.id" class="d-flex align-items-center gap-3">
            <Checkbox
              :id="`evt-${event.id}`"
              :model-value="selected.includes(event.id)"
              @update:model-value="(checked) => toggleEvent(event.id, checked)"
            />
            <label :for="`evt-${event.id}`" class="font-monospace small mb-0">{{ event.label }}</label>
          </li>
        </ul>
      </div>

      <div class="d-flex align-items-center gap-3">
        <Button type="button" @click="saved = true">Save endpoint</Button>
        <Button type="button" variant="outline">Send test event</Button>
        <span v-if="saved" role="status" class="fg-3 small">Endpoint saved.</span>
      </div>
    </section>

    <section class="d-flex flex-column gap-3">
      <h2 class="h4 mb-0">Delivery log</h2>
      <div class="border" style="border-radius: var(--radius)">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Event</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Time</TableHead>
              <TableHead class="text-end">Latency</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow v-for="row in deliveries" :key="row.id">
              <TableCell class="font-monospace small">{{ row.event }}</TableCell>
              <TableCell>
                <Badge :variant="row.status >= 400 ? 'destructive' : 'outline'">{{ row.status }}</Badge>
              </TableCell>
              <TableCell class="small fg-3">{{ row.time }}</TableCell>
              <TableCell class="text-end small font-monospace">{{ row.latency }}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </section>
  </main>
</template>
