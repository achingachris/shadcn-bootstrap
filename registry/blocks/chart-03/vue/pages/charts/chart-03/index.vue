<script setup lang="ts">
import { ArrowDownRight, ArrowUpRight } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const rows = [
  { name: "Acme Cloud", metric: "MRR", value: "$48.2k", change: 8.4, series: [32, 34, 33, 38, 40, 42, 48] },
  { name: "Northwind", metric: "MRR", value: "$31.0k", change: -2.1, series: [36, 35, 34, 33, 32, 31, 31] },
  { name: "Contoso", metric: "MRR", value: "$22.6k", change: 4.7, series: [18, 19, 19, 20, 21, 22, 23] },
  { name: "Fabrikam", metric: "MRR", value: "$17.4k", change: 1.2, series: [16, 16, 17, 16, 17, 17, 17] },
  { name: "Adventure Works", metric: "MRR", value: "$12.1k", change: -5.6, series: [15, 14, 14, 13, 13, 12, 12] },
  { name: "Tailspin", metric: "MRR", value: "$9.8k", change: 11.0, series: [6, 7, 7, 8, 8, 9, 10] },
];

function sparkPath(values: number[], width = 104, height = 28) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const step = width / (values.length - 1);
  const points = values.map((v, i) => {
    const x = i * step;
    const y = height - ((v - min) / span) * (height - 4) - 2;
    return [x, y] as const;
  });
  const line = points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const area = `${line} L${width} ${height} L0 ${height} Z`;
  return { line, area };
}

const trends = rows.map((row) => ({ ...row, ...sparkPath(row.series), down: row.change < 0 }));
</script>

<template>
  <section class="px-7 py-11">
    <Row>
      <Col :span="12" :lg="10" style="margin-inline: auto">
        <Card>
          <CardHeader>
            <CardTitle>Account trends</CardTitle>
            <CardDescription>Monthly recurring revenue with a 7-point sparkline</CardDescription>
          </CardHeader>
          <CardContent class="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Account</TableHead>
                  <TableHead class="text-end">MRR</TableHead>
                  <TableHead class="text-end">Change</TableHead>
                  <TableHead class="text-end">Trend</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow v-for="row in trends" :key="row.name">
                  <TableCell class="fw-medium">{{ row.name }}</TableCell>
                  <TableCell class="text-end font-monospace">{{ row.value }}</TableCell>
                  <TableCell class="text-end">
                    <Badge :variant="row.down ? 'destructive' : 'secondary'" class="gap-1">
                      <ArrowDownRight v-if="row.down" :size="12" aria-hidden="true" />
                      <ArrowUpRight v-else :size="12" aria-hidden="true" />
                      {{ Math.abs(row.change).toFixed(1) }}%
                    </Badge>
                  </TableCell>
                  <TableCell class="text-end">
                    <svg
                      :class="[$style.spark, { [$style.down]: row.down }]"
                      viewBox="0 0 104 28"
                      role="img"
                      :aria-label="`${row.name} trend, ${row.down ? 'down' : 'up'} ${Math.abs(row.change)} percent`"
                    >
                      <path :class="$style.fill" :d="row.area" />
                      <path :class="$style.line" :d="row.line" />
                    </svg>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </Col>
    </Row>
  </section>
</template>

<style module>
@layer custom {
  .spark {
    display: block;
    width: 6.5rem;
    height: 1.75rem;
  }

  .line {
    fill: none;
    stroke: var(--chart-1);
    stroke-width: 1.5;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .fill {
    fill: color-mix(in oklab, var(--chart-1) 18%, transparent);
    stroke: none;
  }

  .down .line {
    stroke: var(--chart-5);
  }

  .down .fill {
    fill: color-mix(in oklab, var(--chart-5) 18%, transparent);
  }
}
</style>
