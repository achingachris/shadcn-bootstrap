"use client";

import { useState } from "react";
import { Paperclip, Send, Smile, X } from "lucide-react";

import {
  Attachment,
  AttachmentContent,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Field, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

const emoji = ["👍", "🎉", "👀", "✅", "🙌"];

export default function Page() {
  const [text, setText] = useState("");
  const [files, setFiles] = useState([
    { id: "a1", name: "brief.pdf", size: "240 KB" },
  ]);
  const [showEmoji, setShowEmoji] = useState(false);

  return (
    <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "36rem" }}>
      <header className="mb-4">
        <p className="fg-3 small mb-1">Composer</p>
        <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>Chat input</h1>
      </header>

      <form
        className="border p-3 d-flex flex-column gap-3"
        style={{ borderRadius: "var(--radius)" }}
        onSubmit={(e) => {
          e.preventDefault();
          setText("");
          setFiles([]);
        }}
      >
        {files.length > 0 ? (
          <AttachmentGroup role="group" aria-label="Attachments" className="d-flex gap-2 flex-wrap">
            {files.map((f) => (
              <Attachment key={f.id} size="sm" className="border px-2 py-1 d-flex align-items-center gap-2" style={{ borderRadius: "var(--radius)" }}>
                <AttachmentMedia>
                  <Paperclip size={14} aria-hidden="true" />
                </AttachmentMedia>
                <AttachmentContent>
                  <AttachmentTitle className="small mb-0">{f.name}</AttachmentTitle>
                  <span className="fg-3" style={{ fontSize: "0.7rem" }}>{f.size}</span>
                </AttachmentContent>
                <Button
                  type="button"
                  size="icon-sm"
                  variant="ghost"
                  aria-label={`Remove ${f.name}`}
                  onClick={() => setFiles((prev) => prev.filter((x) => x.id !== f.id))}
                >
                  <X size={14} />
                </Button>
              </Attachment>
            ))}
          </AttachmentGroup>
        ) : null}

        <Field>
          <FieldLabel htmlFor="chat-message">Message</FieldLabel>
          <Textarea
            id="chat-message"
            rows={3}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write a reply. Shift+Enter for a new line."
            onKeyDown={(e) => {
              if (e.key !== "Enter" || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;
              if (e.nativeEvent.isComposing || e.keyCode === 229) return;
              e.preventDefault();
              if (!e.repeat) (e.currentTarget.form as HTMLFormElement | null)?.requestSubmit();
            }}
          />
        </Field>

        {showEmoji ? (
          <div className="d-flex gap-2" role="listbox" aria-label="Emoji">
            {emoji.map((e) => (
              <Button
                key={e}
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setText((t) => t + e);
                  setShowEmoji(false);
                }}
              >
                <span aria-hidden="true">{e}</span>
                <span className="visually-hidden">Insert {e}</span>
              </Button>
            ))}
          </div>
        ) : null}

        <div className="d-flex align-items-center justify-content-between gap-2">
          <ButtonGroup aria-label="Add to message">
            <Button
              type="button"
              variant="outline"
              size="sm"
              aria-label="Attach file"
              onClick={() =>
                setFiles((prev) => [
                  ...prev,
                  { id: `a${prev.length + 1}`, name: "screenshot.png", size: "1.1 MB" },
                ])
              }
            >
              <Paperclip size={14} aria-hidden="true" />
            </Button>
            <Button type="button" variant="outline" size="sm" aria-label="Insert emoji" aria-pressed={showEmoji} onClick={() => setShowEmoji((v) => !v)}>
              <Smile size={14} aria-hidden="true" />
            </Button>
          </ButtonGroup>
          <Button type="submit" disabled={!text.trim() && files.length === 0}>
            <Send size={14} aria-hidden="true" />
            Send
          </Button>
        </div>
      </form>
    </main>
  );
}
