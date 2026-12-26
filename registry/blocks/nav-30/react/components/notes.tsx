"use client";

import * as React from "react";
import { FileText, Plus, UserPlus } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const starters = ["Ship the navbar", "Review the sidebar"];

export function Notes() {
  const [notes, setNotes] = React.useState(starters);

  function add(title: string) {
    setNotes((current) => [title, ...current]);
  }

  return (
    <main className="d-flex min-vh-100 flex-column gap-4 p-7">
      <div>
        <h1 className="h3 mb-2">Notes</h1>
        <p className="fg-3 mb-0" style={{ maxWidth: "36rem" }}>
          The button stays at the corner. It opens the things you can create from here.
        </p>
      </div>
      <ul className="list-unstyled d-grid gap-2 mb-0" style={{ maxWidth: "28rem" }}>
        {notes.map((note, index) => (
          <li key={`${note}-${index}`} className="rounded-6 border px-4 py-3">{note}</li>
        ))}
      </ul>
      <div className="position-fixed end-0 bottom-0 m-4 z-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild data-bs-placement="top-end" data-bs-offset="0,8">
            <Button size="icon-lg" className="rounded-circle shadow-sm" aria-label="Create">
              <Plus />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={() => add("New note")}>
              <FileText />
              New note
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => add("Invite a teammate")}>
              <UserPlus />
              Invite a teammate
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </main>
  );
}
