<script setup lang="ts">
import { computed, ref } from "vue";
import { ArrowDown, ArrowUp, Download } from "@lucide/vue";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type Range = "7d" | "30d" | "90d";

const datasets: Record<
  Range,
  {
    kpis: [string, string, string, boolean][];
    bars: [string, number, number][];
    channels: [string, string, string, string][];
  }
> = {
  "7d": {
    kpis: [
      ["Sessions", "48,910", "+9.4%", true],
      ["Signups", "1,842", "+14.1%", true],
      ["Conversion", "3.77%", "+0.4 pts", true],
      ["Avg. latency", "142 ms", "-6.2%", true],
    ],
    bars: [
      ["Mon", 58, 28],
      ["Tue", 74, 38],
      ["Wed", 82, 46],
      ["Thu", 69, 35],
      ["Fri", 91, 52],
      ["Sat", 49, 24],
      ["Sun", 63, 31],
    ],
    channels: [
      ["Organic search", "22,410", "4.2%", "+11%"],
      ["Direct", "13,805", "3.9%", "+6%"],
      ["Product docs", "7,920", "5.1%", "+18%"],
      ["Referrals", "4,775", "2.4%", "-2%"],
    ],
  },
  "30d": {
    kpis: [
      ["Sessions", "194,200", "+12.8%", true],
      ["Signups", "7,410", "+16.3%", true],
      ["Conversion", "3.82%", "+0.5 pts", true],
      ["Avg. latency", "149 ms", "+3.1%", false],
    ],
    bars: [
      ["W1", 62, 34],
      ["W2", 78, 41],
      ["W3", 86, 48],
      ["W4", 94, 56],
    ],
    channels: [
      ["Organic search", "88,120", "4.3%", "+15%"],
      ["Direct", "54,310", "3.8%", "+8%"],
      ["Product docs", "31,940", "5.4%", "+22%"],
      ["Referrals", "19,830", "2.3%", "-4%"],
    ],
  },
  "90d": {
    kpis: [
      ["Sessions", "562,840", "+24.1%", true],
      ["Signups", "21,190", "+28.7%", true],
      ["Conversion", "3.76%", "+0.7 pts", true],
      ["Avg. latency", "156 ms", "-11.4%", true],
    ],
    bars: [
      ["Mar", 66, 36],
      ["Apr", 81, 45],
      ["May", 96, 58],
    ],
    channels: [
      ["Organic search", "261,400", "4.1%", "+26%"],
      ["Direct", "158,920", "3.7%", "+19%"],
      ["Product docs", "91,300", "5.2%", "+31%"],
      ["Referrals", "51,220", "2.5%", "+4%"],
    ],
  },
};

const ranges: Range[] = ["7d", "30d", "90d"];
const range = ref<Range>("7d");
const data = computed(() => datasets[range.value]);

const bar = (height: number, color: string) => ({
  width: "42%",
  maxWidth: "1.5rem",
  height: `${height}%`,
  background: color,
  borderRadius: "3px 3px 0 0",
});
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-6" style="max-width: 74rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3 border-bottom pb-4">
      <div>
        <p class="fg-3 small mb-1">Analytics</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Acquisition overview</h1>
      </div>
      <div class="d-flex flex-wrap align-items-center gap-2">
        <div class="d-inline-flex border p-1 gap-1" style="border-radius: var(--radius)" role="group" aria-label="Date range">
          <Button
            v-for="key in ranges"
            :key="key"
            type="button"
            size="sm"
            :variant="range === key ? 'default' : 'ghost'"
            @click="range = key"
          >
            {{ key }}
          </Button>
        </div>
        <Button type="button" variant="outline" size="sm">
          <Download :size="14" aria-hidden="true" />
          Export CSV
        </Button>
      </div>
    </header>

    <Row class="g-0 border-bottom">
      <Col v-for="[label, value, delta, positive] in data.kpis" :key="label" :span="6" :lg="3" class="pb-4 pe-4">
        <span class="fg-3 small d-block mb-1">{{ label }}</span>
        <strong class="h2 d-block mb-1" style="letter-spacing: -0.04em; font-variant-numeric: tabular-nums">
          {{ value }}
        </strong>
        <span class="small d-inline-flex align-items-center gap-1 fg-3">
          <ArrowUp v-if="positive" :size="13" aria-hidden="true" />
          <ArrowDown v-else :size="13" aria-hidden="true" />
          {{ delta }} vs prior {{ range }}
        </span>
      </Col>
    </Row>

    <Row class="g-5">
      <Col :lg="7">
        <section class="border p-4 h-100 d-flex flex-column justify-content-between gap-4" style="border-radius: var(--radius)">
          <div class="d-flex flex-wrap align-items-center justify-content-between gap-2">
            <div>
              <h2 class="h6 mb-1">Sessions vs signups</h2>
              <p class="fg-3 small mb-0">Normalized share across the selected window.</p>
            </div>
            <div class="d-flex align-items-center gap-3 small fg-3">
              <span class="d-inline-flex align-items-center gap-1">
                <span style="width: 10px; height: 10px; border-radius: 2px; background: var(--chart-1); display: inline-block" />
                Sessions
              </span>
              <span class="d-inline-flex align-items-center gap-1">
                <span style="width: 10px; height: 10px; border-radius: 2px; background: var(--chart-2); display: inline-block" />
                Signups
              </span>
            </div>
          </div>

          <div
            class="d-flex align-items-end gap-3"
            style="height: 13rem"
            role="img"
            :aria-label="`Bar chart for ${range} sessions and signups`"
          >
            <div
              v-for="[label, sessions, signups] in data.bars"
              :key="label"
              class="flex-fill d-flex flex-column align-items-center gap-2 h-100 justify-content-end"
            >
              <div class="d-flex align-items-end gap-1 w-100 justify-content-center" style="height: 11rem">
                <span :style="bar(sessions, 'var(--chart-1)')" />
                <span :style="bar(signups, 'var(--chart-2)')" />
              </div>
              <span class="fg-3 small font-monospace">{{ label }}</span>
            </div>
          </div>
        </section>
      </Col>

      <Col :lg="5">
        <section class="border p-4 h-100" style="border-radius: var(--radius)">
          <div class="d-flex align-items-center justify-content-between mb-3">
            <h2 class="h6 mb-0">Top channels</h2>
            <Badge variant="outline">{{ range }}</Badge>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Channel</TableHead>
                <TableHead class="text-end">Sessions</TableHead>
                <TableHead class="text-end">Conv.</TableHead>
                <TableHead class="text-end">Delta</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow v-for="[channel, sessions, conv, delta] in data.channels" :key="channel">
                <TableCell class="fw-medium">{{ channel }}</TableCell>
                <TableCell class="text-end font-monospace">{{ sessions }}</TableCell>
                <TableCell class="text-end font-monospace">{{ conv }}</TableCell>
                <TableCell class="text-end font-monospace fg-3">{{ delta }}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </section>
      </Col>
    </Row>
  </main>
</template>
