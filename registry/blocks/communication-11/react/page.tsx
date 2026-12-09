"use client";

import { useState } from "react";
import { CheckCircle2, ChevronDown, ChevronUp } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

type Answer = { id: string; author: string; initials: string; body: string; votes: number; accepted?: boolean };

export default function Page() {
  const [qVotes, setQVotes] = useState(12);
  const [answers, setAnswers] = useState<Answer[]>([
    {
      id: "a1",
      author: "Mei Lin",
      initials: "ML",
      votes: 8,
      accepted: true,
      body: "Put shadcn-bootstrap rules in @layer custom, keep the bridge :root unlayered, and confirm class names in bootstrap.css before you write utilities.",
    },
    {
      id: "a2",
      author: "Samir Rahman",
      initials: "SR",
      votes: 3,
      body: "Responsive prefixes flipped in v6: use md:d-flex, not d-md-flex. That alone fixed most of our layout bugs.",
    },
  ]);

  const voteAnswer = (id: string, delta: 1 | -1) => {
    setAnswers((prev) => prev.map((a) => (a.id === id ? { ...a, votes: a.votes + delta } : a)));
  };

  const accept = (id: string) => {
    setAnswers((prev) => prev.map((a) => ({ ...a, accepted: a.id === id })));
  };

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "44rem" }}>
      <article className="d-flex gap-3">
        <div className="d-flex flex-column align-items-center gap-1" style={{ minWidth: "2.5rem" }}>
          <Button type="button" size="icon-sm" variant="ghost" aria-label="Upvote question" onClick={() => setQVotes((v) => v + 1)}>
            <ChevronUp size={18} />
          </Button>
          <span className="fw-semibold" style={{ fontVariantNumeric: "tabular-nums" }}>{qVotes}</span>
          <Button type="button" size="icon-sm" variant="ghost" aria-label="Downvote question" onClick={() => setQVotes((v) => v - 1)}>
            <ChevronDown size={18} />
          </Button>
        </div>
        <div className="min-w-0">
          <div className="d-flex flex-wrap gap-2 mb-2">
            <Badge variant="outline">CSS</Badge>
            <Badge variant="outline">Bootstrap 6</Badge>
          </div>
          <h1 className="h3 mb-3" style={{ letterSpacing: "-0.03em" }}>
            Where should custom component styles live relative to Bootstrap layers?
          </h1>
          <p className="mb-3" style={{ lineHeight: 1.6 }}>
            We are porting a card and need the cascade to respect helpers and utilities. What is the recommended layer and bridge setup?
          </p>
          <div className="d-flex align-items-center gap-2 fg-3 small">
            <Avatar><AvatarFallback>JP</AvatarFallback></Avatar>
            Asked by Jon Park · 4h ago
          </div>
        </div>
      </article>

      <Separator />

      <h2 className="h5 mb-0">{answers.length} answers</h2>

      <ul className="list-unstyled d-flex flex-column gap-4 mb-0">
        {answers
          .slice()
          .sort((a, b) => Number(b.accepted) - Number(a.accepted) || b.votes - a.votes)
          .map((a) => (
            <li key={a.id} className="d-flex gap-3 border p-3" style={{ borderRadius: "var(--radius)", borderColor: a.accepted ? "var(--foreground)" : undefined }}>
              <div className="d-flex flex-column align-items-center gap-1">
                <Button type="button" size="icon-sm" variant="ghost" aria-label="Upvote answer" onClick={() => voteAnswer(a.id, 1)}>
                  <ChevronUp size={18} />
                </Button>
                <span className="fw-semibold" style={{ fontVariantNumeric: "tabular-nums" }}>{a.votes}</span>
                <Button type="button" size="icon-sm" variant="ghost" aria-label="Downvote answer" onClick={() => voteAnswer(a.id, -1)}>
                  <ChevronDown size={18} />
                </Button>
                <Button
                  type="button"
                  size="icon-sm"
                  variant="ghost"
                  aria-label={a.accepted ? "Accepted answer" : "Accept answer"}
                  aria-pressed={!!a.accepted}
                  onClick={() => accept(a.id)}
                >
                  <CheckCircle2 size={18} style={{ color: a.accepted ? "var(--foreground)" : undefined }} />
                </Button>
              </div>
              <div className="min-w-0">
                {a.accepted ? <p className="small fw-medium mb-2">Accepted answer</p> : null}
                <p className="mb-3" style={{ lineHeight: 1.6 }}>{a.body}</p>
                <div className="d-flex align-items-center gap-2 small fg-3">
                  <Avatar><AvatarFallback>{a.initials}</AvatarFallback></Avatar>
                  {a.author}
                </div>
              </div>
            </li>
          ))}
      </ul>
    </main>
  );
}
