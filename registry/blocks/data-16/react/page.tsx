"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";

type Stage = "Backlog" | "In Progress" | "Review" | "Done";

interface CardItem {
  id: string;
  title: string;
  tag: string;
  stage: Stage;
}

const stages: Stage[] = ["Backlog", "In Progress", "Review", "Done"];

const seed: CardItem[] = [
  { id: "K-101", title: "Audit RTL padding on sidebar", tag: "CSS", stage: "Backlog" },
  { id: "K-102", title: "Add SCIM group mapping", tag: "Auth", stage: "In Progress" },
  { id: "K-103", title: "Benchmark 1k-row virtual table", tag: "Perf", stage: "In Progress" },
  { id: "K-104", title: "Publish v0.0.6 changelog", tag: "Docs", stage: "Review" },
  { id: "K-105", title: "Migrate dark theme tokens", tag: "Tokens", stage: "Done" },
];

export default function Page() {
  const [cards, setCards] = useState(seed);
  const [title, setTitle] = useState("");

  const move = (id: string, delta: -1 | 1) => {
    setCards((prev) =>
      prev.map((card) => {
        if (card.id !== id) return card;
        const nextIdx = stages.indexOf(card.stage) + delta;
        if (nextIdx < 0 || nextIdx >= stages.length) return card;
        return { ...card, stage: stages[nextIdx] };
      }),
    );
  };

  const addCard = (event: React.FormEvent) => {
    event.preventDefault();
    const clean = title.trim();
    if (!clean) return;
    setCards((prev) => [{ id: `K-${106 + prev.length}`, title: clean, tag: "Task", stage: "Backlog" }, ...prev]);
    setTitle("");
  };

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "78rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">Sprint 14</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Kanban board
          </h1>
        </div>
        <form onSubmit={addCard} className="d-flex gap-2">
          <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Add card to Backlog..." aria-label="New card title" style={{ width: "14rem" }} />
          <Button type="submit" size="sm">
            <Plus size={14} aria-hidden="true" />
            Add
          </Button>
        </form>
      </header>

      <Row className="g-3">
        {stages.map((stage, stageIndex) => {
          const items = cards.filter((c) => c.stage === stage);
          return (
            <Col key={stage} sm={6} lg={3}>
              <section className="bg-1 border p-3 h-100 d-flex flex-column gap-3" style={{ borderRadius: "var(--radius)" }}>
                <div className="d-flex align-items-center justify-content-between">
                  <h2 className="h6 mb-0">{stage}</h2>
                  <Badge variant="outline">{items.length}</Badge>
                </div>

                <div className="d-flex flex-column gap-2">
                  {items.map((card) => (
                    <article key={card.id} className="bg-body border p-3 d-flex flex-column gap-2" style={{ borderRadius: "var(--radius)" }}>
                      <div className="d-flex align-items-center justify-content-between">
                        <span className="fg-3 font-monospace" style={{ fontSize: "0.75rem" }}>
                          {card.id}
                        </span>
                        <Badge variant="outline">{card.tag}</Badge>
                      </div>
                      <p className="small fw-medium mb-0">{card.title}</p>
                      <div className="d-flex justify-content-between pt-1">
                        <Button
                          type="button"
                          size="icon-sm"
                          variant="ghost"
                          disabled={stageIndex === 0}
                          onClick={() => move(card.id, -1)}
                          aria-label={`Move ${card.title} left`}
                        >
                          <ArrowLeft size={13} aria-hidden="true" />
                        </Button>
                        <Button
                          type="button"
                          size="icon-sm"
                          variant="ghost"
                          disabled={stageIndex === stages.length - 1}
                          onClick={() => move(card.id, 1)}
                          aria-label={`Move ${card.title} right`}
                        >
                          <ArrowRight size={13} aria-hidden="true" />
                        </Button>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            </Col>
          );
        })}
      </Row>
    </main>
  );
}
