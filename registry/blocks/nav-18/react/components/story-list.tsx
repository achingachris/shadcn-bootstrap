"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";

const stories = [
  "How Northwind shipped a redesign in six weeks",
  "A quieter way to write release notes",
  "What we changed in billing",
  "Interview with the support team",
  "The checklist we use before a launch",
  "Notes from the Lagos offsite",
  "Why the homepage lost its carousel",
  "A short guide to workspace roles",
];

export function StoryList() {
  const [count, setCount] = React.useState(3);
  const done = count >= stories.length;

  return (
    <main className="d-flex min-vh-100 flex-column gap-4 p-7">
      <div>
        <h1 className="h3 mb-2">Journal</h1>
        <p className="fg-3 mb-0">Showing {Math.min(count, stories.length)} of {stories.length}.</p>
      </div>
      <ul className="list-unstyled d-grid gap-3 mb-0" style={{ maxWidth: "36rem" }}>
        {stories.slice(0, count).map((title) => (
          <li key={title} className="rounded-6 border p-4">
            <h2 className="h6 mb-1">{title}</h2>
            <p className="fg-3 mb-0">A short note, long enough to scan and short enough to skip.</p>
          </li>
        ))}
      </ul>
      <div>
        <Button variant={done ? "outline" : "default"} disabled={done} onClick={() => setCount((value) => Math.min(stories.length, value + 3))}>
          {done ? "You're all caught up" : "Load more"}
        </Button>
      </div>
    </main>
  );
}
