import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucidePaperclip, LucideReply } from "@lucide/angular";
import { SbAttachmentImports } from "@/components/ui/attachment";
import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbSeparator } from "@/components/ui/separator";
import { SbTextarea } from "@/components/ui/textarea";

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

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-email-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucidePaperclip, LucideReply,
    SbAttachmentImports, SbAvatarImports, SbBadge, SbButton, SbSeparator, SbTextarea,
  ],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 44rem">
      <header class="d-flex flex-wrap align-items-start justify-content-between gap-3">
        <div>
          <div class="d-flex align-items-center gap-2 mb-2">
            <span sbBadge variant="outline">Review</span>
            <span class="fg-3 small">3 messages</span>
          </div>
          <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Sign-off on Q3 pricing copy</h1>
        </div>
        <button sbButton type="button" variant="outline" size="sm">
          <svg lucideReply [size]="14" aria-hidden="true"></svg>
          Reply all
        </button>
      </header>

      <div class="d-flex flex-column gap-4">
        @for (m of thread; track m.id; let i = $index) {
          <article>
            @if (i > 0) {
              <sb-separator class="mb-4" />
            }
            <div class="d-flex gap-3">
              <sb-avatar>
                <sb-avatar-fallback>{{ m.initials }}</sb-avatar-fallback>
              </sb-avatar>
              <div class="min-w-0 flex-grow-1">
                <div class="d-flex flex-wrap justify-content-between gap-2 mb-2">
                  <p class="mb-0 fw-medium">{{ m.from }}</p>
                  <p class="mb-0 fg-3 small">{{ m.time }}</p>
                </div>
                <p class="mb-0" style="line-height: 1.6">{{ m.body }}</p>
              </div>
            </div>
          </article>
        }
      </div>

      <sb-attachment-group aria-label="Attachments" class="d-flex flex-column gap-2">
        <sb-attachment class="border p-3 d-flex align-items-center gap-3" style="border-radius: var(--radius)">
          <sb-attachment-media>
            <svg lucidePaperclip [size]="16" aria-hidden="true"></svg>
          </sb-attachment-media>
          <sb-attachment-content>
            <sb-attachment-title class="mb-0">Q3-pricing-final.pdf</sb-attachment-title>
            <p sbAttachmentDescription class="fg-3 small mb-0">318 KB</p>
          </sb-attachment-content>
          <button sbButton type="button" size="sm" variant="outline">Download</button>
        </sb-attachment>
        <sb-attachment class="border p-3 d-flex align-items-center gap-3" style="border-radius: var(--radius)">
          <sb-attachment-media>
            <svg lucidePaperclip [size]="16" aria-hidden="true"></svg>
          </sb-attachment-media>
          <sb-attachment-content>
            <sb-attachment-title class="mb-0">pricing-copy.docx</sb-attachment-title>
            <p sbAttachmentDescription class="fg-3 small mb-0">86 KB</p>
          </sb-attachment-content>
          <button sbButton type="button" size="sm" variant="outline">Download</button>
        </sb-attachment>
      </sb-attachment-group>

      <section class="border-top pt-4" aria-label="Quick reply">
        @if (sent()) {
          <p class="mb-0 fw-medium">Reply sent.</p>
        } @else {
          <form class="d-flex flex-column gap-3" (submit)="onSubmit($event)">
            <label for="quick-reply" class="fw-medium small">Quick reply</label>
            <textarea
              sbTextarea
              id="quick-reply"
              rows="3"
              [value]="reply()"
              (input)="onReply($event)"
              placeholder="Thanks, approved."
            ></textarea>
            <div class="d-flex gap-2">
              <button sbButton type="submit" [disabled]="!reply().trim()">Send reply</button>
              <button sbButton type="button" variant="outline" (click)="reply.set('')">Clear</button>
            </div>
          </form>
        }
      </section>
    </main>
  `,
})
export class EmailPage {
  protected readonly thread = thread;
  protected readonly reply = signal("");
  protected readonly sent = signal(false);

  protected onReply(event: Event) {
    this.reply.set((event.target as HTMLTextAreaElement).value);
  }

  protected onSubmit(event: Event) {
    event.preventDefault();
    if (!this.reply().trim()) return;
    this.sent.set(true);
  }
}
