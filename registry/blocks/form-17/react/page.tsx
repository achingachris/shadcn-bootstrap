"use client";

import { useMemo, useState, type ReactNode } from "react";

import { Col, Row } from "@/components/ui/grid";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

function renderMarkdown(source: string) {
  const lines = source.split("\n");
  const nodes: ReactNode[] = [];
  let list: string[] = [];

  const flushList = () => {
    if (!list.length) return;
    nodes.push(
      <ul key={`ul-${nodes.length}`} className="mb-3">
        {list.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>,
    );
    list = [];
  };

  lines.forEach((line, index) => {
    if (line.startsWith("- ")) {
      list.push(line.slice(2));
      return;
    }
    flushList();
    if (line.startsWith("# ")) {
      nodes.push(
        <h2 key={index} className="h4 mb-2">
          {line.slice(2)}
        </h2>,
      );
      return;
    }
    if (line.startsWith("## ")) {
      nodes.push(
        <h3 key={index} className="h5 mb-2">
          {line.slice(3)}
        </h3>,
      );
      return;
    }
    if (!line.trim()) {
      nodes.push(<div key={index} className="mb-2" />);
      return;
    }
    const withBold = line.split(/(\*\*[^*]+\*\*)/g).map((part, partIndex) =>
      part.startsWith("**") && part.endsWith("**") ? (
        <strong key={partIndex}>{part.slice(2, -2)}</strong>
      ) : (
        part
      ),
    );
    nodes.push(
      <p key={index} className="mb-2">
        {withBold}
      </p>,
    );
  });
  flushList();
  return nodes;
}

const starter = `# Release notes

Ship **form blocks** with labels, not placeholders alone.

## Included

- Password strength
- Faceted filters
- Date range presets
`;

export default function Page() {
  const [source, setSource] = useState(starter);
  const preview = useMemo(() => renderMarkdown(source), [source]);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-3" style={{ maxWidth: "56rem" }}>
      <header>
        <h1 className="h3 mb-1" style={{ letterSpacing: "-0.03em" }}>
          Markdown
        </h1>
        <p className="fg-3 mb-0">Write on the left. Preview updates on the right.</p>
      </header>

      <Row gutter={4}>
        <Col span={12} md={6}>
          <Label htmlFor="md-source">
            Source
          </Label>
          <Textarea
            id="md-source"
            rows={16}
            className="font-monospace"
            value={source}
            onChange={(e) => setSource(e.target.value)}
          />
        </Col>
        <Col span={12} md={6}>
          <p className="form-label mb-2">Preview</p>
          <div className="border p-3" style={{ borderRadius: "var(--radius)", minHeight: "20rem" }}>
            {preview}
          </div>
        </Col>
      </Row>
    </main>
  );
}
