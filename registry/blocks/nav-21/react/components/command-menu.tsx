"use client";

import * as React from "react";
import { BookOpen, CreditCard, FolderPlus, Inbox, LayoutDashboard, Search, Settings, Sun, UserPlus, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { Kbd } from "@/components/ui/kbd";

const groups = [
  {
    heading: "Go to",
    items: [
      { title: "Dashboard", icon: LayoutDashboard, shortcut: "G D" },
      { title: "Inbox", icon: Inbox, shortcut: "G I" },
      { title: "Customers", icon: Users },
      { title: "Billing", icon: CreditCard, shortcut: "G B" },
      { title: "Settings", icon: Settings, shortcut: "G S" },
    ],
  },
  {
    heading: "Actions",
    items: [
      { title: "Invite a teammate", icon: UserPlus },
      { title: "Create a project", icon: FolderPlus },
      { title: "Toggle theme", icon: Sun },
    ],
  },
  {
    heading: "Docs",
    items: [
      { title: "Getting started", icon: BookOpen },
      { title: "Components", icon: BookOpen },
    ],
  },
];

export function CommandMenu() {
  const [query, setQuery] = React.useState("");
  const needle = query.trim().toLowerCase();
  const visible = groups
    .map((group) => ({ ...group, items: group.items.filter((item) => item.title.toLowerCase().includes(needle)) }))
    .filter((group) => group.items.length > 0);

  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k") return;
      event.preventDefault();
      const dialog = document.getElementById("command-menu");
      void import("bootstrap").then(({ Dialog: DialogApi }) => {
        const instance = DialogApi.getOrCreateInstance("#command-menu");
        if (dialog instanceof HTMLDialogElement && dialog.open) instance.hide();
        else instance.show();
      });
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="d-flex min-vh-100 flex-column">
      <header className="d-flex align-items-center gap-3 border-bottom px-4" style={{ height: "3.5rem" }}>
        <span className="fw-medium">Acme</span>
        <Dialog id="command-menu">
          <DialogTrigger asChild>
            <Button variant="outline" className="ms-auto justify-content-start gap-2 fw-normal" style={{ width: "16rem" }}>
              <Search />
              <span className="fg-3">Search</span>
              <Kbd className="ms-auto">⌘K</Kbd>
            </Button>
          </DialogTrigger>
          <CommandDialog title="Command palette" description="Search pages and actions.">
            <CommandInput placeholder="Type a command or search..." value={query} onChange={(event) => setQuery(event.target.value)} />
            <CommandList>
              {visible.length === 0 && <CommandEmpty>No matches.</CommandEmpty>}
              {visible.map((group, index) => (
                <React.Fragment key={group.heading}>
                  {index > 0 && <CommandSeparator />}
                  <CommandGroup heading={group.heading}>
                    {group.items.map((item) => (
                      <CommandItem key={item.title} data-bs-dismiss="dialog">
                        <item.icon />
                        {item.title}
                        {item.shortcut && <CommandShortcut>{item.shortcut}</CommandShortcut>}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </React.Fragment>
              ))}
            </CommandList>
          </CommandDialog>
        </Dialog>
      </header>
      <main className="d-flex flex-grow-1 flex-column gap-3 p-7">
        <h1 className="h3 mb-0">Dashboard</h1>
        <p className="fg-3 mb-0" style={{ maxWidth: "36rem" }}>
          Press ⌘K, or Ctrl K. The list narrows as you type, and choosing a command closes the palette.
        </p>
      </main>
    </div>
  );
}
