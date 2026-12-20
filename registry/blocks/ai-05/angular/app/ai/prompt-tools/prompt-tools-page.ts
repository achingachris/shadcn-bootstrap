import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideArrowUp, LucideFileText, LucideImage, LucidePaperclip, LucideWrench, LucideX } from "@lucide/angular";

import { SbAttachmentImports } from "@/components/ui/attachment";
import { SbButton } from "@/components/ui/button";
import { SbDropdownMenuImports } from "@/components/ui/dropdown-menu";
import { SbTextarea } from "@/components/ui/textarea";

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

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-prompt-tools-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucideArrowUp,
    LucideFileText,
    LucideImage,
    LucidePaperclip,
    LucideWrench,
    LucideX,
    SbAttachmentImports,
    SbButton,
    SbDropdownMenuImports,
    SbTextarea,
  ],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 d-flex align-items-center justify-content-center p-4">
      <div class="w-100 d-flex flex-column gap-3" style="max-width: 36rem">
        <header>
          <p class="small fg-3 mb-1">Composer</p>
          <h1 class="h4 mb-0" style="letter-spacing: -0.04em">Prompt with attachments and tools</h1>
        </header>

        <form
          class="border bg-1 p-3 d-flex flex-column gap-3"
          style="border-radius: var(--radius)"
          (submit)="$event.preventDefault(); send()"
        >
          @if (files().length) {
            <sb-attachment-group aria-label="Attached files" class="gap-2">
              @for (file of files(); track file.id) {
                <sb-attachment [state]="file.state" size="sm">
                  <sb-attachment-media>
                    <svg lucideFileText [size]="16" aria-hidden="true"></svg>
                  </sb-attachment-media>
                  <sb-attachment-content>
                    <sb-attachment-title>{{ file.name }}</sb-attachment-title>
                    <p sbAttachmentDescription>{{ file.detail }}</p>
                  </sb-attachment-content>
                  <sb-attachment-actions>
                    <button sbAttachmentAction type="button" [attr.aria-label]="'Remove ' + file.name" (click)="removeFile(file.id)">
                      <svg lucideX [size]="14" aria-hidden="true"></svg>
                    </button>
                  </sb-attachment-actions>
                </sb-attachment>
              }
            </sb-attachment-group>
          }

          <label for="ai-05-prompt" class="visually-hidden">Prompt</label>
          <textarea
            sbTextarea
            id="ai-05-prompt"
            rows="4"
            placeholder="Describe the task. Attach files or enable tools below."
            class="border-0 shadow-none bg-transparent px-0"
            [value]="prompt()"
            (input)="prompt.set(valueOf($event))"
          ></textarea>

          <div class="d-flex flex-wrap align-items-center justify-content-between gap-2">
            <div class="d-flex flex-wrap gap-2">
              <sb-dropdown-menu>
                <button type="button" sbButton variant="outline" size="sm" sbDropdownMenuTrigger>
                  <svg lucidePaperclip [size]="14" aria-hidden="true"></svg>
                  Attach
                </button>
                <sb-dropdown-menu-content>
                  <sb-dropdown-menu-label>Add file</sb-dropdown-menu-label>
                  <hr sbDropdownMenuSeparator />
                  <button type="button" sbDropdownMenuItem (click)="addSample('pdf')">
                    <svg lucideFileText [size]="14" aria-hidden="true"></svg>
                    Sample PDF
                  </button>
                  <button type="button" sbDropdownMenuItem (click)="addSample('image')">
                    <svg lucideImage [size]="14" aria-hidden="true"></svg>
                    Sample image
                  </button>
                </sb-dropdown-menu-content>
              </sb-dropdown-menu>

              <sb-dropdown-menu>
                <button type="button" sbButton variant="outline" size="sm" sbDropdownMenuTrigger>
                  <svg lucideWrench [size]="14" aria-hidden="true"></svg>
                  Tools{{ activeTools().length ? " (" + activeTools().length + ")" : "" }}
                </button>
                <sb-dropdown-menu-content>
                  <sb-dropdown-menu-label>Enabled tools</sb-dropdown-menu-label>
                  <hr sbDropdownMenuSeparator />
                  @for (tool of tools; track tool.id) {
                    <button
                      type="button"
                      sbDropdownMenuCheckboxItem
                      [checked]="activeTools().includes(tool.id)"
                      (checkedChange)="toggleTool(tool.id)"
                    >
                      <span class="d-flex flex-column align-items-start">
                        <span>{{ tool.label }}</span>
                        <span class="small fg-3">{{ tool.hint }}</span>
                      </span>
                    </button>
                  }
                </sb-dropdown-menu-content>
              </sb-dropdown-menu>
            </div>

            <button sbButton type="submit" size="sm" [disabled]="!prompt().trim() && !files().length">
              <svg lucideArrowUp [size]="14" aria-hidden="true"></svg>
              Send
            </button>
          </div>
        </form>

        @if (sent()) {
          <p class="small fg-3 mb-0" role="status">Queued: {{ sent() }}</p>
        } @else {
          <p class="small fg-3 mb-0">Tools stay on until you turn them off.</p>
        }
      </div>
    </main>
  `,
})
export class PromptToolsPage {
  protected readonly tools = tools;
  protected readonly prompt = signal("");
  protected readonly files = signal<FileItem[]>([
    { id: "f1", name: "q3-brief.pdf", detail: "PDF · 1.2 MB", state: "done" },
    { id: "f2", name: "wireframe.png", detail: "Uploading · 48%", state: "uploading" },
  ]);
  protected readonly activeTools = signal<string[]>(["docs"]);
  protected readonly sent = signal<string | null>(null);

  protected valueOf(event: Event) {
    return (event.target as HTMLTextAreaElement).value;
  }

  protected toggleTool(id: string) {
    this.activeTools.update((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  protected addSample(kind: "pdf" | "image") {
    const next: FileItem =
      kind === "pdf"
        ? { id: `f-${Date.now()}`, name: "notes.pdf", detail: "PDF · 640 KB", state: "done" }
        : { id: `f-${Date.now()}`, name: "capture.png", detail: "PNG · 220 KB", state: "done" };
    this.files.update((prev) => [...prev, next]);
  }

  protected removeFile(id: string) {
    this.files.update((prev) => prev.filter((item) => item.id !== id));
  }

  protected send() {
    const text = this.prompt().trim();
    if (!text && !this.files().length) return;
    this.sent.set(
      [
        text || "(no text)",
        this.files().length ? `${this.files().length} attachment(s)` : null,
        this.activeTools().length ? `tools: ${this.activeTools().join(", ")}` : null,
      ]
        .filter(Boolean)
        .join(" · "),
    );
    this.prompt.set("");
  }
}
