<script setup lang="ts">
import { TrendingDown, TrendingUp } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
</script>

<template>
  <div :class="['px-5 lg:px-7', $style.cards]">
    <Card :class="$style.card">
      <CardHeader>
        <CardDescription>Total Revenue</CardDescription>
        <CardTitle :class="$style.value">$1,250.00</CardTitle>
        <CardAction>
          <Badge variant="outline">
            <TrendingUp />
            +12.5%
          </Badge>
        </CardAction>
      </CardHeader>
      <CardFooter class="flex-column align-items-start gap-2 fs-sm">
        <div class="d-flex gap-3 fw-medium">
          Trending up this month <TrendingUp :size="16" />
        </div>
        <div class="fg-3">Visitors for the last 6 months</div>
      </CardFooter>
    </Card>
    <Card :class="$style.card">
      <CardHeader>
        <CardDescription>New Customers</CardDescription>
        <CardTitle :class="$style.value">1,234</CardTitle>
        <CardAction>
          <Badge variant="outline">
            <TrendingDown />
            -20%
          </Badge>
        </CardAction>
      </CardHeader>
      <CardFooter class="flex-column align-items-start gap-2 fs-sm">
        <div class="d-flex gap-3 fw-medium">
          Down 20% this period <TrendingDown :size="16" />
        </div>
        <div class="fg-3">Acquisition needs attention</div>
      </CardFooter>
    </Card>
    <Card :class="$style.card">
      <CardHeader>
        <CardDescription>Active Accounts</CardDescription>
        <CardTitle :class="$style.value">45,678</CardTitle>
        <CardAction>
          <Badge variant="outline">
            <TrendingUp />
            +12.5%
          </Badge>
        </CardAction>
      </CardHeader>
      <CardFooter class="flex-column align-items-start gap-2 fs-sm">
        <div class="d-flex gap-3 fw-medium">
          Strong user retention <TrendingUp :size="16" />
        </div>
        <div class="fg-3">Engagement exceed targets</div>
      </CardFooter>
    </Card>
    <Card :class="$style.card">
      <CardHeader>
        <CardDescription>Growth Rate</CardDescription>
        <CardTitle :class="$style.value">4.5%</CardTitle>
        <CardAction>
          <Badge variant="outline">
            <TrendingUp />
            +4.5%
          </Badge>
        </CardAction>
      </CardHeader>
      <CardFooter class="flex-column align-items-start gap-2 fs-sm">
        <div class="d-flex gap-3 fw-medium">
          Steady performance increase <TrendingUp :size="16" />
        </div>
        <div class="fg-3">Meets growth projections</div>
      </CardFooter>
    </Card>
  </div>
</template>

<style module>
/* shadcn's @xl/main:grid-cols-2 @5xl/main:grid-cols-4, the cards' primary tint, and the value's
   @[250px]/card:text-3xl: container queries, which Bootstrap has no utilities for. */
@layer custom {
  .cards {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 1rem;

    @container main (width >= 36rem) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @container main (width >= 64rem) {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }

  .cards > .card {
    container-type: inline-size;
    background-image: linear-gradient(to top, light-dark(color-mix(in oklab, var(--primary) 5%, var(--card)), var(--card)), var(--card));
    box-shadow: var(--bs-box-shadow-xs);
  }

  .value {
    font-size: 1.5rem;
    font-weight: 600;
    line-height: 2rem;
    font-variant-numeric: tabular-nums;

    @container (width >= 250px) {
      font-size: 1.875rem;
      line-height: 2.25rem;
    }
  }
}
</style>
