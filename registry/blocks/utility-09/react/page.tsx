"use client";

import { useState } from "react";
import { FileText, ImageIcon, X } from "lucide-react";

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "@/components/ui/attachment";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";

const seedFiles = [
  { id: "f1", title: "error-trace.txt", meta: "18 KB", icon: "file" as const },
  { id: "f2", title: "checkout.png", meta: "240 KB", icon: "image" as const },
];

export default function Page() {
  const [files, setFiles] = useState(seedFiles);
  const [sent, setSent] = useState(false);

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto" style={{ maxWidth: "40rem" }}>
      <header className="mb-5 border-bottom pb-4">
        <p className="fg-3 small mb-1">Support</p>
        <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
          Contact support
        </h1>
        <p className="fg-3 mb-0">Pick a category and severity, then attach anything that helps diagnose it.</p>
      </header>

      {sent ? (
        <div className="border rounded-4 p-4">
          <h2 className="h4 mb-2">Ticket created</h2>
          <p className="fg-3 mb-3">We filed this as SUP-1842. Expect a reply within one business day.</p>
          <Button type="button" variant="outline" onClick={() => setSent(false)}>
            Open another ticket
          </Button>
        </div>
      ) : (
        <form
          className="d-flex flex-column gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            setSent(true);
          }}
        >
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="sup-subject">Subject</FieldLabel>
              <Input id="sup-subject" required defaultValue="Checkout fails on Safari" />
            </Field>
            <Field>
              <FieldLabel htmlFor="sup-category">Category</FieldLabel>
              <NativeSelect id="sup-category" defaultValue="billing">
                <NativeSelectOption value="account">Account access</NativeSelectOption>
                <NativeSelectOption value="billing">Billing</NativeSelectOption>
                <NativeSelectOption value="bug">Product bug</NativeSelectOption>
                <NativeSelectOption value="other">Something else</NativeSelectOption>
              </NativeSelect>
            </Field>
            <Field>
              <FieldLabel htmlFor="sup-severity">Severity</FieldLabel>
              <NativeSelect id="sup-severity" defaultValue="medium">
                <NativeSelectOption value="low">Low · inconvenience</NativeSelectOption>
                <NativeSelectOption value="medium">Medium · workflow blocked</NativeSelectOption>
                <NativeSelectOption value="high">High · production outage</NativeSelectOption>
              </NativeSelect>
              <FieldDescription>High severity pages on-call during business hours.</FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="sup-details">Details</FieldLabel>
              <Textarea
                id="sup-details"
                rows={5}
                required
                defaultValue="Safari 19 on macOS. The pay button stays disabled after entering a card."
              />
            </Field>
          </FieldGroup>

          <div>
            <p className="fw-medium mb-2" id="sup-files-label">
              Attachments
            </p>
            <AttachmentGroup aria-labelledby="sup-files-label" className="mb-3">
              {files.map((file) => (
                <Attachment key={file.id}>
                  <AttachmentMedia>
                    {file.icon === "image" ? (
                      <ImageIcon size={16} aria-hidden="true" />
                    ) : (
                      <FileText size={16} aria-hidden="true" />
                    )}
                  </AttachmentMedia>
                  <AttachmentContent>
                    <AttachmentTitle>{file.title}</AttachmentTitle>
                    <AttachmentDescription>{file.meta}</AttachmentDescription>
                  </AttachmentContent>
                  <AttachmentActions>
                    <AttachmentAction
                      aria-label={`Remove ${file.title}`}
                      onClick={() => setFiles((prev) => prev.filter((item) => item.id !== file.id))}
                    >
                      <X size={14} aria-hidden="true" />
                    </AttachmentAction>
                  </AttachmentActions>
                </Attachment>
              ))}
            </AttachmentGroup>
            <AttachmentTrigger
              onClick={() =>
                setFiles((prev) => [
                  ...prev,
                  {
                    id: `f-${Date.now()}`,
                    title: "console-log.txt",
                    meta: "6 KB",
                    icon: "file",
                  },
                ])
              }
            >
              Add another file
            </AttachmentTrigger>
          </div>

          <Button type="submit" className="align-self-start">
            Submit ticket
          </Button>
        </form>
      )}
    </main>
  );
}
