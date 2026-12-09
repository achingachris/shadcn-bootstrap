"use client";

import { useState } from "react";
import { Send } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const seed = [
  { id: "c1", author: "Amara Osei", initials: "AO", time: "12m ago", text: "Verified contrast on both light and dark themes. Ready to merge after CI passes." },
  { id: "c2", author: "Noah Kim", initials: "NK", time: "5m ago", text: "Trimmed 2px off the compact table row height so 12 rows fit without scrolling on 1440px." },
];

export default function Page() {
  const [comments, setComments] = useState(seed);
  const [draft, setDraft] = useState("");

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setComments((prev) => [...prev, { id: `c-${Date.now()}`, author: "You", initials: "YO", time: "Just now", text }]);
    setDraft("");
  };

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "46rem" }}>
      <header className="border-bottom pb-3">
        <p className="fg-3 small mb-1">PR #482 · Token bridge</p>
        <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
          Activity feed
        </h1>
      </header>

      <ol className="list-unstyled mb-0 d-flex flex-column gap-4">
        {comments.map((comment) => (
          <li key={comment.id} className="d-flex gap-3">
            <Avatar>
              <AvatarFallback>{comment.initials}</AvatarFallback>
            </Avatar>
            <div className="flex-fill border p-3" style={{ borderRadius: "var(--radius)" }}>
              <div className="d-flex align-items-center justify-content-between gap-2 mb-1 small">
                <span className="fw-medium">{comment.author}</span>
                <span className="fg-3">{comment.time}</span>
              </div>
              <p className="small mb-0" style={{ lineHeight: 1.55 }}>
                {comment.text}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <form onSubmit={submit} className="border-top pt-4 d-flex flex-column gap-2">
        <Textarea
          rows={3}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add a comment to this review..."
          aria-label="Add a comment"
        />
        <div className="d-flex justify-content-end">
          <Button type="submit" size="sm">
            <Send size={13} aria-hidden="true" />
            Post comment
          </Button>
        </div>
      </form>
    </main>
  );
}
