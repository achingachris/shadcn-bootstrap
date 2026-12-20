import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideSend } from "@lucide/angular";
import { SbAvatarImports } from "@/components/ui/avatar";
import { SbButton } from "@/components/ui/button";
import { SbTextarea } from "@/components/ui/textarea";

const seed = [
  { id: "c1", author: "Amara Osei", initials: "AO", time: "12m ago", text: "Verified contrast on both light and dark themes. Ready to merge after CI passes." },
  { id: "c2", author: "Noah Kim", initials: "NK", time: "5m ago", text: "Trimmed 2px off the compact table row height so 12 rows fit without scrolling on 1440px." },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-activity-feed-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideSend, SbAvatarImports, SbButton, SbTextarea],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 46rem">
      <header class="border-bottom pb-3">
        <p class="fg-3 small mb-1">PR #482 · Token bridge</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Activity feed</h1>
      </header>

      <ol class="list-unstyled mb-0 d-flex flex-column gap-4">
        @for (comment of comments(); track comment.id) {
          <li class="d-flex gap-3">
            <sb-avatar>
              <sb-avatar-fallback>{{ comment.initials }}</sb-avatar-fallback>
            </sb-avatar>
            <div class="flex-fill border p-3" style="border-radius: var(--radius)">
              <div class="d-flex align-items-center justify-content-between gap-2 mb-1 small">
                <span class="fw-medium">{{ comment.author }}</span>
                <span class="fg-3">{{ comment.time }}</span>
              </div>
              <p class="small mb-0" style="line-height: 1.55">{{ comment.text }}</p>
            </div>
          </li>
        }
      </ol>

      <form class="border-top pt-4 d-flex flex-column gap-2" (submit)="submit($event)">
        <textarea
          #draftInput
          sbTextarea
          rows="3"
          [value]="draft()"
          (input)="draft.set(draftInput.value)"
          placeholder="Add a comment to this review..."
          aria-label="Add a comment"
        ></textarea>
        <div class="d-flex justify-content-end">
          <button sbButton type="submit" size="sm">
            <svg lucideSend [size]="13" aria-hidden="true"></svg>
            Post comment
          </button>
        </div>
      </form>
    </main>
  `,
})
export class ActivityFeedPage {
  protected readonly comments = signal(seed);
  protected readonly draft = signal("");

  protected submit(event: Event) {
    event.preventDefault();
    const text = this.draft().trim();
    if (!text) return;
    this.comments.update((prev) => [...prev, { id: `c-${Date.now()}`, author: "You", initials: "YO", time: "Just now", text }]);
    this.draft.set("");
  }
}
