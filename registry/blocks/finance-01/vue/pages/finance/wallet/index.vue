<script setup lang="ts">
import { ArrowDownLeft, ArrowUpRight, Building2, CreditCard, Plus, Wallet } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";
import { Separator } from "@/components/ui/separator";

const accounts = [
  { id: "chk", name: "Checking", bank: "Harbor Bank", balance: 4280.12, last4: "4412" },
  { id: "sav", name: "Savings", bank: "Harbor Bank", balance: 12640.0, last4: "1188" },
  { id: "card", name: "Visa Business", bank: "Acme Card", balance: -320.4, last4: "9021" },
];

const actions = [
  { label: "Send", icon: ArrowUpRight },
  { label: "Request", icon: ArrowDownLeft },
  { label: "Top up", icon: Plus },
  { label: "Cards", icon: CreditCard },
];

const total = accounts.reduce((sum, a) => sum + a.balance, 0);

const usd = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "USD" });

const actionStyle = {
  "--bs-btn-color": "var(--background)",
  "--bs-btn-bg": "transparent",
  "--bs-btn-border-color": "color-mix(in oklch, var(--background) 35%, transparent)",
  "--bs-btn-hover-color": "var(--foreground)",
  "--bs-btn-hover-bg": "var(--background)",
  "--bs-btn-hover-border-color": "var(--background)",
};
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 42rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">Wallet</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Balance</h1>
      </div>
      <Badge variant="outline">USD</Badge>
    </header>

    <section
      class="p-6 md:p-7 d-flex flex-column gap-4 rounded-3"
      style="background: var(--foreground); color: var(--background)"
      aria-labelledby="wallet-total"
    >
      <div class="d-flex align-items-center gap-2" style="opacity: 0.78">
        <Wallet :size="16" aria-hidden="true" />
        <span class="small">Available across accounts</span>
      </div>
      <p
        id="wallet-total"
        class="mb-0 fw-semibold"
        style="
          color: inherit;
          font-size: clamp(2.25rem, 6vw, 3rem);
          letter-spacing: -0.05em;
          font-variant-numeric: tabular-nums;
          line-height: 1;
        "
      >
        {{ usd(total) }}
      </p>
      <div class="d-grid grid-cols-2 md:grid-cols-4 gap-2 pt-1">
        <Button
          v-for="action in actions"
          :key="action.label"
          type="button"
          variant="outline"
          class="w-100 justify-content-center"
          :style="actionStyle"
        >
          <component :is="action.icon" :size="15" aria-hidden="true" />
          {{ action.label }}
        </Button>
      </div>
    </section>

    <section aria-labelledby="accounts-heading">
      <div class="d-flex align-items-center justify-content-between gap-3 mb-3">
        <h2 id="accounts-heading" class="h5 mb-0">Accounts</h2>
        <Button type="button" variant="ghost" size="sm">
          <Plus :size="14" aria-hidden="true" />
          Link
        </Button>
      </div>
      <Row :gutter="3">
        <Col v-for="account in accounts" :key="account.id" :span="12">
          <Card size="sm">
            <CardHeader>
              <CardTitle class="d-flex align-items-center gap-2">
                <Building2 :size="15" aria-hidden="true" />
                {{ account.name }}
              </CardTitle>
              <CardDescription>{{ account.bank }} ···{{ account.last4 }}</CardDescription>
            </CardHeader>
            <CardContent>
              <p
                :class="['mb-0 fw-semibold', { 'fg-danger': account.balance < 0 }]"
                style="font-variant-numeric: tabular-nums; letter-spacing: -0.02em"
              >
                {{ usd(account.balance) }}
              </p>
            </CardContent>
          </Card>
        </Col>
      </Row>
      <Separator class="my-4" />
      <p class="fg-3 small mb-0">Balances refresh every few minutes. Card balances may include pending charges.</p>
    </section>
  </main>
</template>
