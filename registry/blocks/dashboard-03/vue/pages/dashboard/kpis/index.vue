<script setup lang="ts">
import { TrendingDown, TrendingUp } from "@lucide/vue";
import { Badge } from "@/components/ui/badge";
import { Col, Row } from "@/components/ui/grid";
import { Progress } from "@/components/ui/progress";
</script>

<template>
  <main class="p-4 md:p-7 mx-auto" style="max-width: 74rem">
    <header class="mb-5">
      <p class="fg-3 small mb-1">Key metrics</p>
      <h1 class="h2 mb-0" style="letter-spacing: -0.04em">KPI and stat cards</h1>
    </header>

    <Row class="g-4">
      <Col :sm="6" :lg="3">
        <article class="border p-4 h-100 d-flex flex-column justify-content-between gap-3" style="border-radius: var(--radius)">
          <div class="d-flex align-items-center justify-content-between">
            <span class="fg-3 small">Monthly recurring revenue</span>
            <Badge variant="outline">
              <TrendingUp :size="12" aria-hidden="true" />
              +14.2%
            </Badge>
          </div>
          <div>
            <p class="h2 mb-1" style="letter-spacing: -0.04em; font-variant-numeric: tabular-nums">$128,400</p>
            <span class="fg-3 small">+$15,960 vs April</span>
          </div>
        </article>
      </Col>

      <Col :sm="6" :lg="3">
        <article class="border p-4 h-100 d-flex flex-column justify-content-between gap-3" style="border-radius: var(--radius)">
          <div class="d-flex align-items-center justify-content-between">
            <span class="fg-3 small">Weekly active teams</span>
            <span class="fg-3 small font-monospace">+8.4%</span>
          </div>
          <div class="d-flex align-items-end justify-content-between gap-3">
            <p class="h2 mb-0" style="letter-spacing: -0.04em; font-variant-numeric: tabular-nums">2,418</p>
            <svg width="88" height="32" viewBox="0 0 88 32" role="img" aria-label="Upward 8-week trend">
              <polyline
                fill="none"
                stroke="var(--chart-1)"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                points="2,26 14,22 26,24 38,16 50,18 62,10 74,12 86,4"
              />
            </svg>
          </div>
        </article>
      </Col>

      <Col :sm="6" :lg="3">
        <article class="border p-4 h-100 d-flex flex-column justify-content-between gap-3" style="border-radius: var(--radius)">
          <div class="d-flex align-items-center justify-content-between">
            <span class="fg-3 small">Q2 pipeline goal</span>
            <span class="small fw-medium font-monospace">78%</span>
          </div>
          <div class="d-flex flex-column gap-2">
            <p class="h2 mb-0" style="letter-spacing: -0.04em; font-variant-numeric: tabular-nums">$390k</p>
            <Progress :value="78" aria-label="Q2 pipeline progress" />
            <span class="fg-3 small">$110k remaining to $500k target</span>
          </div>
        </article>
      </Col>

      <Col :sm="6" :lg="3">
        <article
          class="p-4 h-100 d-flex flex-column justify-content-between gap-3"
          style="background: var(--foreground); color: var(--background); border-radius: var(--radius)"
        >
          <div class="d-flex align-items-center justify-content-between">
            <span class="small" style="opacity: 0.72">Net revenue retention</span>
            <span class="small d-inline-flex align-items-center gap-1" style="opacity: 0.85">
              <TrendingDown :size="13" aria-hidden="true" />
              -0.4 pts
            </span>
          </div>
          <div>
            <p class="h2 mb-1" style="color: inherit; letter-spacing: -0.04em; font-variant-numeric: tabular-nums">118.6%</p>
            <span class="small" style="opacity: 0.72">Target threshold: 115.0%</span>
          </div>
        </article>
      </Col>
    </Row>
  </main>
</template>
