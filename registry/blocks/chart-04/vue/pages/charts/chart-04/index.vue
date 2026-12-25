<script setup lang="ts">
import { ref } from "vue";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Candle = { label: string; open: number; high: number; low: number; close: number; volume: number };

const intervals: Record<string, Candle[]> = {
  "1D": [
    { label: "09:30", open: 182, high: 188, low: 180, close: 186, volume: 42 },
    { label: "10:00", open: 186, high: 190, low: 184, close: 185, volume: 38 },
    { label: "10:30", open: 185, high: 187, low: 179, close: 181, volume: 51 },
    { label: "11:00", open: 181, high: 184, low: 178, close: 183, volume: 33 },
    { label: "11:30", open: 183, high: 189, low: 182, close: 188, volume: 47 },
    { label: "12:00", open: 188, high: 191, low: 186, close: 187, volume: 29 },
    { label: "12:30", open: 187, high: 192, low: 185, close: 191, volume: 44 },
    { label: "13:00", open: 191, high: 193, low: 188, close: 189, volume: 36 },
  ],
  "1W": [
    { label: "Mon", open: 176, high: 182, low: 174, close: 180, volume: 120 },
    { label: "Tue", open: 180, high: 186, low: 178, close: 184, volume: 140 },
    { label: "Wed", open: 184, high: 185, low: 176, close: 178, volume: 160 },
    { label: "Thu", open: 178, high: 188, low: 177, close: 186, volume: 150 },
    { label: "Fri", open: 186, high: 192, low: 184, close: 190, volume: 175 },
  ],
  "1M": [
    { label: "W1", open: 168, high: 175, low: 165, close: 172, volume: 420 },
    { label: "W2", open: 172, high: 180, low: 170, close: 178, volume: 480 },
    { label: "W3", open: 178, high: 182, low: 171, close: 174, volume: 390 },
    { label: "W4", open: 174, high: 190, low: 173, close: 188, volume: 510 },
  ],
};

// React's CandlePlot: each candle's wick and body, and its volume bar, as percentages of the plot.
function candlePlot(data: Candle[]) {
  const highs = data.map((d) => d.high);
  const lows = data.map((d) => d.low);
  const min = Math.min(...lows);
  const max = Math.max(...highs);
  const span = max - min || 1;
  const volMax = Math.max(...data.map((d) => d.volume));
  const y = (v: number) => ((v - min) / span) * 100;

  return data.map((c) => {
    const up = c.close >= c.open;
    const bodyTop = Math.max(c.open, c.close);
    const bodyBottom = Math.min(c.open, c.close);
    const bodyHeight = Math.max(y(bodyTop) - y(bodyBottom), 2);
    return {
      label: c.label,
      up,
      title: `${c.label}: O ${c.open} H ${c.high} L ${c.low} C ${c.close}`,
      wick: { bottom: `${y(c.low)}%`, height: `${y(c.high) - y(c.low)}%` },
      body: { position: "absolute" as const, bottom: `${y(bodyBottom)}%`, height: `${bodyHeight}%` },
      volume: { height: `${(c.volume / volMax) * 100}%` },
    };
  });
}

const plots = Object.entries(intervals).map(([key, candles]) => ({ key, candles: candlePlot(candles) }));

const tab = ref("1D");
</script>

<template>
  <section class="px-7 py-11">
    <Row>
      <Col :span="12" :lg="10" style="margin-inline: auto">
        <Card>
          <CardHeader>
            <CardTitle>ACME</CardTitle>
            <CardDescription>Last price 189.00 · volume under each candle</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs v-model="tab">
              <TabsList variant="line" class="mb-4" aria-label="Interval">
                <TabsTrigger value="1D">1D</TabsTrigger>
                <TabsTrigger value="1W">1W</TabsTrigger>
                <TabsTrigger value="1M">1M</TabsTrigger>
              </TabsList>
              <TabsContent v-for="plot in plots" :key="plot.key" :value="plot.key">
                <div :class="$style.plot">
                  <div :class="$style.candles" role="img" aria-label="Price candlesticks">
                    <div v-for="c in plot.candles" :key="c.label" :class="$style.candle" :title="c.title">
                      <span :class="$style.wick" :style="c.wick" />
                      <span :class="[$style.body, { [$style.down]: !c.up }]" :style="c.body" />
                    </div>
                  </div>
                  <div :class="$style.volume" aria-hidden="true">
                    <div v-for="c in plot.candles" :key="c.label" :class="$style.volBar" :style="c.volume" />
                  </div>
                  <div :class="$style.ticks">
                    <span v-for="c in plot.candles" :key="c.label">{{ c.label }}</span>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </Col>
    </Row>
  </section>
</template>

<style module>
@layer custom {
  .plot {
    display: grid;
    gap: 0.75rem;
  }

  .candles {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: 1fr;
    align-items: end;
    height: 14rem;
    gap: 0.35rem;
    padding-block: 0.25rem;
    border-block-end: 1px solid var(--border);
  }

  .candle {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-end;
    height: 100%;
    min-width: 0;
  }

  .wick {
    position: absolute;
    width: 1px;
    background: var(--foreground);
    opacity: 0.45;
  }

  .body {
    width: 70%;
    max-width: 1.25rem;
    border-radius: 0.125rem;
    background: var(--chart-1);
  }

  .body.down {
    background: var(--chart-5);
  }

  .volume {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: 1fr;
    align-items: end;
    height: 3.5rem;
    gap: 0.35rem;
  }

  .volBar {
    width: 70%;
    max-width: 1.25rem;
    margin-inline: auto;
    border-radius: 0.125rem 0.125rem 0 0;
    background: color-mix(in oklab, var(--chart-2) 55%, transparent);
  }

  .ticks {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: 1fr;
    gap: 0.35rem;
    font-size: 0.75rem;
    color: var(--bs-secondary-color, var(--muted-foreground));
    text-align: center;
  }
}
</style>
