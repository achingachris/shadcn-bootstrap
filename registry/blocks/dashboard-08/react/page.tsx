"use client";

import { useState } from "react";
import { Check } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Item {
  id: string;
  title: string;
  body: string;
  time: string;
  category: string;
  unread: boolean;
}

const seed: Item[] = [
  { id: "n1", title: "Production deploy succeeded", body: "v2.18.0 is live across all 4 regions.", time: "4m ago", category: "Deploy", unread: true },
  { id: "n2", title: "Amara Osei requested review", body: "PR #482: Token bridge contrast audit.", time: "27m ago", category: "Review", unread: true },
  { id: "n3", title: "Usage alert: API requests at 84%", body: "8.4M of 10M monthly quota consumed.", time: "2h ago", category: "Quota", unread: true },
  { id: "n4", title: "Invoice INV-2026-0419 paid", body: "$4,800.00 settled via ACH.", time: "Yesterday", category: "Billing", unread: false },
];

export default function Page() {
  const [items, setItems] = useState(seed);
  const [tab, setTab] = useState<"all" | "unread">("all");

  const unreadCount = items.filter((item) => item.unread).length;
  const visible = tab === "unread" ? items.filter((item) => item.unread) : items;

  const markRead = (id: string) =>
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, unread: false } : item)));

  const markAllRead = () => setItems((prev) => prev.map((item) => ({ ...item, unread: false })));

  return (
    <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "46rem" }}>
      <section className="border" style={{ borderRadius: "var(--radius)" }}>
        <header className="p-4 border-bottom d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div className="d-flex align-items-center gap-2">
            <h1 className="h5 mb-0">Notifications</h1>
            <Badge variant={unreadCount > 0 ? "default" : "outline"}>{unreadCount} unread</Badge>
          </div>
          <div className="d-flex align-items-center gap-2">
            <Button type="button" size="sm" variant={tab === "all" ? "secondary" : "ghost"} aria-pressed={tab === "all"} onClick={() => setTab("all")}>
              All
            </Button>
            <Button type="button" size="sm" variant={tab === "unread" ? "secondary" : "ghost"} aria-pressed={tab === "unread"} onClick={() => setTab("unread")}>
              Unread
            </Button>
            <Button type="button" size="sm" variant="outline" onClick={markAllRead} disabled={unreadCount === 0}>
              <Check size={14} aria-hidden="true" />
              Mark all read
            </Button>
          </div>
        </header>

        {visible.length === 0 ? (
          <p className="p-5 text-center fg-3 small mb-0">You are all caught up.</p>
        ) : (
          <ul className="list-unstyled mb-0">
            {visible.map((item, idx) => (
              <li
                key={item.id}
                className={`p-4 d-flex flex-wrap align-items-start justify-content-between gap-3 ${idx > 0 ? "border-top" : ""}`}
              >
                <div className="d-flex flex-column gap-1">
                  <div className="d-flex align-items-center gap-2">
                    <span className="fw-medium small">{item.title}</span>
                    {item.unread ? <Badge variant="default">New</Badge> : null}
                    <Badge variant="outline">{item.category}</Badge>
                  </div>
                  <p className="fg-3 small mb-0">{item.body}</p>
                  <span className="fg-3" style={{ fontSize: "0.75rem" }}>
                    {item.time}
                  </span>
                </div>
                {item.unread ? (
                  <Button type="button" size="sm" variant="ghost" onClick={() => markRead(item.id)}>
                    Mark read
                  </Button>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
