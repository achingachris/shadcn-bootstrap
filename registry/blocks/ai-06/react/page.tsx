"use client";

import { useState } from "react";
import { Bot, Check, Gauge, Search, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { Col, Row } from "@/components/ui/grid";
import { Separator } from "@/components/ui/separator";

type Model = {
  id: string;
  name: string;
  kind: "Model" | "Agent";
  blurb: string;
  capabilities: string[];
  latency: string;
  context: string;
};

const models: Model[] = [
  {
    id: "flash",
    name: "Flash 4",
    kind: "Model",
    blurb: "Fast drafts and short answers inside the editor.",
    capabilities: ["Chat", "Rewrite", "Summarize"],
    latency: "~1.2s",
    context: "128k",
  },
  {
    id: "scholar",
    name: "Scholar",
    kind: "Agent",
    blurb: "Multi-step research with citations and tool traces.",
    capabilities: ["Web search", "Citations", "Long context"],
    latency: "~8s",
    context: "200k",
  },
  {
    id: "coder",
    name: "Coder",
    kind: "Agent",
    blurb: "Reads the workspace, proposes patches, runs light checks.",
    capabilities: ["Code edit", "Diff preview", "Tests"],
    latency: "~5s",
    context: "256k",
  },
];

export default function Page() {
  const [selected, setSelected] = useState("flash");
  const active = models.find((model) => model.id === selected) ?? models[0];

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto" style={{ maxWidth: "64rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-5">
        <div>
          <p className="small fg-3 mb-1">Routing</p>
          <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
            Model and agent
          </h1>
          <p className="fg-3 mb-0">Pick a profile by capability, not by marketing name.</p>
        </div>
        <Badge variant="outline">{active.kind}</Badge>
      </header>

      <Row className="g-3 mb-5">
        {models.map((model) => {
          const on = model.id === selected;
          return (
            <Col key={model.id} md={4}>
              <button
                type="button"
                className="w-100 text-start border bg-body p-0 h-100"
                style={{
                  borderRadius: "var(--radius)",
                  borderColor: on ? "var(--foreground)" : undefined,
                  outline: on ? "1px solid var(--foreground)" : undefined,
                }}
                onClick={() => setSelected(model.id)}
                aria-pressed={on}
              >
                <Card className="border-0 h-100">
                  <CardHeader>
                    <div className="d-flex align-items-center justify-content-between gap-2">
                      <CardTitle className="d-flex align-items-center gap-2 mb-0">
                        {model.kind === "Agent" ? <Bot size={16} aria-hidden="true" /> : <Sparkles size={16} aria-hidden="true" />}
                        {model.name}
                      </CardTitle>
                      {on ? <Check size={16} aria-hidden="true" /> : null}
                    </div>
                    <CardDescription>{model.blurb}</CardDescription>
                  </CardHeader>
                  <CardContent className="d-flex flex-wrap gap-2">
                    {model.capabilities.map((cap) => (
                      <Chip key={cap} variant="outline">
                        {cap}
                      </Chip>
                    ))}
                  </CardContent>
                </Card>
              </button>
            </Col>
          );
        })}
      </Row>

      <section className="border p-4" style={{ borderRadius: "var(--radius)" }}>
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
          <div>
            <h2 className="h5 mb-1">{active.name}</h2>
            <p className="fg-3 small mb-0">Default for new chats in this workspace</p>
          </div>
          <Button type="button" size="sm">
            Use {active.name}
          </Button>
        </div>
        <Separator className="mb-3" />
        <div className="d-flex flex-wrap gap-4">
          <div className="d-flex align-items-center gap-2">
            <Gauge size={16} aria-hidden="true" className="fg-3" />
            <div>
              <p className="small fg-3 mb-0">Latency</p>
              <p className="mb-0 fw-medium" style={{ fontVariantNumeric: "tabular-nums" }}>
                {active.latency}
              </p>
            </div>
          </div>
          <div className="d-flex align-items-center gap-2">
            <Search size={16} aria-hidden="true" className="fg-3" />
            <div>
              <p className="small fg-3 mb-0">Context window</p>
              <p className="mb-0 fw-medium" style={{ fontVariantNumeric: "tabular-nums" }}>
                {active.context} tokens
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
