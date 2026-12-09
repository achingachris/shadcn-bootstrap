"use client";

import { useState } from "react";
import { Eye, Save, Send } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

export default function Page() {
  const [title, setTitle] = useState("Introducing the productivity blocks");
  const [slug, setSlug] = useState("introducing-productivity-blocks");
  const [summary, setSummary] = useState(
    "Nineteen React blocks covering tasks, time, notes, media, and ops tooling for shadcn-bootstrap.",
  );
  const [body, setBody] = useState(
    "This release fills the productivity category with focused demos: lists, editors, grids, and timelines that reuse the same Bootstrap 6 classes across frameworks.",
  );
  const [status, setStatus] = useState("Draft");
  const [saved, setSaved] = useState(true);

  const markDirty = () => setSaved(false);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "74rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">Content / Blog</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Entry editor
          </h1>
        </div>
        <div className="d-flex flex-wrap gap-2">
          <Badge variant="outline">{saved ? "Saved" : "Unsaved"}</Badge>
          <Button type="button" size="sm" variant="outline">
            <Eye size={14} aria-hidden="true" />
            Preview
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => setSaved(true)}
            disabled={saved}
          >
            <Save size={14} aria-hidden="true" />
            Save
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={() => {
              setStatus("Published");
              setSaved(true);
            }}
            disabled={status === "Published"}
          >
            <Send size={14} aria-hidden="true" />
            Publish
          </Button>
        </div>
      </header>

      <Row className="g-5">
        <Col lg={8} className="d-flex flex-column gap-4">
          <Field>
            <FieldLabel htmlFor="cms-title">Title</FieldLabel>
            <Input
              id="cms-title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                markDirty();
              }}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="cms-slug">Slug</FieldLabel>
            <Input
              id="cms-slug"
              value={slug}
              onChange={(e) => {
                setSlug(e.target.value);
                markDirty();
              }}
            />
            <FieldDescription>Appears in the public URL.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel htmlFor="cms-summary">Summary</FieldLabel>
            <Textarea
              id="cms-summary"
              rows={3}
              value={summary}
              onChange={(e) => {
                setSummary(e.target.value);
                markDirty();
              }}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="cms-body">Body</FieldLabel>
            <Textarea
              id="cms-body"
              rows={10}
              value={body}
              onChange={(e) => {
                setBody(e.target.value);
                markDirty();
              }}
            />
          </Field>
        </Col>

        <Col lg={4}>
          <aside className="border p-4 d-flex flex-column gap-4" style={{ borderRadius: "var(--radius)" }}>
            <h2 className="h6 mb-0">Publishing</h2>
            <Field>
              <FieldLabel>Status</FieldLabel>
              <Select
                value={status}
                onValueChange={(value) => {
                  setStatus(value);
                  markDirty();
                }}
              >
                <SelectTrigger aria-label="Entry status" data-bs-strategy="fixed">
                  <SelectValue placeholder="Choose status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Draft">Draft</SelectItem>
                  <SelectItem value="In review">In review</SelectItem>
                  <SelectItem value="Published">Published</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <Separator />
            <dl className="small mb-0 d-flex flex-column gap-2">
              <div className="d-flex justify-content-between gap-3">
                <dt className="fg-3 mb-0">Author</dt>
                <dd className="mb-0">Amara Osei</dd>
              </div>
              <div className="d-flex justify-content-between gap-3">
                <dt className="fg-3 mb-0">Updated</dt>
                <dd className="mb-0">{saved ? "Just now" : "Editing"}</dd>
              </div>
              <div className="d-flex justify-content-between gap-3">
                <dt className="fg-3 mb-0">Locale</dt>
                <dd className="mb-0">en-US</dd>
              </div>
            </dl>
          </aside>
        </Col>
      </Row>
    </main>
  );
}
