<script setup lang="ts">
import { computed, ref } from "vue";
import { ArrowDownLeft, ArrowUpRight, Search } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Chip } from "@/components/ui/chip";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";

type TxType = "all" | "in" | "out";

interface Tx {
  id: string;
  day: string;
  title: string;
  meta: string;
  amount: number;
  type: "in" | "out";
}

const transactions: Tx[] = [
  { id: "1", day: "Today", title: "Harbor Coffee", meta: "Card ···9021", amount: -6.4, type: "out" },
  { id: "2", day: "Today", title: "Payroll", meta: "Direct deposit", amount: 2480, type: "in" },
  { id: "3", day: "Yesterday", title: "Acme Cloud", meta: "Subscription", amount: -49, type: "out" },
  { id: "4", day: "Yesterday", title: "Refund · Northwind", meta: "Transfer", amount: 120, type: "in" },
  { id: "5", day: "Mon, Mar 3", title: "City Transit", meta: "Wallet", amount: -2.75, type: "out" },
  { id: "6", day: "Mon, Mar 3", title: "Ada Okonkwo", meta: "P2P send", amount: -85, type: "out" },
  { id: "7", day: "Sun, Mar 2", title: "Interest", meta: "Savings", amount: 4.12, type: "in" },
];

const filters: { id: TxType; label: string }[] = [
  { id: "all", label: "All" },
  { id: "in", label: "Money in" },
  { id: "out", label: "Money out" },
];

const filter = ref<TxType>("all");
const query = ref("");

const grouped = computed(() => {
  const q = query.value.trim().toLowerCase();
  const list = transactions.filter(
    (tx) =>
      (filter.value === "all" || tx.type === filter.value) &&
      (!q || tx.title.toLowerCase().includes(q) || tx.meta.toLowerCase().includes(q)),
  );
  const days: { day: string; items: Tx[] }[] = [];
  for (const tx of list) {
    const last = days[days.length - 1];
    if (last?.day === tx.day) last.items.push(tx);
    else days.push({ day: tx.day, items: [tx] });
  }
  return days;
});

const usd = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "USD" });

// Rows are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 36rem">
    <header>
      <p class="fg-3 small mb-1">Activity</p>
      <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Transactions</h1>
    </header>

    <InputGroup>
      <InputGroupAddon>
        <Search :size="15" aria-hidden="true" />
      </InputGroupAddon>
      <Input
        id="tx-search"
        v-model="query"
        type="search"
        placeholder="Search merchants or notes"
        aria-label="Search transactions"
      />
    </InputGroup>

    <div class="d-flex flex-wrap gap-2" role="group" aria-label="Transaction filters">
      <Chip
        v-for="f in filters"
        :key="f.id"
        variant="outline"
        :pressed="filter === f.id"
        @update:pressed="filter = f.id"
      >
        {{ f.label }}
      </Chip>
    </div>

    <div v-if="grouped.length === 0" class="border-top pt-5">
      <h2 class="h5 mb-2">No matches</h2>
      <p class="fg-3 mb-0">Try another filter or clear the search.</p>
    </div>
    <div v-else class="d-flex flex-column gap-5">
      <section v-for="group in grouped" :key="group.day" :aria-labelledby="`day-${group.day}`">
        <h2 :id="`day-${group.day}`" class="h6 fg-3 mb-2 text-uppercase" style="letter-spacing: 0.06em">
          {{ group.day }}
        </h2>
        <ul class="list-unstyled mb-0">
          <li v-for="tx in group.items" :key="tx.id" class="border-top">
            <a href="#" class="py-3 d-flex align-items-center gap-3 text-decoration-none fg-body">
              <span
                class="d-inline-flex align-items-center justify-content-center rounded-3 flex-shrink-0"
                style="width: 2.25rem; height: 2.25rem; background: color-mix(in oklch, var(--foreground) 6%, transparent)"
                aria-hidden="true"
              >
                <component :is="tx.type === 'in' ? ArrowDownLeft : ArrowUpRight" :size="15" />
              </span>
              <span class="flex-grow-1 min-w-0">
                <span class="fw-medium d-block text-truncate">{{ tx.title }}</span>
                <span class="fg-3 small">{{ tx.meta }}</span>
              </span>
              <span
                :class="['fw-semibold flex-shrink-0', { 'fg-success': tx.amount > 0 }]"
                style="font-variant-numeric: tabular-nums"
              >
                {{ tx.amount > 0 ? "+" : "" }}{{ usd(tx.amount) }}
              </span>
            </a>
          </li>
        </ul>
      </section>
    </div>

    <div class="d-flex justify-content-center">
      <Badge variant="outline">Showing last 7 days</Badge>
    </div>
  </main>
</template>
