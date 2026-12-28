"use client";

import { useState } from "react";
import { ArrowLeft, Check, Eye, Save, Share2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Page() {
  const [title, setTitle] = useState("Q3 Launch Brief: Guest Review Links");
  const [body, setBody] = useState(
    "Problem\nExternal clients need to review one project brief without creating a full workspace account.\n\nProposal\nIssue a signed link scoped to a single brief with an optional 14-day expiry. Reviewers leave inline comments with their name and email, and owners can revoke the link in one click.",
  );
  const [preview, setPreview] = useState(false);
  const [saved, setSaved] = useState(true);

  const words = body.trim() ? body.trim().split(/\s+/).length : 0;

  return (
    <div className="min-vh-100 d-flex flex-column bg-body">
      <header className="px-4 py-3 border-bottom d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div className="d-flex align-items-center gap-3">
          <Button type="button" variant="ghost" size="icon" aria-label="Back to projects">
            <ArrowLeft size={16} aria-hidden="true" />
          </Button>
          <div className="d-flex align-items-center gap-2">
            <span className="small fw-medium">Northwind / Briefs</span>
            <Badge variant="outline">{saved ? "Saved" : "Unsaved changes"}</Badge>
          </div>
        </div>

        <div className="d-flex align-items-center gap-2">
          <Button type="button" variant="outline" size="sm" onClick={() => setPreview((v) => !v)}>
            <Eye size={14} aria-hidden="true" />
            {preview ? "Edit" : "Preview"}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setSaved(true)}
          >
            {saved ? <Check size={14} aria-hidden="true" /> : <Save size={14} aria-hidden="true" />}
            {saved ? "Saved" : "Save"}
          </Button>
          <Button type="button" size="sm">
            <Share2 size={14} aria-hidden="true" />
            Publish
          </Button>
        </div>
      </header>

      <main className="flex-grow-1 px-4 md:px-7 py-7 mx-auto w-100" style={{ maxWidth: "46rem" }}>
        {preview ? (
          <article className="d-flex flex-column gap-4">
            <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
              {title}
            </h1>
            <div style={{ whiteSpace: "pre-line", lineHeight: 1.75 }}>{body}</div>
          </article>
        ) : (
          <div className="d-flex flex-column gap-4">
            <h1 className="visually-hidden">{title}</h1>
            <Input
              aria-label="Document title"
              value={title}
              onChange={(event) => {
                setTitle(event.target.value);
                setSaved(false);
              }}
              className="border-0 shadow-none px-0 fw-semibold"
              style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.25rem)", letterSpacing: "-0.04em" }}
            />
            <Textarea
              aria-label="Document body"
              rows={12}
              value={body}
              onChange={(event) => {
                setBody(event.target.value);
                setSaved(false);
              }}
              className="border-0 shadow-none px-0"
              style={{ fontSize: "1.0625rem", lineHeight: 1.7 }}
            />
          </div>
        )}
      </main>

      <footer className="px-4 py-2 border-top d-flex flex-wrap align-items-center justify-content-between gap-2 fg-3 small">
        <span style={{ fontVariantNumeric: "tabular-nums" }}>{words} words · ~1 min read</span>
        <span>Markdown supported</span>
      </footer>
    </div>
  );
}
