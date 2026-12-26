"use client";

import { useState } from "react";
import { Search } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

import styles from "./page.module.css";

const threads = [
  { id: "t1", name: "Design critique", initials: "DC", preview: "Ship the cover variants before Friday.", time: "2m", unread: 2, online: true },
  { id: "t2", name: "Mei Lin", initials: "ML", preview: "Attached the pricing sheet.", time: "18m", unread: 0, online: true },
  { id: "t3", name: "Release notes", initials: "RN", preview: "Can we keep the changelog short?", time: "1h", unread: 0, online: false },
  { id: "t4", name: "Samir Rahman", initials: "SR", preview: "Staging is green on EU.", time: "Yesterday", unread: 1, online: false },
];

const messages = [
  { id: "m1", from: "them", text: "Cover A reads cleaner in dark mode. Can we keep that?", time: "10:02" },
  { id: "m2", from: "me", text: "Yes. I will drop B and keep the monochrome lockup.", time: "10:04" },
  { id: "m3", from: "them", text: "Ship the cover variants before Friday.", time: "10:05" },
];

export default function Page() {
  const [activeId, setActiveId] = useState("t1");
  const [query, setQuery] = useState("");
  const active = threads.find((t) => t.id === activeId) ?? threads[0];
  const filtered = threads.filter((t) => t.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <main className="p-4 md:p-7">
      <div className={styles.layout}>
        <aside className={styles.list} aria-label="Conversations">
          <div className="p-3 d-flex flex-column gap-3">
            <div className="d-flex align-items-center justify-content-between">
              <h1 className="h6 mb-0">Messages</h1>
              <Badge variant="outline">{threads.filter((t) => t.unread).length} new</Badge>
            </div>
            <div className="position-relative">
              <Search size={14} className="position-absolute top-50 translate-middle-y ms-3 fg-3" aria-hidden="true" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search threads"
                aria-label="Search threads"
                className="ps-9"
                style={{ paddingInlineStart: "2.25rem" }}
              />
            </div>
          </div>
          <ScrollArea style={{ height: "24rem" }}>
            <ul className="list-unstyled mb-0">
              {filtered.map((t) => (
                <li key={t.id}>
                  <button
                    type="button"
                    aria-current={t.id === activeId ? "true" : undefined}
                    data-active={t.id === activeId}
                    className={`w-100 text-start border-0 p-3 d-flex gap-3 ${styles.threadBtn}`}
                    style={{ background: "transparent", color: "var(--foreground)", cursor: "pointer" }}
                    onClick={() => setActiveId(t.id)}
                  >
                    <Avatar>
                      <AvatarFallback>{t.initials}</AvatarFallback>
                    </Avatar>
                    <span className="min-w-0 flex-grow-1">
                      <span className="d-flex justify-content-between gap-2">
                        <span className="fw-medium small text-truncate">{t.name}</span>
                        <span className="fg-3" style={{ fontSize: "0.75rem" }}>{t.time}</span>
                      </span>
                      <span className="d-flex justify-content-between gap-2 mt-1">
                        <span className="fg-3 text-truncate" style={{ fontSize: "0.8rem" }}>{t.preview}</span>
                        {t.unread > 0 ? <Badge>{t.unread}</Badge> : null}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </ScrollArea>
        </aside>

        <section className="d-flex flex-column min-w-0" aria-label={`Conversation with ${active.name}`}>
          <header className="px-4 py-3 d-flex align-items-center justify-content-between border-bottom">
            <div className="d-flex align-items-center gap-3">
              <Avatar>
                <AvatarFallback>{active.initials}</AvatarFallback>
              </Avatar>
              <div>
                <p className="mb-0 fw-medium">{active.name}</p>
                <p className="mb-0 fg-3 small">{active.online ? "Online" : "Away"}</p>
              </div>
            </div>
            <Button type="button" variant="outline" size="sm">Details</Button>
          </header>
          <div className="flex-grow-1 p-4 d-flex flex-column gap-3">
            {messages.map((m) => (
              <div key={m.id} className={`d-flex ${m.from === "me" ? "justify-content-end" : "justify-content-start"}`}>
                <div
                  className="px-3 py-2"
                  style={{
                    maxWidth: "28rem",
                    borderRadius: "var(--radius)",
                    background: m.from === "me" ? "var(--foreground)" : "var(--muted)",
                    color: m.from === "me" ? "var(--background)" : "var(--foreground)",
                  }}
                >
                  <p className="mb-1 small" style={{ color: "inherit", lineHeight: 1.5 }}>{m.text}</p>
                  <p className="mb-0" style={{ fontSize: "0.7rem", opacity: 0.7, color: "inherit" }}>{m.time}</p>
                </div>
              </div>
            ))}
          </div>
          <Separator />
          <form
            className="p-3 d-flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            <Input aria-label="Message" placeholder="Write a message" className="flex-grow-1" />
            <Button type="submit">Send</Button>
          </form>
        </section>
      </div>
    </main>
  );
}
