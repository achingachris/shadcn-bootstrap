"use client";

import { useState } from "react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const quarters = {
  Q2: [
    { title: "Cut p95 checkout latency under 180ms", owner: "AO", actual: "194 ms", target: "180 ms", progress: 82, status: "On track" },
    { title: "Migrate 100% of enterprise tenants to SSO v2", owner: "PN", actual: "41 / 50", target: "50 tenants", progress: 82, status: "On track" },
    { title: "Raise weekly active retention to 68%", owner: "NK", actual: "61.4%", target: "68.0%", progress: 58, status: "At risk" },
    { title: "Publish HTML pages for every block", owner: "CD", actual: "14 / 15", target: "15 blocks", progress: 93, status: "Ahead" },
  ],
  Q1: [
    { title: "Ship self-serve audit log export", owner: "TK", actual: "100%", target: "GA release", progress: 100, status: "Completed" },
    { title: "Reduce support median first reply under 2h", owner: "DP", actual: "1h 42m", target: "2h 00m", progress: 100, status: "Completed" },
  ],
};

export default function Page() {
  const [quarter, setQuarter] = useState<keyof typeof quarters>("Q2");

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "62rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3 border-bottom pb-4">
        <div>
          <p className="fg-3 small mb-1">Company OKRs</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Goals and progress
          </h1>
        </div>
        <div className="d-inline-flex border p-1 gap-1" style={{ borderRadius: "var(--radius)" }} role="group" aria-label="Quarter">
          {(["Q2", "Q1"] as (keyof typeof quarters)[]).map((q) => (
            <Button key={q} type="button" size="sm" variant={quarter === q ? "default" : "ghost"} aria-pressed={quarter === q} onClick={() => setQuarter(q)}>
              {q} 2026
            </Button>
          ))}
        </div>
      </header>

      <ul className="list-unstyled mb-0">
        {quarters[quarter].map((goal) => (
          <li key={goal.title} className="border-bottom py-4 d-flex flex-column gap-3">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
              <div className="d-flex align-items-center gap-3">
                <Avatar>
                  <AvatarFallback>{goal.owner}</AvatarFallback>
                </Avatar>
                <div>
                  <h2 className="h6 mb-0">{goal.title}</h2>
                  <span className="fg-3 small font-monospace">
                    Actual {goal.actual} · Target {goal.target}
                  </span>
                </div>
              </div>
              <div className="d-flex align-items-center gap-3">
                <span className="font-monospace small fw-medium">{goal.progress}%</span>
                <Badge variant={goal.status === "At risk" ? "destructive" : goal.status === "Completed" ? "secondary" : "outline"}>
                  {goal.status}
                </Badge>
              </div>
            </div>
            <Progress value={goal.progress} aria-label={`${goal.title}: ${goal.progress}%`} />
          </li>
        ))}
      </ul>
    </main>
  );
}
