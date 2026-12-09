"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const tasks = [
  ["Ship invoice export", "Amina O.", "In review"],
  ["Fix timezone on reports", "Samir R.", "Todo"],
  ["Update onboarding copy", "Leila K.", "Done"],
];

function closeDialog(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  import("bootstrap").then(({ Dialog: BsDialog }) => {
    BsDialog.getOrCreateInstance(el).hide();
  });
}

export default function Page() {
  const [title, setTitle] = useState("");
  const [owner, setOwner] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<{ title?: string; owner?: string }>({});
  const [created, setCreated] = useState<string | null>(null);

  function validate() {
    const next: { title?: string; owner?: string } = {};
    if (!title.trim()) next.title = "Add a task title.";
    if (!owner.trim()) next.owner = "Name an owner.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  return (
    <main className="min-vh-100 px-7 py-9">
      <div className="mx-auto" style={{ maxWidth: "48rem" }}>
        <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-6">
          <div>
            <p className="fg-3 small mb-2">Board · Sprint 14</p>
            <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>
              Tasks
            </h1>
          </div>

          <Dialog id="overlay-02-task">
            <DialogTrigger asChild>
              <Button>
                <Plus size={15} aria-hidden="true" />
                New task
              </Button>
            </DialogTrigger>
            <DialogContent style={{ width: "min(100%, 28rem)" }}>
              <DialogHeader>
                <DialogTitle>New task</DialogTitle>
                <DialogDescription>Required fields must be filled before this dialog closes.</DialogDescription>
              </DialogHeader>
              <form
                className="d-flex flex-column gap-4"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (!validate()) return;
                  setCreated(title.trim());
                  setTitle("");
                  setOwner("");
                  setNotes("");
                  setErrors({});
                  closeDialog("overlay-02-task");
                }}
                noValidate
              >
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="task-title">Title</FieldLabel>
                    <Input
                      id="task-title"
                      value={title}
                      onChange={(event) => setTitle(event.target.value)}
                      aria-invalid={Boolean(errors.title) || undefined}
                      placeholder="What needs doing"
                    />
                    <FieldError>{errors.title}</FieldError>
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="task-owner">Owner</FieldLabel>
                    <Input
                      id="task-owner"
                      value={owner}
                      onChange={(event) => setOwner(event.target.value)}
                      aria-invalid={Boolean(errors.owner) || undefined}
                      placeholder="Teammate name"
                    />
                    <FieldError>{errors.owner}</FieldError>
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="task-notes">Notes</FieldLabel>
                    <Textarea id="task-notes" rows={3} value={notes} onChange={(event) => setNotes(event.target.value)} />
                  </Field>
                </FieldGroup>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button type="button" variant="outline">
                      Cancel
                    </Button>
                  </DialogClose>
                  <Button type="submit">Create task</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {created ? (
          <p className="small mb-4 border-start border-3 ps-3" style={{ borderColor: "var(--foreground)" }}>
            Created <span className="fw-medium">{created}</span>. It appears at the top of the list after refresh.
          </p>
        ) : null}

        <ul className="list-unstyled mb-0 border-top">
          {tasks.map(([name, person, status]) => (
            <li key={name} className="border-bottom py-4">
              <Row className="align-items-center" gutter={3}>
                <Col span={12} md={6}>
                  <p className="mb-0 fw-medium">{name}</p>
                </Col>
                <Col span={6} md={3}>
                  <p className="fg-3 small mb-0">{person}</p>
                </Col>
                <Col span={6} md={3}>
                  <p className="small mb-0 md:text-end">{status}</p>
                </Col>
              </Row>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
