"use client";

import { useState } from "react";
import { ArrowUp, FileText, Image as ImageIcon, Paperclip, Wrench, X } from "lucide-react";

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Textarea } from "@/components/ui/textarea";

type FileItem = {
  id: string;
  name: string;
  detail: string;
  state: "done" | "uploading" | "error";
};

const tools = [
  { id: "web", label: "Web search", hint: "Look up public pages" },
  { id: "code", label: "Code interpreter", hint: "Run short scripts" },
  { id: "docs", label: "Workspace docs", hint: "Search indexed briefs" },
];

export default function Page() {
  const [prompt, setPrompt] = useState("");
  const [files, setFiles] = useState<FileItem[]>([
    { id: "f1", name: "q3-brief.pdf", detail: "PDF · 1.2 MB", state: "done" },
    { id: "f2", name: "wireframe.png", detail: "Uploading · 48%", state: "uploading" },
  ]);
  const [activeTools, setActiveTools] = useState<string[]>(["docs"]);
  const [sent, setSent] = useState<string | null>(null);

  const toggleTool = (id: string) => {
    setActiveTools((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const addSample = (kind: "pdf" | "image") => {
    const next =
      kind === "pdf"
        ? { id: `f-${Date.now()}`, name: "notes.pdf", detail: "PDF · 640 KB", state: "done" as const }
        : { id: `f-${Date.now()}`, name: "capture.png", detail: "PNG · 220 KB", state: "done" as const };
    setFiles((prev) => [...prev, next]);
  };

  const send = () => {
    const text = prompt.trim();
    if (!text && !files.length) return;
    setSent(
      [
        text || "(no text)",
        files.length ? `${files.length} attachment(s)` : null,
        activeTools.length ? `tools: ${activeTools.join(", ")}` : null,
      ]
        .filter(Boolean)
        .join(" · "),
    );
    setPrompt("");
  };

  return (
    <main className="min-vh-100 d-flex align-items-center justify-content-center p-4">
      <div className="w-100 d-flex flex-column gap-3" style={{ maxWidth: "36rem" }}>
        <header>
          <p className="small fg-3 mb-1">Composer</p>
          <h1 className="h4 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Prompt with attachments and tools
          </h1>
        </header>

        <form
          className="border bg-1 p-3 d-flex flex-column gap-3"
          style={{ borderRadius: "var(--radius)" }}
          onSubmit={(event) => {
            event.preventDefault();
            send();
          }}
        >
          {files.length ? (
            <AttachmentGroup aria-label="Attached files" className="gap-2">
              {files.map((file) => (
                <Attachment key={file.id} state={file.state} size="sm">
                  <AttachmentMedia>
                    <FileText size={16} aria-hidden="true" />
                  </AttachmentMedia>
                  <AttachmentContent>
                    <AttachmentTitle>{file.name}</AttachmentTitle>
                    <AttachmentDescription>{file.detail}</AttachmentDescription>
                  </AttachmentContent>
                  <AttachmentActions>
                    <AttachmentAction
                      aria-label={`Remove ${file.name}`}
                      onClick={() => setFiles((prev) => prev.filter((item) => item.id !== file.id))}
                    >
                      <X size={14} aria-hidden="true" />
                    </AttachmentAction>
                  </AttachmentActions>
                </Attachment>
              ))}
            </AttachmentGroup>
          ) : null}

          <label htmlFor="ai-05-prompt" className="visually-hidden">
            Prompt
          </label>
          <Textarea
            id="ai-05-prompt"
            rows={4}
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            placeholder="Describe the task. Attach files or enable tools below."
            className="border-0 shadow-none bg-transparent px-0"
          />

          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
            <div className="d-flex flex-wrap gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button type="button" variant="outline" size="sm">
                    <Paperclip size={14} aria-hidden="true" />
                    Attach
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuLabel>Add file</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => addSample("pdf")}>
                    <FileText size={14} aria-hidden="true" />
                    Sample PDF
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => addSample("image")}>
                    <ImageIcon size={14} aria-hidden="true" />
                    Sample image
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button type="button" variant="outline" size="sm">
                    <Wrench size={14} aria-hidden="true" />
                    Tools
                    {activeTools.length ? ` (${activeTools.length})` : ""}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuLabel>Enabled tools</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {tools.map((tool) => (
                    <DropdownMenuCheckboxItem
                      key={tool.id}
                      checked={activeTools.includes(tool.id)}
                      onCheckedChange={() => toggleTool(tool.id)}
                    >
                      <span className="d-flex flex-column align-items-start">
                        <span>{tool.label}</span>
                        <span className="small fg-3">{tool.hint}</span>
                      </span>
                    </DropdownMenuCheckboxItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <Button type="submit" size="sm" disabled={!prompt.trim() && !files.length}>
              <ArrowUp size={14} aria-hidden="true" />
              Send
            </Button>
          </div>
        </form>

        {sent ? (
          <p className="small fg-3 mb-0" role="status">
            Queued: {sent}
          </p>
        ) : (
          <p className="small fg-3 mb-0">Tools stay on until you turn them off.</p>
        )}
      </div>
    </main>
  );
}
