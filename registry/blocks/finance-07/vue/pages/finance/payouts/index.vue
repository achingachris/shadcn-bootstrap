<script setup lang="ts">
import { computed, ref } from "vue";
import { CalendarClock, Wallet } from "@lucide/vue";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const history = [
  { id: "po-19", date: "Mar 1", amount: 1840.5, status: "Paid" },
  { id: "po-18", date: "Feb 1", amount: 1620.0, status: "Paid" },
  { id: "po-17", date: "Jan 1", amount: 2104.25, status: "Paid" },
  { id: "po-16", date: "Dec 1", amount: 980.0, status: "Failed" },
];

const auto = ref(true);
const cadence = ref("monthly");

const nextRun = computed(() =>
  auto.value
    ? cadence.value === "daily"
      ? "Tomorrow 06:00"
      : cadence.value === "weekly"
        ? "Mon, Mar 10"
        : "Tue, Apr 1"
    : "Paused",
);

const currency = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "USD" });
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 56rem">
    <header>
      <p class="fg-3 small mb-1">Seller</p>
      <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Payouts</h1>
    </header>

    <Row :gutter="4">
      <Col :span="12" :md="5">
        <Card class="h-100">
          <CardHeader>
            <CardTitle class="d-flex align-items-center gap-2">
              <Wallet :size="16" aria-hidden="true" />
              Available
            </CardTitle>
            <CardDescription>Ready to send to Harbor Bank ···4412</CardDescription>
          </CardHeader>
          <CardContent class="d-flex flex-column gap-3">
            <p class="mb-0 fw-semibold" style="font-size: 2rem; letter-spacing: -0.04em; font-variant-numeric: tabular-nums">
              $2,480.00
            </p>
            <Button type="button">Pay out now</Button>
            <p class="fg-3 small mb-0">Instant payouts take about one business day.</p>
          </CardContent>
        </Card>
      </Col>
      <Col :span="12" :md="7">
        <Card class="h-100">
          <CardHeader>
            <CardTitle class="d-flex align-items-center gap-2">
              <CalendarClock :size="16" aria-hidden="true" />
              Schedule
            </CardTitle>
            <CardDescription>Automatic transfers keep your balance low.</CardDescription>
          </CardHeader>
          <CardContent class="d-flex flex-column gap-4">
            <div class="d-flex align-items-center justify-content-between gap-3">
              <div>
                <Label for="auto-payout" class="mb-0 fw-medium">Automatic payouts</Label>
                <p class="fg-3 small mb-0">Send on a fixed cadence</p>
              </div>
              <Switch id="auto-payout" v-model="auto" />
            </div>
            <div>
              <Label for="payout-cadence" class="mb-2">Cadence</Label>
              <NativeSelect id="payout-cadence" v-model="cadence" :disabled="!auto">
                <NativeSelectOption value="daily">Daily</NativeSelectOption>
                <NativeSelectOption value="weekly">Weekly</NativeSelectOption>
                <NativeSelectOption value="monthly">Monthly on the 1st</NativeSelectOption>
              </NativeSelect>
            </div>
            <p class="fg-3 small mb-0">Next run: {{ nextRun }}</p>
          </CardContent>
        </Card>
      </Col>
    </Row>

    <section aria-labelledby="payout-history">
      <h2 id="payout-history" class="h5 mb-3">History</h2>
      <div class="border rounded-3 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Reference</TableHead>
              <TableHead>Status</TableHead>
              <TableHead class="text-end">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow v-for="row in history" :key="row.id">
              <TableCell>{{ row.date }}</TableCell>
              <TableCell class="font-monospace small">{{ row.id }}</TableCell>
              <TableCell>
                <Badge :variant="row.status === 'Failed' ? 'destructive' : 'outline'">{{ row.status }}</Badge>
              </TableCell>
              <TableCell class="text-end" style="font-variant-numeric: tabular-nums">{{ currency(row.amount) }}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </section>
  </main>
</template>
