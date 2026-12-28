"use client";

import { useMemo, useState } from "react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Chip } from "@/components/ui/chip";

type Note = {
  id: string;
  group: "Today" | "Yesterday" | "Earlier";
  name: string;
  initials: string;
  text: string;
  type: "mention" | "message" | "system";
  unread: boolean;
};

const seed: Note[] = [
  { id: "1", group: "Today", name: "Mei Lin", initials: "ML", text: "mentioned you in Pricing copy", type: "mention", unread: true },
  { id: "2", group: "Today", name: "Design critique", initials: "DC", text: "sent a new message", type: "message", unread: true },
  { id: "3", group: "Yesterday", name: "System", initials: "SY", text: "Weekly digest is ready", type: "system", unread: false },
  { id: "4", group: "Yesterday", name: "Elena Voss", initials: "EV", text: "mentioned you in Cover review", type: "mention", unread: true },
  { id: "5", group: "Earlier", name: "Samir Rahman", initials: "SR", text: "accepted your invite", type: "message", unread: false },
  { id: "6", group: "Earlier", name: "System", initials: "SY", text: "Security alert: new login", type: "system", unread: false },
];

const filters = ["all", "unread", "mention", "message", "system"] as const;

const slug = (text: string) => text.toLowerCase().replace(/\W+/g, "-");

export default function Page() {
  const [items, setItems] = useState(seed);
  const [filter, setFilter] = useState<(typeof filters)[number]>("all");
  const [selected, setSelected] = useState<string[]>([]);

  const visible = useMemo(() => {
    return items.filter((n) => {
      if (filter === "all") return true;
      if (filter === "unread") return n.unread;
      return n.type === filter;
    });
  }, [items, filter]);

  const groups = useMemo(() => {
    const order: Note["group"][] = ["Today", "Yesterday", "Earlier"];
    return order
      .map((g) => ({ name: g, items: visible.filter((n) => n.group === g) }))
      .filter((g) => g.items.length > 0);
  }, [visible]);

  const toggleAllVisible = (checked: boolean) => {
    const ids = visible.map((n) => n.id);
    setSelected((prev) => (checked ? Array.from(new Set([...prev, ...ids])) : prev.filter((id) => !ids.includes(id))));
  };

  const bulkRead = () => {
    setItems((prev) => prev.map((n) => (selected.includes(n.id) ? { ...n, unread: false } : n)));
    setSelected([]);
  };

  const bulkDelete = () => {
    setItems((prev) => prev.filter((n) => !selected.includes(n.id)));
    setSelected([]);
  };

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "44rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">Inbox</p>
          <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>Notification center</h1>
        </div>
        <Badge variant="outline">{items.filter((i) => i.unread).length} unread</Badge>
      </header>

      <div className="d-flex flex-wrap gap-2" role="group" aria-label="Filter notifications">
        {filters.map((f) => (
          <Chip key={f} pressed={filter === f} onPressedChange={() => setFilter(f)} className="text-capitalize">
            {f}
          </Chip>
        ))}
      </div>

      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 border p-2" style={{ borderRadius: "var(--radius)" }}>
        <label className="d-flex align-items-center gap-2 mb-0 px-1">
          <Checkbox
            checked={visible.length > 0 && visible.every((n) => selected.includes(n.id))}
            onCheckedChange={(c) => toggleAllVisible(!!c)}
            aria-label="Select all visible"
          />
          <span className="small">Select all</span>
        </label>
        <div className="d-flex gap-2">
          <Button type="button" size="sm" variant="outline" disabled={selected.length === 0} onClick={bulkRead}>
            Mark read
          </Button>
          <Button type="button" size="sm" variant="outline" disabled={selected.length === 0} onClick={bulkDelete}>
            Delete
          </Button>
        </div>
      </div>

      {groups.length === 0 ? (
        <p className="fg-3 text-center py-5 mb-0">No notifications in this filter.</p>
      ) : (
        groups.map((g) => (
          <section key={g.name} aria-labelledby={`group-${slug(g.name)}`}>
            <h2 id={`group-${slug(g.name)}`} className="h6 fg-3 mb-2">{g.name}</h2>
            <ul className="list-unstyled mb-0 border-top">
              {g.items.map((n) => (
                <li key={n.id} className="border-bottom py-3 d-flex align-items-start gap-3">
                  <Checkbox
                    checked={selected.includes(n.id)}
                    onCheckedChange={(c) =>
                      setSelected((prev) => (c ? [...prev, n.id] : prev.filter((id) => id !== n.id)))
                    }
                    aria-label={`Select notification from ${n.name}`}
                    className="mt-2"
                  />
                  <Avatar><AvatarFallback>{n.initials}</AvatarFallback></Avatar>
                  <button
                    type="button"
                    className="border-0 bg-transparent text-start flex-grow-1 p-0"
                    style={{ color: "var(--foreground)", cursor: "pointer" }}
                    onClick={() => setItems((prev) => prev.map((x) => (x.id === n.id ? { ...x, unread: false } : x)))}
                  >
                    <span className="d-flex align-items-center gap-2 mb-1">
                      <span className="fw-medium">{n.name}</span>
                      {n.unread ? <Badge>New</Badge> : null}
                      <Badge variant="outline" className="text-capitalize">{n.type}</Badge>
                    </span>
                    <span className="d-block">{n.text}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </main>
  );
}
