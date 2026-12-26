"use client";

import { useMemo, useState } from "react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

type Comment = {
  id: string;
  author: string;
  initials: string;
  body: string;
  time: string;
  createdAt: number;
  replies?: Comment[];
};

const seed: Comment[] = [
  {
    id: "c1",
    author: "Elena Voss",
    initials: "EV",
    body: "The hierarchy on the first viewport is clearer after dropping the stat strip.",
    time: "2h",
    createdAt: 1,
    replies: [
      {
        id: "c1a",
        author: "Jon Park",
        initials: "JP",
        body: "Agreed. Should we keep the motion on the CTA only?",
        time: "1h",
        createdAt: 2,
      },
    ],
  },
  {
    id: "c2",
    author: "Mei Lin",
    initials: "ML",
    body: "Dark mode contrast on the inverted band needs a pass.",
    time: "45m",
    createdAt: 3,
  },
];

export default function Page() {
  const [sort, setSort] = useState<"newest" | "oldest">("newest");
  const [comments, setComments] = useState(seed);
  const [draft, setDraft] = useState("");
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [replyDraft, setReplyDraft] = useState("");

  const ordered = useMemo(() => {
    const copy = [...comments];
    copy.sort((a, b) => (sort === "newest" ? b.createdAt - a.createdAt : a.createdAt - b.createdAt));
    return copy;
  }, [comments, sort]);

  const count = comments.reduce((total, c) => total + 1 + (c.replies?.length ?? 0), 0);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "40rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">{count} comments</p>
          <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>Discussion</h1>
        </div>
        <div className="d-flex gap-2" role="group" aria-label="Sort comments">
          <Button type="button" size="sm" variant={sort === "newest" ? "default" : "outline"} aria-pressed={sort === "newest"} onClick={() => setSort("newest")}>Newest</Button>
          <Button type="button" size="sm" variant={sort === "oldest" ? "default" : "outline"} aria-pressed={sort === "oldest"} onClick={() => setSort("oldest")}>Oldest</Button>
        </div>
      </header>

      <form
        className="d-flex flex-column gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (!draft.trim()) return;
          setComments((prev) => [
            { id: `c${Date.now()}`, author: "You", initials: "YA", body: draft.trim(), time: "now", createdAt: Date.now() },
            ...prev,
          ]);
          setDraft("");
        }}
      >
        <label htmlFor="new-comment" className="small fw-medium">Add a comment</label>
        <Textarea id="new-comment" rows={3} value={draft} onChange={(e) => setDraft(e.target.value)} />
        <Button type="submit" className="align-self-start" disabled={!draft.trim()}>Post</Button>
      </form>

      <Separator />

      <ul className="list-unstyled d-flex flex-column gap-4 mb-0">
        {ordered.map((c) => (
          <li key={c.id}>
            <div className="d-flex gap-3">
              <Avatar><AvatarFallback>{c.initials}</AvatarFallback></Avatar>
              <div className="min-w-0 flex-grow-1">
                <div className="d-flex gap-2 align-items-baseline mb-1">
                  <span className="fw-medium">{c.author}</span>
                  <span className="fg-3 small">{c.time}</span>
                </div>
                <p className="mb-2" style={{ lineHeight: 1.55 }}>{c.body}</p>
                <Button type="button" variant="ghost" size="sm" onClick={() => setReplyTo(c.id)}>Reply</Button>
                {replyTo === c.id ? (
                  <form
                    className="mt-2 d-flex flex-column gap-2"
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!replyDraft.trim()) return;
                      setComments((prev) =>
                        prev.map((item) =>
                          item.id === c.id
                            ? {
                                ...item,
                                replies: [
                                  ...(item.replies ?? []),
                                  { id: `r${Date.now()}`, author: "You", initials: "YA", body: replyDraft.trim(), time: "now", createdAt: Date.now() },
                                ],
                              }
                            : item,
                        ),
                      );
                      setReplyDraft("");
                      setReplyTo(null);
                    }}
                  >
                    <label htmlFor={`reply-${c.id}`} className="visually-hidden">Reply to {c.author}</label>
                    <Textarea id={`reply-${c.id}`} rows={2} value={replyDraft} onChange={(e) => setReplyDraft(e.target.value)} />
                    <div className="d-flex gap-2">
                      <Button type="submit" size="sm" disabled={!replyDraft.trim()}>Reply</Button>
                      <Button type="button" size="sm" variant="ghost" onClick={() => setReplyTo(null)}>Cancel</Button>
                    </div>
                  </form>
                ) : null}
                {c.replies?.length ? (
                  <ul className="list-unstyled mt-3 ms-3 ps-3 border-start d-flex flex-column gap-3 mb-0">
                    {c.replies.map((r) => (
                      <li key={r.id} className="d-flex gap-3">
                        <Avatar><AvatarFallback>{r.initials}</AvatarFallback></Avatar>
                        <div>
                          <div className="d-flex gap-2 align-items-baseline mb-1">
                            <span className="fw-medium">{r.author}</span>
                            <span className="fg-3 small">{r.time}</span>
                          </div>
                          <p className="mb-0" style={{ lineHeight: 1.55 }}>{r.body}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
