"use client";

import { useState } from "react";
import { Check, Copy, Gift } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

const rewards = [
  { at: 1, label: "1 month Pro for you" },
  { at: 3, label: "Custom theme pack" },
  { at: 5, label: "Team plan discount" },
];

export default function Page() {
  const invited = 3;
  const goal = 5;
  const link = "https://example.com/r/ya-northwind";
  const [copied, setCopied] = useState(false);
  const pct = Math.round((invited / goal) * 100);

  return (
    <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "36rem" }}>
      <Card>
        <CardHeader>
          <div className="d-flex align-items-center gap-2 mb-2">
            <Gift size={18} aria-hidden="true" />
            <CardDescription className="mb-0">Referral program</CardDescription>
          </div>
          <CardTitle asChild className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>
            <h1>Invite friends, unlock rewards</h1>
          </CardTitle>
        </CardHeader>
        <CardContent className="d-flex flex-column gap-4">
          <div>
            <div className="d-flex justify-content-between gap-2 mb-2">
              <span className="fw-medium">{invited} of {goal} invites</span>
              <span className="fg-3 small">{pct}%</span>
            </div>
            <Progress value={pct} aria-label="Referral progress" />
          </div>

          <div className="d-flex gap-2">
            <Input
              readOnly
              value={link}
              aria-label="Referral link"
            />
            <Button
              type="button"
              variant="outline"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(link);
                } catch {
                  // demo
                }
                setCopied(true);
                window.setTimeout(() => setCopied(false), 1500);
              }}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? "Copied" : "Copy"}
            </Button>
          </div>

          <Separator />

          <ol className="list-unstyled mb-0 d-flex flex-column gap-3">
            {rewards.map((r) => {
              const done = invited >= r.at;
              return (
                <li key={r.at} className="d-flex align-items-center justify-content-between gap-3">
                  <div>
                    <p className="mb-0 fw-medium">{r.label}</p>
                    <p className="mb-0 fg-3 small">At {r.at} successful invite{r.at === 1 ? "" : "s"}</p>
                  </div>
                  <span className={done ? "fw-medium" : "fg-3"}>
                    {done ? "Unlocked" : "Locked"}
                  </span>
                </li>
              );
            })}
          </ol>
        </CardContent>
      </Card>
    </main>
  );
}
