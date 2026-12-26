"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Link2 } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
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
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const people = [
  { id: "1", name: "Mei Lin", initials: "ML" },
  { id: "2", name: "Samir Rahman", initials: "SR" },
  { id: "3", name: "Jon Park", initials: "JP" },
  { id: "4", name: "Amina Kariuki", initials: "AK" },
];

export default function Page() {
  const [selected, setSelected] = useState<string[]>(["1"]);
  const [copied, setCopied] = useState(false);
  const [query, setQuery] = useState("");
  const content = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    let canceled = false;
    import("bootstrap").then(({ Dialog: BootstrapDialog }) => {
      if (!canceled && content.current && !content.current.open) {
        void BootstrapDialog.getOrCreateInstance(content.current).show();
      }
    });
    return () => {
      canceled = true;
    };
  }, []);

  const link = "https://app.example.com/invite/northwind-q3";

  return (
    <main className="p-4 md:p-7 d-flex justify-content-center">
      <h1 className="visually-hidden">Share project</h1>
      <Dialog>
        <DialogTrigger asChild>
          <Button type="button">Share project</Button>
        </DialogTrigger>
        <DialogContent ref={content} style={{ width: "min(100%, 28rem)" }}>
          <DialogHeader>
            <DialogTitle>Share and invite</DialogTitle>
            <DialogDescription>Copy a link or pick people to invite.</DialogDescription>
          </DialogHeader>

          <div className="d-flex flex-column gap-4">
            <Field>
              <FieldLabel htmlFor="share-link">Invite link</FieldLabel>
              <div className="d-flex gap-2">
                <div className="position-relative flex-grow-1">
                  <Link2 size={14} className="position-absolute top-50 translate-middle-y ms-3 fg-3" aria-hidden="true" />
                  <Input id="share-link" readOnly value={link} style={{ paddingInlineStart: "2.25rem" }} />
                </div>
                <Button
                  type="button"
                  variant="outline"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(link);
                    } catch {
                      // demo fallback
                    }
                    setCopied(true);
                    window.setTimeout(() => setCopied(false), 1500);
                  }}
                >
                  {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                  {copied ? "Copied" : "Copy"}
                </Button>
              </div>
            </Field>

            <Field>
              <FieldLabel htmlFor="people-filter">People</FieldLabel>
              <Input id="people-filter" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filter by name" className="mb-2" />
              <ul className="list-unstyled mb-0 border" style={{ borderRadius: "var(--radius)", maxHeight: "12rem", overflow: "auto" }}>
                {people
                  .filter((p) => !query || p.name.toLowerCase().includes(query.toLowerCase()))
                  .map((p) => {
                    const on = selected.includes(p.id);
                    return (
                      <li key={p.id} className="border-bottom px-3 py-2">
                        <label className="d-flex align-items-center gap-3 mb-0" style={{ cursor: "pointer" }}>
                          <Checkbox
                            checked={on}
                            onCheckedChange={(checked) => {
                              setSelected((prev) => (checked ? [...prev, p.id] : prev.filter((id) => id !== p.id)));
                            }}
                            aria-label={`Invite ${p.name}`}
                          />
                          <Avatar><AvatarFallback>{p.initials}</AvatarFallback></Avatar>
                          <span>{p.name}</span>
                        </label>
                      </li>
                    );
                  })}
              </ul>
            </Field>
          </div>

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="button" disabled={selected.length === 0}>
              Invite {selected.length}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  );
}
