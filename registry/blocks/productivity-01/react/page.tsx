"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

type Priority = "High" | "Medium" | "Low";

interface Task {
  id: string;
  title: string;
  section: string;
  priority: Priority;
  done: boolean;
}

const seed: Task[] = [
  { id: "t1", title: "Ship registry manifests for blocks", section: "Today", priority: "High", done: false },
  { id: "t2", title: "Review dark mode on timesheet grid", section: "Today", priority: "Medium", done: false },
  { id: "t3", title: "Draft incident status template", section: "Today", priority: "Low", done: true },
  { id: "t4", title: "Sync calendar booking copy with design", section: "This week", priority: "High", done: false },
  { id: "t5", title: "Audit SQL console empty state", section: "This week", priority: "Medium", done: false },
  { id: "t6", title: "Archive completed sprint notes", section: "Later", priority: "Low", done: false },
];

const sections = ["Today", "This week", "Later"];

export default function Page() {
  const [tasks, setTasks] = useState(seed);
  const [draft, setDraft] = useState("");
  const [section, setSection] = useState("Today");

  const addTask = (event: React.FormEvent) => {
    event.preventDefault();
    const title = draft.trim();
    if (!title) return;
    setTasks((prev) => [
      { id: `t${Date.now()}`, title, section, priority: "Medium", done: false },
      ...prev,
    ]);
    setDraft("");
  };

  const toggle = (id: string) => {
    setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));
  };

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "42rem" }}>
      <header className="d-flex flex-column gap-3">
        <div>
          <p className="fg-3 small mb-1">Workspace</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Tasks
          </h1>
        </div>
        <form onSubmit={addTask} className="d-flex flex-wrap gap-2">
          <Input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Add a task..."
            aria-label="New task title"
            className="flex-grow-1"
            style={{ minWidth: "12rem" }}
          />
          <NativeSelect
            value={section}
            onChange={(e) => setSection(e.target.value)}
            aria-label="Section"
            style={{ width: "8.5rem" }}
          >
            {sections.map((s) => (
              <NativeSelectOption key={s} value={s}>
                {s}
              </NativeSelectOption>
            ))}
          </NativeSelect>
          <Button type="submit" size="sm">
            <Plus size={14} aria-hidden="true" />
            Add
          </Button>
        </form>
      </header>

      {sections.map((name) => {
        const items = tasks.filter((t) => t.section === name);
        return (
          <section key={name} className="d-flex flex-column gap-2">
            <div className="d-flex align-items-center justify-content-between border-bottom pb-2">
              <h2 className="h6 mb-0">{name}</h2>
              <span className="fg-3 small">{items.filter((t) => !t.done).length} open</span>
            </div>
            {items.length === 0 ? (
              <p className="fg-3 small mb-0 py-3">No tasks in this section.</p>
            ) : (
              <ul className="list-unstyled mb-0 d-flex flex-column">
                {items.map((task) => (
                  <li key={task.id} className="d-flex align-items-center gap-3 py-3 border-bottom">
                    <Checkbox
                      checked={task.done}
                      onCheckedChange={() => toggle(task.id)}
                      aria-label={`Mark ${task.title} ${task.done ? "incomplete" : "complete"}`}
                    />
                    <span className={`flex-grow-1 small ${task.done ? "fg-3 text-decoration-line-through" : "fw-medium"}`}>
                      {task.title}
                    </span>
                    <Badge variant="outline">{task.priority}</Badge>
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
    </main>
  );
}
