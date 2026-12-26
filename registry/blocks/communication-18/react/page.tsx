"use client";

import { useState } from "react";
import { ImagePlus, X } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Image } from "@/components/ui/image";

const LIMIT = 280;

export default function Page() {
  const [text, setText] = useState("");
  const [audience, setAudience] = useState("everyone");
  const [media, setMedia] = useState(false);
  const remaining = LIMIT - text.length;
  const over = remaining < 0;

  return (
    <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "36rem" }}>
      <h1 className="visually-hidden">New post</h1>
      <form
        className="border p-4 d-flex flex-column gap-3"
        style={{ borderRadius: "var(--radius)" }}
        onSubmit={(e) => {
          e.preventDefault();
          if (!text.trim() || over) return;
          setText("");
          setMedia(false);
        }}
      >
        <div className="d-flex gap-3">
          <Avatar><AvatarFallback>YA</AvatarFallback></Avatar>
          <div className="flex-grow-1 d-flex flex-column gap-3">
            <Field>
              <FieldLabel htmlFor="post-body">Post</FieldLabel>
              <Textarea
                id="post-body"
                rows={4}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="What is happening?"
                aria-describedby="char-count"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="audience">Audience</FieldLabel>
              <Select value={audience} onValueChange={setAudience}>
                <SelectTrigger id="audience" className="w-auto" data-bs-strategy="fixed">
                  <SelectValue placeholder="Audience" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="everyone">Everyone</SelectItem>
                  <SelectItem value="followers">Followers</SelectItem>
                  <SelectItem value="circle">Close circle</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            {media ? (
              <div className="position-relative">
                <Image fluid src="/placeholder.svg" alt="Attached media preview" className="w-100 border" style={{ maxHeight: "12rem", objectFit: "cover", borderRadius: "var(--radius)" }} />
                <Button type="button" size="icon-sm" variant="secondary" className="position-absolute top-0 end-0 m-2" aria-label="Remove media" onClick={() => setMedia(false)}>
                  <X size={14} />
                </Button>
              </div>
            ) : null}
          </div>
        </div>
        <div className="d-flex align-items-center justify-content-between gap-2 border-top pt-3">
          <Button type="button" variant="ghost" size="sm" onClick={() => setMedia(true)}>
            <ImagePlus size={16} aria-hidden="true" />
            Media
          </Button>
          <div className="d-flex align-items-center gap-3">
            <span id="char-count" className="small" style={{ color: over ? "var(--destructive)" : "var(--muted-foreground)", fontVariantNumeric: "tabular-nums" }}>{remaining}</span>
            <Button type="submit" disabled={!text.trim() || over}>Post</Button>
          </div>
        </div>
      </form>
    </main>
  );
}
