<script setup lang="ts">
import { computed, ref } from "vue";
import { Plus } from "@lucide/vue";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

type Category = "Travel" | "Software" | "Meals" | "Office";

interface Expense {
  id: string;
  title: string;
  category: Category;
  amount: number;
  date: string;
}

const seed: Expense[] = [
  { id: "1", title: "Airport transfer", category: "Travel", amount: 42.5, date: "Mar 4" },
  { id: "2", title: "Figma seats", category: "Software", amount: 180, date: "Mar 3" },
  { id: "3", title: "Client lunch", category: "Meals", amount: 68.2, date: "Mar 2" },
  { id: "4", title: "Printer paper", category: "Office", amount: 24, date: "Mar 1" },
  { id: "5", title: "Hotel night", category: "Travel", amount: 210, date: "Feb 28" },
];

const categories: Array<Category | "All"> = ["All", "Travel", "Software", "Meals", "Office"];

const expenses = ref<Expense[]>(seed);
const filter = ref<Category | "All">("All");
const title = ref("");
const category = ref<Category>("Meals");
const amount = ref("");

const visible = computed(() => expenses.value.filter((e) => filter.value === "All" || e.category === filter.value));
const monthly = computed(() => visible.value.reduce((sum, e) => sum + e.amount, 0));

function addExpense() {
  const value = Number(amount.value);
  if (!title.value.trim() || !value) return;
  expenses.value = [
    {
      id: String(Date.now()),
      title: title.value.trim(),
      category: category.value,
      amount: value,
      date: "Today",
    },
    ...expenses.value,
  ];
  title.value = "";
  amount.value = "";
}

const currency = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "USD" });
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 40rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">March 2026</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Expenses</h1>
      </div>
      <div class="text-end">
        <p class="fg-3 small mb-1">{{ filter === "All" ? "Month total" : `${filter} total` }}</p>
        <p class="mb-0 fw-semibold" style="font-size: 1.5rem; letter-spacing: -0.03em; font-variant-numeric: tabular-nums">
          {{ currency(monthly) }}
        </p>
      </div>
    </header>

    <div class="d-flex flex-wrap gap-2" role="group" aria-label="Category filters">
      <Chip
        v-for="cat in categories"
        :key="cat"
        variant="outline"
        :pressed="filter === cat"
        @update:pressed="filter = cat"
      >
        {{ cat }}
      </Chip>
    </div>

    <form class="border rounded-3 p-3 d-grid gap-3" @submit.prevent="addExpense">
      <p class="fw-medium mb-0">Add expense</p>
      <Field>
        <FieldLabel for="expense-title">Description</FieldLabel>
        <Input id="expense-title" :model-value="title" required @update:model-value="(value) => (title = String(value ?? ''))" />
      </Field>
      <div class="d-grid grid-cols-2 gap-3">
        <Field>
          <FieldLabel for="expense-category">Category</FieldLabel>
          <NativeSelect
            id="expense-category"
            :model-value="category"
            @update:model-value="(value) => (category = value as Category)"
          >
            <NativeSelectOption v-for="cat in categories.filter((c) => c !== 'All')" :key="cat" :value="cat">
              {{ cat }}
            </NativeSelectOption>
          </NativeSelect>
        </Field>
        <Field>
          <FieldLabel for="expense-amount">Amount</FieldLabel>
          <Input
            id="expense-amount"
            inputmode="decimal"
            :model-value="amount"
            required
            @update:model-value="(value) => (amount = String(value ?? ''))"
          />
        </Field>
      </div>
      <Button type="submit" class="align-self-start">
        <Plus :size="14" aria-hidden="true" />
        Add
      </Button>
    </form>

    <ul class="list-unstyled mb-0">
      <li
        v-for="expense in visible"
        :key="expense.id"
        class="border-top py-3 d-flex align-items-center justify-content-between gap-3"
      >
        <div class="min-w-0">
          <p class="mb-0 fw-medium text-truncate">{{ expense.title }}</p>
          <p class="fg-3 small mb-0">{{ expense.category }} · {{ expense.date }}</p>
        </div>
        <span class="fw-semibold flex-shrink-0" style="font-variant-numeric: tabular-nums">{{ currency(expense.amount) }}</span>
      </li>
    </ul>
  </main>
</template>
