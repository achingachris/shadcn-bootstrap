<script setup lang="ts">
import { ref } from "vue";
import { Copy } from "@lucide/vue";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const dnsRecords = [
  { type: "TXT", host: "_sb-verify", value: "sb-site-verify=9f2c1a88e0", purpose: "Domain verification" },
  { type: "CNAME", host: "app", value: "cname.northwind-edge.com", purpose: "Custom app hostname" },
  { type: "TXT", host: "@", value: "v=spf1 include:_spf.northwind.com ~all", purpose: "Email SPF" },
];

const domain = ref("northwind.com");
const status = ref<"pending" | "verified">("pending");
const copied = ref<string | null>(null);

function toggleStatus() {
  status.value = status.value === "verified" ? "pending" : "verified";
}

function copy(value: string) {
  void navigator.clipboard?.writeText(value);
  copied.value = value;
}
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 52rem">
    <header class="border-bottom pb-4">
      <p class="fg-3 small mb-1">Settings</p>
      <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Domains</h1>
      <p class="fg-3 mb-0">Add a custom domain and prove ownership with DNS records.</p>
    </header>

    <form class="d-flex flex-wrap align-items-end gap-3" @submit.prevent="status = 'pending'">
      <Field class="flex-grow-1" style="min-width: 16rem">
        <FieldLabel for="domain-name">Domain</FieldLabel>
        <Input id="domain-name" v-model="domain" class="font-monospace" required />
      </Field>
      <Button type="submit">Add domain</Button>
    </form>

    <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
      <div class="d-flex align-items-center gap-2">
        <span class="fw-medium font-monospace">{{ domain }}</span>
        <Badge :variant="status === 'verified' ? 'secondary' : 'outline'">
          {{ status === "verified" ? "Verified" : "Pending verification" }}
        </Badge>
      </div>
      <Button type="button" variant="outline" size="sm" @click="toggleStatus">
        {{ status === "verified" ? "Mark pending" : "Check DNS" }}
      </Button>
    </div>

    <Alert v-if="status === 'pending'">
      <AlertTitle>Add these DNS records</AlertTitle>
      <AlertDescription>
        Propagation can take up to 48 hours. Recheck once the TXT record is live.
      </AlertDescription>
    </Alert>
    <Alert v-else>
      <AlertTitle>Domain verified</AlertTitle>
      <AlertDescription>Members with @{{ domain }} emails can join without approval.</AlertDescription>
    </Alert>

    <div class="border" style="border-radius: var(--radius)">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Type</TableHead>
            <TableHead>Host</TableHead>
            <TableHead>Value</TableHead>
            <TableHead>Purpose</TableHead>
            <TableHead class="text-end">{{ " " }}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="record in dnsRecords" :key="`${record.type}-${record.host}`">
            <TableCell>
              <Badge variant="outline">{{ record.type }}</Badge>
            </TableCell>
            <TableCell class="font-monospace small">{{ record.host }}</TableCell>
            <TableCell class="font-monospace small" style="max-width: 14rem">
              <span class="text-truncate d-inline-block w-100" :title="record.value">{{ record.value }}</span>
            </TableCell>
            <TableCell class="small fg-3">{{ record.purpose }}</TableCell>
            <TableCell class="text-end">
              <Button
                type="button"
                size="sm"
                variant="ghost"
                :aria-label="`Copy ${record.type} value`"
                @click="copy(record.value)"
              >
                <Copy :size="14" aria-hidden="true" />
                {{ copied === record.value ? "Copied" : "Copy" }}
              </Button>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  </main>
</template>
