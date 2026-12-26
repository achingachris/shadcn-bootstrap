"use client";

import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CodeBlock, CodeBlockContent, CodeBlockHeader, CodeBlockLine, CodeBlockTitle } from "@/components/ui/code-block";
import { Col, Row } from "@/components/ui/grid";

const unifiedLines: { type: "context" | "removed" | "added"; text: string }[] = [
  { type: "context", text: "export function rateLimit(req: Request) {" },
  { type: "removed", text: "-  const maxRequests = 60;" },
  { type: "added", text: "+  const maxRequests = req.plan === 'enterprise' ? 600 : 120;" },
  { type: "context", text: "  const windowMs = 60_000;" },
  { type: "removed", text: "-  return checkBucket(req.ip, maxRequests, windowMs);" },
  { type: "added", text: "+  return checkBucket(req.tenantId ?? req.ip, maxRequests, windowMs);" },
  { type: "context", text: "}" },
];

export default function Page() {
  const [mode, setMode] = useState<"unified" | "split">("unified");

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "70rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1 font-monospace">src/middleware/rate-limit.ts</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Diff viewer
          </h1>
        </div>
        <div className="d-flex align-items-center gap-2">
          <Badge variant="outline">+2</Badge>
          <Badge variant="outline">-2</Badge>
          <div className="d-inline-flex border p-1 gap-1" style={{ borderRadius: "var(--radius)" }}>
            <Button type="button" size="sm" variant={mode === "unified" ? "default" : "ghost"} aria-pressed={mode === "unified"} onClick={() => setMode("unified")}>
              Unified
            </Button>
            <Button type="button" size="sm" variant={mode === "split" ? "default" : "ghost"} aria-pressed={mode === "split"} onClick={() => setMode("split")}>
              Split
            </Button>
          </div>
        </div>
      </header>

      {mode === "unified" ? (
        <CodeBlock>
          <CodeBlockHeader>
            <CodeBlockTitle>src/middleware/rate-limit.ts</CodeBlockTitle>
          </CodeBlockHeader>
          <CodeBlockContent lineNumbers>
            {unifiedLines.map((line, i) => (
              <CodeBlockLine key={i} variant={line.type === "context" ? undefined : line.type}>
                {line.text}
              </CodeBlockLine>
            ))}
          </CodeBlockContent>
        </CodeBlock>
      ) : (
        <Row className="g-3">
          <Col md={6}>
            <CodeBlock>
              <CodeBlockHeader>
                <CodeBlockTitle>Before (main)</CodeBlockTitle>
              </CodeBlockHeader>
              <CodeBlockContent lineNumbers>
                <CodeBlockLine>{"export function rateLimit(req: Request) {"}</CodeBlockLine>
                <CodeBlockLine variant="removed">{"  const maxRequests = 60;"}</CodeBlockLine>
                <CodeBlockLine>{"  const windowMs = 60_000;"}</CodeBlockLine>
                <CodeBlockLine variant="removed">{"  return checkBucket(req.ip, maxRequests, windowMs);"}</CodeBlockLine>
                <CodeBlockLine>{"}"}</CodeBlockLine>
              </CodeBlockContent>
            </CodeBlock>
          </Col>
          <Col md={6}>
            <CodeBlock>
              <CodeBlockHeader>
                <CodeBlockTitle>After (feat/tenant-limits)</CodeBlockTitle>
              </CodeBlockHeader>
              <CodeBlockContent lineNumbers>
                <CodeBlockLine>{"export function rateLimit(req: Request) {"}</CodeBlockLine>
                <CodeBlockLine variant="added">{"  const maxRequests = req.plan === 'enterprise' ? 600 : 120;"}</CodeBlockLine>
                <CodeBlockLine>{"  const windowMs = 60_000;"}</CodeBlockLine>
                <CodeBlockLine variant="added">{"  return checkBucket(req.tenantId ?? req.ip, maxRequests, windowMs);"}</CodeBlockLine>
                <CodeBlockLine>{"}"}</CodeBlockLine>
              </CodeBlockContent>
            </CodeBlock>
          </Col>
        </Row>
      )}
    </main>
  );
}
