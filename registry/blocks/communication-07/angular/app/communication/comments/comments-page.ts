import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { SbAvatarImports } from "@/components/ui/avatar";
import { SbButton } from "@/components/ui/button";
import { SbSeparator } from "@/components/ui/separator";
import { SbTextarea } from "@/components/ui/textarea";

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
    createdAt: 3,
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
    createdAt: 1,
  },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-comments-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbAvatarImports, SbButton, SbSeparator, SbTextarea],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 40rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">{{ comments().length + 1 }} comments</p>
          <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Discussion</h1>
        </div>
        <div class="d-flex gap-2" role="group" aria-label="Sort comments">
          <button sbButton type="button" size="sm" [variant]="sort() === 'newest' ? 'default' : 'outline'" (click)="sort.set('newest')">Newest</button>
          <button sbButton type="button" size="sm" [variant]="sort() === 'oldest' ? 'default' : 'outline'" (click)="sort.set('oldest')">Oldest</button>
        </div>
      </header>

      <form class="d-flex flex-column gap-2" (submit)="post($event)">
        <label for="new-comment" class="small fw-medium">Add a comment</label>
        <textarea sbTextarea id="new-comment" rows="3" [value]="draft()" (input)="draft.set(valueOf($event))"></textarea>
        <button sbButton type="submit" class="align-self-start" [disabled]="!draft().trim()">Post</button>
      </form>

      <sb-separator />

      <ul class="list-unstyled d-flex flex-column gap-4 mb-0">
        @for (c of ordered(); track c.id) {
          <li>
            <div class="d-flex gap-3">
              <sb-avatar><sb-avatar-fallback>{{ c.initials }}</sb-avatar-fallback></sb-avatar>
              <div class="min-w-0 flex-grow-1">
                <div class="d-flex gap-2 align-items-baseline mb-1">
                  <span class="fw-medium">{{ c.author }}</span>
                  <span class="fg-3 small">{{ c.time }}</span>
                </div>
                <p class="mb-2" style="line-height: 1.55">{{ c.body }}</p>
                <button sbButton type="button" variant="ghost" size="sm" (click)="replyTo.set(c.id)">Reply</button>
                @if (replyTo() === c.id) {
                  <form class="mt-2 d-flex flex-column gap-2" (submit)="reply($event, c.id)">
                    <label [attr.for]="'reply-' + c.id" class="visually-hidden">Reply to {{ c.author }}</label>
                    <textarea
                      sbTextarea
                      [id]="'reply-' + c.id"
                      rows="2"
                      [value]="replyDraft()"
                      (input)="replyDraft.set(valueOf($event))"
                    ></textarea>
                    <div class="d-flex gap-2">
                      <button sbButton type="submit" size="sm" [disabled]="!replyDraft().trim()">Reply</button>
                      <button sbButton type="button" size="sm" variant="ghost" (click)="replyTo.set(null)">Cancel</button>
                    </div>
                  </form>
                }
                @if (c.replies?.length) {
                  <ul class="list-unstyled mt-3 ms-3 ps-3 border-start d-flex flex-column gap-3 mb-0">
                    @for (r of c.replies; track r.id) {
                      <li class="d-flex gap-3">
                        <sb-avatar><sb-avatar-fallback>{{ r.initials }}</sb-avatar-fallback></sb-avatar>
                        <div>
                          <div class="d-flex gap-2 align-items-baseline mb-1">
                            <span class="fw-medium">{{ r.author }}</span>
                            <span class="fg-3 small">{{ r.time }}</span>
                          </div>
                          <p class="mb-0" style="line-height: 1.55">{{ r.body }}</p>
                        </div>
                      </li>
                    }
                  </ul>
                }
              </div>
            </div>
          </li>
        }
      </ul>
    </main>
  `,
})
export class CommentsPage {
  protected readonly sort = signal<"newest" | "oldest">("newest");
  protected readonly comments = signal<Comment[]>(seed);
  protected readonly draft = signal("");
  protected readonly replyTo = signal<string | null>(null);
  protected readonly replyDraft = signal("");

  protected readonly ordered = computed(() => {
    const copy = [...this.comments()];
    copy.sort((a, b) => (this.sort() === "newest" ? b.createdAt - a.createdAt : a.createdAt - b.createdAt));
    return copy;
  });

  protected post(event: Event) {
    event.preventDefault();
    const body = this.draft().trim();
    if (!body) return;
    this.comments.update((prev) => [
      { id: `c${Date.now()}`, author: "You", initials: "YA", body, time: "now", createdAt: Date.now() },
      ...prev,
    ]);
    this.draft.set("");
  }

  protected reply(event: Event, id: string) {
    event.preventDefault();
    const body = this.replyDraft().trim();
    if (!body) return;
    this.comments.update((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              replies: [
                ...(item.replies ?? []),
                { id: `r${Date.now()}`, author: "You", initials: "YA", body, time: "now", createdAt: Date.now() },
              ],
            }
          : item,
      ),
    );
    this.replyDraft.set("");
    this.replyTo.set(null);
  }

  protected valueOf(event: Event) {
    return (event.target as HTMLTextAreaElement).value;
  }
}
