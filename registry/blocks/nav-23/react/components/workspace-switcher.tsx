"use client";

import * as React from "react";
import { ChevronsUpDown, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const workspaces = [
  { id: "acme", name: "Acme", plan: "Pro" },
  { id: "northwind", name: "Northwind", plan: "Free" },
  { id: "globex", name: "Globex", plan: "Enterprise" },
];

export function WorkspaceSwitcher() {
  const [current, setCurrent] = React.useState(workspaces[0].id);
  const workspace = workspaces.find((item) => item.id === current) ?? workspaces[0];

  return (
    <div className="d-flex min-vh-100 flex-column">
      <header className="d-flex align-items-center gap-3 border-bottom px-4" style={{ height: "3.5rem" }}>
        <DropdownMenu>
          <DropdownMenuTrigger asChild data-bs-placement="bottom-start" data-bs-offset="0,8">
            <Button variant="ghost" className="gap-2 px-2">
              <span className="d-flex align-items-center justify-content-center rounded-4 fw-medium" style={{ width: "1.5rem", height: "1.5rem", background: "var(--muted)" }}>
                {workspace.name.slice(0, 1)}
              </span>
              {workspace.name}
              <ChevronsUpDown />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent style={{ width: "16rem" }}>
            <DropdownMenuLabel>Workspaces</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuRadioGroup value={current} onValueChange={setCurrent}>
              {workspaces.map((item) => (
                <DropdownMenuRadioItem key={item.id} value={item.id}>
                  <span className="d-flex flex-column align-items-start">
                    <span>{item.name}</span>
                    <span className="fg-3 fs-xs">{item.plan}</span>
                  </span>
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <Plus />
              Create workspace
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </header>
      <main className="p-7">
        <h1 className="h3 mb-2">{workspace.name}</h1>
        <p className="fg-3 mb-0" style={{ maxWidth: "36rem" }}>
          The check marks the workspace you are in. Creating one is a separate action under the list.
        </p>
      </main>
    </div>
  );
}
