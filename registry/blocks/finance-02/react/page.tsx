"use client";

import { useMemo, useState } from "react";
import { ArrowDownLeft, ArrowUpRight, Search } from "lucide-react";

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

const slug = (text: string) => text.toLowerCase().replace(/\W+/g, "-");

export default function Page() {
  const [filter, setFilter] = useState<TxType>("all");
  const [query, setQuery] = useState("");

  const grouped = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = transactions.filter(
      (tx) =>
        (filter === "all" || tx.type === filter) &&
        (!q || tx.title.toLowerCase().includes(q) || tx.meta.toLowerCase().includes(q)),
    );
    const days: { day: string; items: Tx[] }[] = [];
    for (const tx of list) {
      const last = days[days.length - 1];
      if (last?.day === tx.day) last.items.push(tx);
      else days.push({ day: tx.day, items: [tx] });
    }
    return days;
  }, [filter, query]);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "36rem" }}>
      <header>
        <p className="fg-3 small mb-1">Activity</p>
        <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
          Transactions
        </h1>
      </header>

      <InputGroup>
        <InputGroupAddon>
          <Search size={15} aria-hidden="true" />
        </InputGroupAddon>
        <Input
          id="tx-search"
          type="search"
          placeholder="Search merchants or notes"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search transactions"
        />
      </InputGroup>

      <div className="d-flex flex-wrap gap-2" role="group" aria-label="Transaction filters">
        {filters.map((f) => (
          <Chip
            key={f.id}
            variant="outline"
            pressed={filter === f.id}
            onPressedChange={() => setFilter(f.id)}
          >
            {f.label}
          </Chip>
        ))}
      </div>

      {grouped.length === 0 ? (
        <div className="border-top pt-5">
          <h2 className="h5 mb-2">No matches</h2>
          <p className="fg-3 mb-0">Try another filter or clear the search.</p>
        </div>
      ) : (
        <div className="d-flex flex-column gap-5">
          {grouped.map((group) => (
            <section key={group.day} aria-labelledby={`day-${slug(group.day)}`}>
              <h2 id={`day-${slug(group.day)}`} className="h6 fg-3 mb-2 text-uppercase" style={{ letterSpacing: "0.06em" }}>
                {group.day}
              </h2>
              <ul className="list-unstyled mb-0">
                {group.items.map((tx) => {
                  const Icon = tx.type === "in" ? ArrowDownLeft : ArrowUpRight;
                  return (
                    <li key={tx.id} className="border-top">
                      <a
                        href="#"
                        className="py-3 d-flex align-items-center gap-3 text-decoration-none fg-body"
                      >
                        <span
                          className="d-inline-flex align-items-center justify-content-center rounded-3 flex-shrink-0"
                          style={{
                            width: "2.25rem",
                            height: "2.25rem",
                            background: "color-mix(in oklch, var(--foreground) 6%, transparent)",
                          }}
                          aria-hidden="true"
                        >
                          <Icon size={15} />
                        </span>
                        <span className="flex-grow-1 min-w-0">
                          <span className="fw-medium d-block text-truncate">{tx.title}</span>
                          <span className="fg-3 small">{tx.meta}</span>
                        </span>
                        <span
                          className={`fw-semibold flex-shrink-0 ${tx.amount > 0 ? "fg-success" : ""}`}
                          style={{ fontVariantNumeric: "tabular-nums" }}
                        >
                          {tx.amount > 0 ? "+" : ""}
                          {tx.amount.toLocaleString("en-US", { style: "currency", currency: "USD" })}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      )}

      <div className="d-flex justify-content-center">
        <Badge variant="outline">Showing last 7 days</Badge>
      </div>
    </main>
  );
}
