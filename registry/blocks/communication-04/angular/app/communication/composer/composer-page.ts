import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucidePaperclip, LucideSend, LucideSmile, LucideX } from "@lucide/angular";
import { SbAttachmentImports } from "@/components/ui/attachment";
import { SbButton } from "@/components/ui/button";
import { SbButtonGroupImports } from "@/components/ui/button-group";
import { SbFieldImports } from "@/components/ui/field";
import { SbTextarea } from "@/components/ui/textarea";

const emoji = ["👍", "🎉", "👀", "✅", "🙌"];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-composer-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucidePaperclip, LucideSend, LucideSmile, LucideX,
    SbAttachmentImports, SbButton, SbButtonGroupImports, SbFieldImports, SbTextarea,
  ],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto" style="max-width: 36rem">
      <header class="mb-4">
        <p class="fg-3 small mb-1">Composer</p>
        <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Chat input</h1>
      </header>

      <form class="border p-3 d-flex flex-column gap-3" style="border-radius: var(--radius)" (submit)="onSubmit($event)">
        @if (files().length > 0) {
          <sb-attachment-group aria-label="Attachments" class="d-flex gap-2 flex-wrap">
            @for (f of files(); track f.id) {
              <sb-attachment size="sm" class="border px-2 py-1 d-flex align-items-center gap-2" style="border-radius: var(--radius)">
                <sb-attachment-media>
                  <svg lucidePaperclip [size]="14" aria-hidden="true"></svg>
                </sb-attachment-media>
                <sb-attachment-content>
                  <sb-attachment-title class="small mb-0">{{ f.name }}</sb-attachment-title>
                  <span class="fg-3" style="font-size: 0.7rem">{{ f.size }}</span>
                </sb-attachment-content>
                <button
                  sbButton
                  type="button"
                  size="icon-sm"
                  variant="ghost"
                  [attr.aria-label]="'Remove ' + f.name"
                  (click)="removeFile(f.id)"
                >
                  <svg lucideX [size]="14"></svg>
                </button>
              </sb-attachment>
            }
          </sb-attachment-group>
        }

        <sb-field>
          <label sbFieldLabel for="chat-message">Message</label>
          <textarea
            sbTextarea
            id="chat-message"
            rows="3"
            [value]="text()"
            (input)="onText($event)"
            placeholder="Write a reply. Shift+Enter for a new line."
            (keydown)="onKeydown($event)"
          ></textarea>
        </sb-field>

        @if (showEmoji()) {
          <div class="d-flex gap-2" role="listbox" aria-label="Emoji">
            @for (e of emoji; track e) {
              <button sbButton type="button" variant="outline" size="sm" (click)="insertEmoji(e)">
                <span aria-hidden="true">{{ e }}</span>
                <span class="visually-hidden">Insert {{ e }}</span>
              </button>
            }
          </div>
        }

        <div class="d-flex align-items-center justify-content-between gap-2">
          <sb-button-group>
            <button sbButton type="button" variant="outline" size="sm" aria-label="Attach file" (click)="attachFile()">
              <svg lucidePaperclip [size]="14" aria-hidden="true"></svg>
            </button>
            <button
              sbButton
              type="button"
              variant="outline"
              size="sm"
              aria-label="Insert emoji"
              [attr.aria-pressed]="showEmoji() ? 'true' : 'false'"
              (click)="showEmoji.set(!showEmoji())"
            >
              <svg lucideSmile [size]="14" aria-hidden="true"></svg>
            </button>
          </sb-button-group>
          <button sbButton type="submit" [disabled]="!text().trim() && files().length === 0">
            <svg lucideSend [size]="14" aria-hidden="true"></svg>
            Send
          </button>
        </div>
      </form>
    </main>
  `,
})
export class ComposerPage {
  protected readonly emoji = emoji;
  protected readonly text = signal("");
  protected readonly files = signal([{ id: "a1", name: "brief.pdf", size: "240 KB" }]);
  protected readonly showEmoji = signal(false);

  protected onSubmit(event: Event) {
    event.preventDefault();
    this.text.set("");
    this.files.set([]);
  }

  protected onText(event: Event) {
    this.text.set((event.target as HTMLTextAreaElement).value);
  }

  protected removeFile(id: string) {
    this.files.update((prev) => prev.filter((x) => x.id !== id));
  }

  protected attachFile() {
    this.files.update((prev) => [...prev, { id: `a${prev.length + 1}`, name: "screenshot.png", size: "1.1 MB" }]);
  }

  protected insertEmoji(e: string) {
    this.text.update((t) => t + e);
    this.showEmoji.set(false);
  }

  // Enter sends, Shift+Enter (or any other modifier) adds a new line. Not while an IME is composing.
  protected onKeydown(e: KeyboardEvent) {
    if (e.key !== "Enter" || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.isComposing || e.keyCode === 229) return;
    e.preventDefault();
    if (!e.repeat) (e.currentTarget as HTMLTextAreaElement).form?.requestSubmit();
  }
}
