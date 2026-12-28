"use client";

import { useRef, useState } from "react";
import { ArrowDown } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

import styles from "./page.module.css";

const seed = [
  { id: "a1", title: "Invoice #2041 paid", meta: "Finance · Just now" },
  { id: "a2", title: "Design review booked", meta: "Calendar · 12 min ago" },
  { id: "a3", title: "API latency recovered", meta: "Ops · 41 min ago" },
  { id: "a4", title: "New comment on brief", meta: "Docs · 2h ago" },
];

export default function Page() {
  const [items, setItems] = useState(seed);
  const [refreshing, setRefreshing] = useState(false);
  const [pull, setPull] = useState(0);
  const startY = useRef<number | null>(null);

  const refresh = () => {
    if (refreshing) return;
    setRefreshing(true);
    window.setTimeout(() => {
      setItems((prev) => [
        {
          id: `a-${Date.now()}`,
          title: "Synced activity feed",
          meta: "System · Just now",
        },
        ...prev,
      ]);
      setRefreshing(false);
      setPull(0);
    }, 900);
  };

  return (
    <main className="min-vh-100 d-flex align-items-center justify-content-center p-4 bg-1">
      <div className={styles.frame} role="group" aria-label="Phone preview">
        <header className="px-3 py-3 border-bottom d-flex align-items-end justify-content-between gap-2">
          <div>
            <p className="fg-3 small mb-0">Activity</p>
            <h1 className="h5 mb-0" style={{ letterSpacing: "-0.03em" }}>
              Updates
            </h1>
          </div>
          <Button type="button" size="sm" variant="outline" onClick={refresh} disabled={refreshing}>
            Refresh
          </Button>
        </header>

        <div
          className={styles.scroll}
          onTouchStart={(event) => {
            if (event.currentTarget.scrollTop > 0 || refreshing) return;
            startY.current = event.touches[0]?.clientY ?? null;
          }}
          onTouchMove={(event) => {
            if (startY.current === null) return;
            const delta = (event.touches[0]?.clientY ?? 0) - startY.current;
            setPull(Math.max(0, Math.min(72, delta)));
          }}
          onTouchEnd={() => {
            if (pull > 56) refresh();
            else setPull(0);
            startY.current = null;
          }}
        >
          <div
            className={`${styles.indicator} ${pull > 8 || refreshing ? styles.indicatorVisible : ""}`}
            aria-live="polite"
          >
            {refreshing ? (
              <>
                <Spinner width={16} height={16} />
                Refreshing
              </>
            ) : (
              <>
                <ArrowDown size={14} aria-hidden="true" />
                {pull > 56 ? "Release to refresh" : "Pull to refresh"}
              </>
            )}
          </div>

          <ul className="list-unstyled mb-0 px-3 pb-4">
            {items.map((item, index) => (
              <li
                key={item.id}
                className={`py-3 d-flex align-items-start justify-content-between gap-3 ${index > 0 ? "border-top" : ""}`}
              >
                <div>
                  <p className="mb-0 fw-medium">{item.title}</p>
                  <p className="fg-3 small mb-0">{item.meta}</p>
                </div>
                {index === 0 ? <Badge variant="secondary">New</Badge> : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
