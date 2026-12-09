"use client";

import { useEffect, useState } from "react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import styles from "./page.module.css";

const people = [
  { id: "1", name: "Elena Voss", initials: "EV", status: "online" as const },
  { id: "2", name: "Samir Rahman", initials: "SR", status: "away" as const },
  { id: "3", name: "Mei Lin", initials: "ML", status: "busy" as const },
  { id: "4", name: "Jon Park", initials: "JP", status: "offline" as const },
];

const statusColor: Record<string, string> = {
  online: "var(--foreground)",
  away: "var(--muted-foreground)",
  busy: "var(--destructive)",
  offline: "var(--border)",
};

export default function Page() {
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const id = window.setInterval(() => setTyping((v) => !v), 3200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "36rem" }}>
      <header>
        <p className="fg-3 small mb-1">Live presence</p>
        <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>Who is around</h1>
      </header>

      <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
        {people.map((p) => (
          <li key={p.id} className="d-flex align-items-center justify-content-between gap-3 border-bottom pb-3">
            <div className="d-flex align-items-center gap-3">
              <div className="position-relative">
                <Avatar>
                  <AvatarFallback>{p.initials}</AvatarFallback>
                </Avatar>
                <span
                  className={`position-absolute bottom-0 end-0 ${styles.presence}`}
                  style={{ background: statusColor[p.status] }}
                  aria-hidden="true"
                />
              </div>
              <div>
                <p className="mb-0 fw-medium">{p.name}</p>
                <p className="mb-0 fg-3 small text-capitalize">{p.status}</p>
              </div>
            </div>
            <Badge variant="outline" className="text-capitalize">{p.status}</Badge>
          </li>
        ))}
      </ul>

      <section className="border p-4" style={{ borderRadius: "var(--radius)" }} aria-live="polite">
        <div className="d-flex align-items-center gap-3 mb-3">
          <Avatar>
            <AvatarFallback>EV</AvatarFallback>
          </Avatar>
          <div>
            <p className="mb-0 fw-medium">Elena Voss</p>
            <p className="mb-0 fg-3 small">In Design critique</p>
          </div>
        </div>
        <Separator className="mb-3" />
        {typing ? (
          <div className="d-flex align-items-center gap-2" role="status">
            <span className="d-inline-flex gap-1 px-3 py-2 bg-1" style={{ borderRadius: "999px" }}>
              <span className={styles.dot} />
              <span className={styles.dot} />
              <span className={styles.dot} />
            </span>
            <span className="fg-3 small">Elena is typing</span>
          </div>
        ) : (
          <p className="mb-0 small">Elena stopped typing.</p>
        )}
        <div className="mt-3">
          <Button type="button" size="sm" variant="outline" onClick={() => setTyping((v) => !v)}>
            Toggle typing
          </Button>
        </div>
      </section>
    </main>
  );
}
