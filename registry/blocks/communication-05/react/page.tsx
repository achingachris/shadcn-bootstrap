"use client";

import { useState } from "react";
import { Paperclip, Reply } from "lucide-react";

import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

const thread = [
  {
    id: "1",
    from: "Mei Lin",
    initials: "ML",
    time: "Mon 09:12",
    body: "Sharing the Q3 pricing copy for sign-off. Annual discount line is updated and the footnote is gone.",
  },
  {
    id: "2",
    from: "You",
    initials: "YA",
    time: "Mon 10:04",
    body: "Looks good. Can we keep the EU tax note as a tooltip instead of body copy?",
  },
  {
    id: "3",
    from: "Mei Lin",
    initials: "ML",
    time: "Mon 10:22",
    body: "Done. Attached the revised PDF and the source doc.",
  },
];

export default function Page() {
  const [reply, setReply] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "44rem" }}>
      <header className="d-flex flex-wrap align-items-start justify-content-between gap-3">
        <div>
          <div className="d-flex align-items-center gap-2 mb-2">
            <Badge variant="outline">Review</Badge>
            <span className="fg-3 small">3 messages</span>
          </div>
          <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>Sign-off on Q3 pricing copy</h1>
        </div>
        <Button type="button" variant="outline" size="sm">
          <Reply size={14} aria-hidden="true" />
          Reply all
        </Button>
      </header>

      <div className="d-flex flex-column gap-4">
        {thread.map((m, i) => (
          <article key={m.id}>
            {i > 0 ? <Separator className="mb-4" /> : null}
            <div className="d-flex gap-3">
              <Avatar>
                <AvatarFallback>{m.initials}</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-grow-1">
                <div className="d-flex flex-wrap justify-content-between gap-2 mb-2">
                  <p className="mb-0 fw-medium">{m.from}</p>
                  <p className="mb-0 fg-3 small">{m.time}</p>
                </div>
                <p className="mb-0" style={{ lineHeight: 1.6 }}>{m.body}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <AttachmentGroup role="group" aria-label="Attachments" className="d-flex flex-column gap-2">
        <Attachment className="border p-3 d-flex align-items-center gap-3" style={{ borderRadius: "var(--radius)" }}>
          <AttachmentMedia>
            <Paperclip size={16} aria-hidden="true" />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle className="mb-0">Q3-pricing-final.pdf</AttachmentTitle>
            <AttachmentDescription className="fg-3 small mb-0">318 KB</AttachmentDescription>
          </AttachmentContent>
          <Button type="button" size="sm" variant="outline">Download</Button>
        </Attachment>
        <Attachment className="border p-3 d-flex align-items-center gap-3" style={{ borderRadius: "var(--radius)" }}>
          <AttachmentMedia>
            <Paperclip size={16} aria-hidden="true" />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle className="mb-0">pricing-copy.docx</AttachmentTitle>
            <AttachmentDescription className="fg-3 small mb-0">86 KB</AttachmentDescription>
          </AttachmentContent>
          <Button type="button" size="sm" variant="outline">Download</Button>
        </Attachment>
      </AttachmentGroup>

      <section className="border-top pt-4" aria-label="Quick reply">
        {sent ? (
          <p className="mb-0 fw-medium">Reply sent.</p>
        ) : (
          <form
            className="d-flex flex-column gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              if (!reply.trim()) return;
              setSent(true);
            }}
          >
            <label htmlFor="quick-reply" className="fw-medium small">Quick reply</label>
            <Textarea id="quick-reply" rows={3} value={reply} onChange={(e) => setReply(e.target.value)} placeholder="Thanks, approved." />
            <div className="d-flex gap-2">
              <Button type="submit" disabled={!reply.trim()}>Send reply</Button>
              <Button type="button" variant="outline" onClick={() => setReply("")}>Clear</Button>
            </div>
          </form>
        )}
      </section>
    </main>
  );
}
