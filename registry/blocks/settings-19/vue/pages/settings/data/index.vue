<script setup lang="ts">
import { ref } from "vue";
import { Download, Upload } from "@lucide/vue";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Field, FieldLabel } from "@/components/ui/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const exportSets = [
  { id: "members", label: "Members", rows: "14 rows" },
  { id: "invoices", label: "Invoices", rows: "48 rows" },
  { id: "audit", label: "Audit log", rows: "1,204 rows" },
];

const csvColumns = ["Email Address", "Full Name", "Team Role", "Joined At"];
const targets = [
  { id: "skip", label: "Skip column" },
  { id: "email", label: "Email" },
  { id: "name", label: "Display name" },
  { id: "role", label: "Role" },
  { id: "joined", label: "Joined date" },
];

const defaultMap: Record<string, string> = {
  "Email Address": "email",
  "Full Name": "name",
  "Team Role": "role",
  "Joined At": "joined",
};

const exporting = ref<string | null>(null);
const mapping = ref<Record<string, string>>({ ...defaultMap });
const imported = ref(false);

function setMapping(column: string, value: string | undefined) {
  if (value !== undefined) mapping.value = { ...mapping.value, [column]: value };
}
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 52rem">
    <header class="border-bottom pb-4">
      <p class="fg-3 small mb-1">Settings</p>
      <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Data export and import</h1>
      <p class="fg-3 mb-0">Download CSV exports or map columns from an uploaded file.</p>
    </header>

    <section class="d-flex flex-column gap-3">
      <h2 class="h4 mb-0">Export</h2>
      <Row class="g-3">
        <Col v-for="set in exportSets" :key="set.id" :span="12" :md="4">
          <article class="border p-4 h-100 d-flex flex-column gap-3" style="border-radius: var(--radius)">
            <div>
              <p class="fw-medium mb-1">{{ set.label }}</p>
              <p class="fg-3 small mb-0">{{ set.rows }}</p>
            </div>
            <Button type="button" size="sm" variant="outline" class="align-self-start" @click="exporting = set.label">
              <Download :size="14" aria-hidden="true" />
              Download CSV
            </Button>
          </article>
        </Col>
      </Row>
      <Alert v-if="exporting">
        <AlertTitle>Export ready</AlertTitle>
        <AlertDescription>{{ exporting }} CSV is ready in your downloads folder.</AlertDescription>
      </Alert>
    </section>

    <section class="d-flex flex-column gap-3">
      <div class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <h2 class="h4 mb-1">Import members</h2>
          <p class="fg-3 small mb-0">Map each CSV column to a workspace field.</p>
        </div>
        <div class="d-flex align-items-center gap-2">
          <Badge variant="outline">members-import.csv</Badge>
          <Button type="button" size="sm" variant="outline">
            <Upload :size="14" aria-hidden="true" />
            Choose file
          </Button>
        </div>
      </div>

      <div class="border" style="border-radius: var(--radius)">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>CSV column</TableHead>
              <TableHead>Maps to</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow v-for="column in csvColumns" :key="column">
              <TableCell class="font-monospace small">{{ column }}</TableCell>
              <TableCell>
                <Field>
                  <FieldLabel :id="`map-${column}`" class="visually-hidden">Map {{ column }}</FieldLabel>
                  <Select :model-value="mapping[column]" @update:model-value="setMapping(column, $event)">
                    <SelectTrigger :aria-labelledby="`map-${column}`" data-bs-strategy="fixed">
                      <SelectValue placeholder="Choose field" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem v-for="target in targets" :key="target.id" :value="target.id">
                        {{ target.label }}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>

      <div class="d-flex align-items-center gap-3">
        <Button type="button" @click="imported = true">Run import</Button>
        <span v-if="imported" role="status" class="fg-3 small">12 rows queued for import.</span>
      </div>
    </section>
  </main>
</template>
