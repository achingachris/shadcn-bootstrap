"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Plus } from "lucide-react";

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

export default function Page() {
  const [expenses, setExpenses] = useState(seed);
  const [filter, setFilter] = useState<Category | "All">("All");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<Category>("Meals");
  const [amount, setAmount] = useState("");

  const visible = useMemo(
    () => expenses.filter((e) => filter === "All" || e.category === filter),
    [expenses, filter],
  );
  const monthly = useMemo(() => visible.reduce((sum, e) => sum + e.amount, 0), [visible]);

  const addExpense = (event: FormEvent) => {
    event.preventDefault();
    const value = Number(amount);
    if (!title.trim() || !value) return;
    setExpenses((prev) => [
      {
        id: String(Date.now()),
        title: title.trim(),
        category,
        amount: value,
        date: "Today",
      },
      ...prev,
    ]);
    setTitle("");
    setAmount("");
  };

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "40rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">March 2026</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Expenses
          </h1>
        </div>
        <div className="text-end">
          <p className="fg-3 small mb-1">{filter === "All" ? "Month total" : `${filter} total`}</p>
          <p
            className="mb-0 fw-semibold"
            style={{ fontSize: "1.5rem", letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums" }}
          >
            {monthly.toLocaleString("en-US", { style: "currency", currency: "USD" })}
          </p>
        </div>
      </header>

      <div className="d-flex flex-wrap gap-2" role="group" aria-label="Category filters">
        {categories.map((cat) => (
          <Chip
            key={cat}
            variant="outline"
            pressed={filter === cat}
            onPressedChange={() => setFilter(cat)}
          >
            {cat}
          </Chip>
        ))}
      </div>

      <form className="border rounded-3 p-3 d-grid gap-3" onSubmit={addExpense}>
        <p className="fw-medium mb-0">Add expense</p>
        <Field>
          <FieldLabel htmlFor="expense-title">Description</FieldLabel>
          <Input id="expense-title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        </Field>
        <div className="d-grid grid-cols-2 gap-3">
          <Field>
            <FieldLabel htmlFor="expense-category">Category</FieldLabel>
            <NativeSelect
              id="expense-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
            >
              {categories.filter((c) => c !== "All").map((cat) => (
                <NativeSelectOption key={cat} value={cat}>
                  {cat}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </Field>
          <Field>
            <FieldLabel htmlFor="expense-amount">Amount</FieldLabel>
            <Input
              id="expense-amount"
              inputMode="decimal"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </Field>
        </div>
        <Button type="submit" className="align-self-start">
          <Plus size={14} aria-hidden="true" />
          Add
        </Button>
      </form>

      <ul className="list-unstyled mb-0">
        {visible.map((expense) => (
          <li key={expense.id} className="border-top py-3 d-flex align-items-center justify-content-between gap-3">
            <div className="min-w-0">
              <p className="mb-0 fw-medium text-truncate">{expense.title}</p>
              <p className="fg-3 small mb-0">
                {expense.category} · {expense.date}
              </p>
            </div>
            <span className="fw-semibold flex-shrink-0" style={{ fontVariantNumeric: "tabular-nums" }}>
              {expense.amount.toLocaleString("en-US", { style: "currency", currency: "USD" })}
            </span>
          </li>
        ))}
      </ul>
    </main>
  );
}
