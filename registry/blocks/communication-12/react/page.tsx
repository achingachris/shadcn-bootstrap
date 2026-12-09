"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

import styles from "./page.module.css";

const options = [
  { id: "swiss", label: "Swiss / minimal" },
  { id: "bento", label: "Bento cards" },
  { id: "editorial", label: "Editorial type" },
  { id: "dense", label: "Dense dashboard" },
];

export default function Page() {
  const [votes, setVotes] = useState({ swiss: 48, bento: 22, editorial: 19, dense: 11 });
  const [choice, setChoice] = useState<string | null>(null);
  const [voted, setVoted] = useState(false);

  const total = useMemo(() => Object.values(votes).reduce((a, b) => a + b, 0), [votes]);

  return (
    <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "32rem" }}>
      <header className="mb-4">
        <p className="fg-3 small mb-1">Team poll · {total} votes</p>
        <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>Which look should the next block set lean into?</h1>
      </header>

      {!voted ? (
        <form
          className="d-flex flex-column gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (!choice) return;
            setVotes((prev) => ({ ...prev, [choice]: prev[choice as keyof typeof prev] + 1 }));
            setVoted(true);
          }}
        >
          <div role="radiogroup" aria-label="Poll options" className="d-flex flex-column gap-2">
            {options.map((opt) => (
              <label
                key={opt.id}
                className="border px-3 py-3 d-flex align-items-center gap-3"
                style={{
                  borderRadius: "var(--radius)",
                  borderColor: choice === opt.id ? "var(--foreground)" : undefined,
                  cursor: "pointer",
                }}
              >
                <input
                  type="radio"
                  className="radio"
                  name="poll"
                  value={opt.id}
                  checked={choice === opt.id}
                  onChange={() => setChoice(opt.id)}
                />
                <span className="fw-medium">{opt.label}</span>
              </label>
            ))}
          </div>
          <Button type="submit" disabled={!choice} className="align-self-start">Submit vote</Button>
        </form>
      ) : (
        <div className="d-flex flex-column gap-3" aria-live="polite">
          {options.map((opt) => {
            const count = votes[opt.id as keyof typeof votes];
            const pct = Math.round((count / total) * 100);
            return (
              <div key={opt.id}>
                <div className="d-flex justify-content-between gap-2 mb-1">
                  <span className="fw-medium">
                    {opt.label}
                    {choice === opt.id ? " · your vote" : ""}
                  </span>
                  <span className="fg-3 small" style={{ fontVariantNumeric: "tabular-nums" }}>{pct}%</span>
                </div>
                <div className={styles.bar} aria-hidden="true">
                  <div className={styles.fill} style={{ width: `${pct}%` }} />
                </div>
                <Progress value={pct} className="visually-hidden" aria-label={`${opt.label}: ${pct} percent`} />
              </div>
            );
          })}
          <Button type="button" variant="outline" className="align-self-start" onClick={() => setVoted(false)}>
            Change vote
          </Button>
        </div>
      )}
    </main>
  );
}
