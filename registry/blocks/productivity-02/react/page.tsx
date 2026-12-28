"use client";

import { useState } from "react";
import { ArrowLeft, Plus } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

interface Subtask {
  id: string;
  title: string;
  done: boolean;
}

const activity = [
  { id: "a1", who: "AO", name: "Amara Osei", text: "Moved priority to High", when: "2h ago" },
  { id: "a2", who: "NK", name: "Noah Kim", text: "Added subtask for RTL audit", when: "Yesterday" },
  { id: "a3", who: "PN", name: "Priya Nair", text: "Assigned to Design systems", when: "Mon" },
];

export default function Page() {
  const [title, setTitle] = useState("Ship registry manifests for blocks");
  const [description, setDescription] = useState(
    "Finish the productivity category so every catalog entry has a React page and a valid block manifest.",
  );
  const [status, setStatus] = useState("In progress");
  const [priority, setPriority] = useState("High");
  const [assignee, setAssignee] = useState("Amara Osei");
  const [subtasks, setSubtasks] = useState<Subtask[]>([
    { id: "s1", title: "Write task list block", done: true },
    { id: "s2", title: "Write task detail properties", done: false },
    { id: "s3", title: "Typecheck React pages", done: false },
  ]);
  const [newSubtask, setNewSubtask] = useState("");

  const addSubtask = (event: React.FormEvent) => {
    event.preventDefault();
    const clean = newSubtask.trim();
    if (!clean) return;
    setSubtasks((prev) => [...prev, { id: `s${Date.now()}`, title: clean, done: false }]);
    setNewSubtask("");
  };

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "72rem" }}>
      <h1 className="visually-hidden">Task detail</h1>
      <div className="d-flex align-items-center gap-2">
        <Button type="button" variant="ghost" size="icon" aria-label="Back to tasks">
          <ArrowLeft size={16} aria-hidden="true" />
        </Button>
        <p className="fg-3 small mb-0">Tasks / T-248</p>
      </div>

      <Row className="g-5">
        <Col lg={8} className="d-flex flex-column gap-4">
          <Input
            aria-label="Task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border-0 shadow-none px-0 fw-semibold"
            style={{ fontSize: "clamp(1.5rem, 3vw, 1.875rem)", letterSpacing: "-0.04em" }}
          />
          <Field>
            <FieldLabel htmlFor="task-description">Description</FieldLabel>
            <Textarea
              id="task-description"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </Field>

          <section className="d-flex flex-column gap-3">
            <div className="d-flex align-items-center justify-content-between">
              <h2 className="h6 mb-0">Subtasks</h2>
              <span className="fg-3 small">
                {subtasks.filter((s) => s.done).length}/{subtasks.length}
              </span>
            </div>
            <ul className="list-unstyled mb-0 border" style={{ borderRadius: "var(--radius)" }}>
              {subtasks.map((sub, idx) => (
                <li key={sub.id} className={`d-flex align-items-center gap-3 p-3 ${idx > 0 ? "border-top" : ""}`}>
                  <Checkbox
                    checked={sub.done}
                    onCheckedChange={() =>
                      setSubtasks((prev) => prev.map((s) => (s.id === sub.id ? { ...s, done: !s.done } : s)))
                    }
                    aria-label={sub.title}
                  />
                  <span className={`small ${sub.done ? "fg-3 text-decoration-line-through" : ""}`}>{sub.title}</span>
                </li>
              ))}
            </ul>
            <form onSubmit={addSubtask} className="d-flex gap-2">
              <Input
                value={newSubtask}
                onChange={(e) => setNewSubtask(e.target.value)}
                placeholder="Add a subtask..."
                aria-label="New subtask"
              />
              <Button type="submit" size="sm" variant="outline">
                <Plus size={14} aria-hidden="true" />
                Add
              </Button>
            </form>
          </section>

          <section className="d-flex flex-column gap-3">
            <h2 className="h6 mb-0">Activity</h2>
            <ul className="list-unstyled mb-0 d-flex flex-column gap-3">
              {activity.map((item) => (
                <li key={item.id} className="d-flex gap-3">
                  <Avatar size="sm">
                    <AvatarFallback>{item.who}</AvatarFallback>
                  </Avatar>
                  <div className="flex-grow-1">
                    <p className="small mb-0">
                      <span className="fw-medium">{item.name}</span>{" "}
                      <span className="fg-3">{item.text}</span>
                    </p>
                    <p className="fg-3 mb-0" style={{ fontSize: "0.75rem" }}>
                      {item.when}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </Col>

        <Col lg={4}>
          <aside className="border p-4 d-flex flex-column gap-4" style={{ borderRadius: "var(--radius)" }}>
            <h2 className="h6 mb-0">Properties</h2>
            <Field>
              <FieldLabel htmlFor="task-status">Status</FieldLabel>
              <NativeSelect
                id="task-status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <NativeSelectOption>Backlog</NativeSelectOption>
                <NativeSelectOption>In progress</NativeSelectOption>
                <NativeSelectOption>Review</NativeSelectOption>
                <NativeSelectOption>Done</NativeSelectOption>
              </NativeSelect>
            </Field>
            <Field>
              <FieldLabel htmlFor="task-priority">Priority</FieldLabel>
              <NativeSelect
                id="task-priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <NativeSelectOption>High</NativeSelectOption>
                <NativeSelectOption>Medium</NativeSelectOption>
                <NativeSelectOption>Low</NativeSelectOption>
              </NativeSelect>
            </Field>
            <Field>
              <FieldLabel htmlFor="task-assignee">Assignee</FieldLabel>
              <Input id="task-assignee" value={assignee} onChange={(e) => setAssignee(e.target.value)} />
            </Field>
            <Separator />
            <div className="d-flex flex-wrap gap-2">
              <Badge variant="outline">Design systems</Badge>
              <Badge variant="outline">Blocks</Badge>
            </div>
          </aside>
        </Col>
      </Row>
    </main>
  );
}
