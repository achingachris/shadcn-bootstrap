"use client";

import { useState } from "react";
import { Bold, Italic, Link2, List, Paperclip, Underline } from "lucide-react";

import {
  Attachment,
  AttachmentContent,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Chip, ChipRemove } from "@/components/ui/chip";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Page() {
  const [to, setTo] = useState(["mei@acme.com", "samir@acme.com"]);
  const [ccOpen, setCcOpen] = useState(false);
  const [subject, setSubject] = useState("Friday note draft #19");
  const [body, setBody] = useState("Three shipped items ready to edit before 16:00.\n\n");
  const [draftSaved, setDraftSaved] = useState(false);

  return (
    <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "44rem" }}>
      <header className="mb-4 d-flex align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">Compose</p>
          <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>New email</h1>
        </div>
        {draftSaved ? <span className="fg-3 small">Draft saved</span> : null}
      </header>

      <form
        className="border p-4 d-flex flex-column gap-4"
        style={{ borderRadius: "var(--radius)" }}
        onSubmit={(e) => {
          e.preventDefault();
          setDraftSaved(false);
        }}
      >
        <FieldGroup>
          <Field>
            <div className="d-flex align-items-center justify-content-between gap-2 mb-2">
              <FieldLabel htmlFor="email-to" className="mb-0">To</FieldLabel>
              <Button type="button" variant="ghost" size="sm" onClick={() => setCcOpen((v) => !v)}>
                {ccOpen ? "Hide Cc" : "Cc"}
              </Button>
            </div>
            <div className="d-flex flex-wrap gap-2 align-items-center border px-2 py-2" style={{ borderRadius: "var(--radius)" }}>
              {to.map((addr) => (
                <Chip key={addr}>
                  {addr}
                  <ChipRemove aria-label={`Remove ${addr}`} onClick={() => setTo((prev) => prev.filter((x) => x !== addr))} />
                </Chip>
              ))}
              <Input
                id="email-to"
                className="border-0 shadow-none flex-grow-1"
                style={{ minWidth: "10rem" }}
                placeholder="Add recipient"
                aria-label="Add recipient"
                onKeyDown={(e) => {
                  if (e.key !== "Enter") return;
                  e.preventDefault();
                  const value = e.currentTarget.value.trim();
                  if (!value) return;
                  setTo((prev) => [...prev, value]);
                  e.currentTarget.value = "";
                }}
              />
            </div>
          </Field>
          {ccOpen ? (
            <Field>
              <FieldLabel htmlFor="email-cc">Cc</FieldLabel>
              <Input id="email-cc" placeholder="optional@" autoComplete="off" />
            </Field>
          ) : null}
          <Field>
            <FieldLabel htmlFor="email-subject">Subject</FieldLabel>
            <Input id="email-subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
          </Field>
          <Field>
            <FieldLabel htmlFor="email-body">Message</FieldLabel>
            <ButtonGroup aria-label="Formatting" className="mb-2">
              <Button type="button" size="icon-sm" variant="outline" aria-label="Bold"><Bold size={14} /></Button>
              <Button type="button" size="icon-sm" variant="outline" aria-label="Italic"><Italic size={14} /></Button>
              <Button type="button" size="icon-sm" variant="outline" aria-label="Underline"><Underline size={14} /></Button>
              <Button type="button" size="icon-sm" variant="outline" aria-label="List"><List size={14} /></Button>
              <Button type="button" size="icon-sm" variant="outline" aria-label="Insert link"><Link2 size={14} /></Button>
            </ButtonGroup>
            <Textarea id="email-body" rows={8} value={body} onChange={(e) => setBody(e.target.value)} />
          </Field>
        </FieldGroup>

        <AttachmentGroup role="group" aria-label="Attachments" className="d-flex flex-wrap gap-2">
          <Attachment size="sm" className="border px-2 py-1 d-flex align-items-center gap-2" style={{ borderRadius: "var(--radius)" }}>
            <AttachmentMedia><Paperclip size={14} aria-hidden="true" /></AttachmentMedia>
            <AttachmentContent><AttachmentTitle className="small mb-0">friday-note.md</AttachmentTitle></AttachmentContent>
          </Attachment>
          <Button type="button" variant="outline" size="sm">
            <Paperclip size={14} aria-hidden="true" />
            Attach
          </Button>
        </AttachmentGroup>

        <div className="d-flex flex-wrap gap-2">
          <Button type="submit">Send</Button>
          <Button type="button" variant="outline" onClick={() => setDraftSaved(true)}>Save draft</Button>
          <Button type="button" variant="ghost">Discard</Button>
        </div>
      </form>
    </main>
  );
}
