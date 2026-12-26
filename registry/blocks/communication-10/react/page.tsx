"use client";

import { useMemo, useState } from "react";
import { MessageSquare, Pin } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Input } from "@/components/ui/input";

const threads = [
  { id: "1", title: "Alpha.2 class rename checklist", tags: ["Bootstrap", "Docs"], replies: 18, activity: "12m", pinned: true, author: "Jon" },
  { id: "2", title: "Should charts keep Recharts out forever?", tags: ["Charts", "RFC"], replies: 42, activity: "1h", pinned: false, author: "Mei" },
  { id: "3", title: "RTL audit for sidebar menus", tags: ["A11y", "CSS"], replies: 9, activity: "3h", pinned: false, author: "Elena" },
  { id: "4", title: "CLI install targets in a monorepo", tags: ["CLI", "React"], replies: 6, activity: "Yesterday", pinned: false, author: "Samir" },
  { id: "5", title: "Empty state copy for notification center", tags: ["UX", "Copy"], replies: 3, activity: "2d", pinned: false, author: "Amina" },
];

const allTags = ["All", "Bootstrap", "Charts", "A11y", "CLI", "UX"];

export default function Page() {
  const [tag, setTag] = useState("All");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    return threads.filter((t) => {
      const tagOk = tag === "All" || t.tags.includes(tag);
      const qOk = !q || t.title.toLowerCase().includes(q.toLowerCase());
      return tagOk && qOk;
    });
  }, [tag, q]);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "48rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">Community</p>
          <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>Forum</h1>
        </div>
        <Button type="button">New thread</Button>
      </header>

      <div className="d-flex flex-column gap-3">
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search threads" aria-label="Search threads" />
        <div className="d-flex flex-wrap gap-2" role="group" aria-label="Filter by tag">
          {allTags.map((t) => (
            <Chip key={t} pressed={tag === t} onPressedChange={() => setTag(t)}>
              {t}
            </Chip>
          ))}
        </div>
      </div>

      <ul className="list-unstyled mb-0 border-top">
        {list.length === 0 ? (
          <li className="py-5 text-center fg-3">No threads match. Try another tag.</li>
        ) : (
          list.map((t) => (
            <li key={t.id} className="border-bottom py-3">
              <a href="#" className="text-decoration-none fg-body d-flex flex-column gap-2">
                <div className="d-flex align-items-start justify-content-between gap-3">
                  <div className="d-flex align-items-center gap-2 min-w-0">
                    {t.pinned ? <Pin size={14} className="fg-3 flex-shrink-0" aria-label="Pinned" /> : null}
                    <span className="fw-medium text-truncate">{t.title}</span>
                  </div>
                  <span className="fg-3 small flex-shrink-0 d-flex align-items-center gap-1">
                    <MessageSquare size={14} aria-hidden="true" />
                    {t.replies}
                  </span>
                </div>
                <div className="d-flex flex-wrap align-items-center gap-2">
                  {t.tags.map((tagName) => (
                    <Badge key={tagName} variant="outline">{tagName}</Badge>
                  ))}
                  <span className="fg-3 small ms-auto">{t.author} · {t.activity}</span>
                </div>
              </a>
            </li>
          ))
        )}
      </ul>
    </main>
  );
}
