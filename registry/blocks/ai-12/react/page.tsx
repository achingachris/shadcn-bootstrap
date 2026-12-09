"use client";

import { useEffect, useRef, useState } from "react";
import { Copy, Download } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const CODE = `<section class="hero">
  <h1>Northwind</h1>
  <p>Ship reviews without a seat.</p>
  <a class="btn btn-solid theme-primary" href="/start">Start free</a>
</section>`;

export default function Page() {
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (copyTimer.current != null) window.clearTimeout(copyTimer.current);
    },
    [],
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CODE);
      setCopied(true);
      if (copyTimer.current != null) window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto" style={{ maxWidth: "52rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
        <div>
          <p className="small fg-3 mb-1">Artifact</p>
          <h1 className="h3 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Landing hero snippet
          </h1>
        </div>
        <div className="d-flex align-items-center gap-2">
          <Badge variant="outline">HTML</Badge>
          <Button type="button" size="sm" variant="outline">
            <Download size={14} aria-hidden="true" />
            Export
          </Button>
        </div>
      </header>

      <Tabs defaultValue="preview" className="d-flex flex-column gap-3">
        <TabsList aria-label="Artifact views">
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
        </TabsList>

        <TabsContent value="preview">
          <div
            className="border p-7 d-flex flex-column align-items-start gap-3"
            style={{
              borderRadius: "var(--radius)",
              background:
                "linear-gradient(160deg, color-mix(in oklch, var(--primary) 12%, var(--background)), var(--background))",
              minHeight: "18rem",
            }}
          >
            <p className="small text-uppercase fg-3 mb-0" style={{ letterSpacing: "0.08em" }}>
              Northwind
            </p>
            <h2 className="h1 mb-0" style={{ letterSpacing: "-0.05em", maxWidth: "12ch" }}>
              Ship reviews without a seat.
            </h2>
            <p className="fg-3 mb-0" style={{ maxWidth: "32ch" }}>
              Preview of the generated hero. Styles use theme tokens so light and dark both hold.
            </p>
            <Button type="button">Start free</Button>
          </div>
        </TabsContent>

        <TabsContent value="code">
          <CodeBlock>
            <CodeBlockHeader>
              <CodeBlockTitle>hero.html</CodeBlockTitle>
              <CodeBlockActions>
                <CodeBlockCopyButton value={CODE} onClick={copy} aria-label="Copy code">
                  <Copy size={14} aria-hidden="true" />
                </CodeBlockCopyButton>
              </CodeBlockActions>
            </CodeBlockHeader>
            <CodeBlockContent lineNumbers>{CODE}</CodeBlockContent>
          </CodeBlock>
          {copied ? (
            <p className="small fg-3 mt-2 mb-0" role="status">
              Copied to clipboard.
            </p>
          ) : null}
        </TabsContent>
      </Tabs>
    </main>
  );
}
