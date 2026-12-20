import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideMessageSquare, LucidePin } from "@lucide/angular";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbInput } from "@/components/ui/input";
import { SbChip } from "@/components/ui/chip";

const threads = [
  { id: "1", title: "Alpha.2 class rename checklist", tags: ["Bootstrap", "Docs"], replies: 18, activity: "12m", pinned: true, author: "Jon" },
  { id: "2", title: "Should charts keep Recharts out forever?", tags: ["Charts", "RFC"], replies: 42, activity: "1h", pinned: false, author: "Mei" },
  { id: "3", title: "RTL audit for sidebar menus", tags: ["A11y", "CSS"], replies: 9, activity: "3h", pinned: false, author: "Elena" },
  { id: "4", title: "CLI install targets for Vue SFCs", tags: ["CLI", "Vue"], replies: 6, activity: "Yesterday", pinned: false, author: "Samir" },
  { id: "5", title: "Empty state copy for notification center", tags: ["UX", "Copy"], replies: 3, activity: "2d", pinned: false, author: "Amina" },
];

const allTags = ["All", "Bootstrap", "Charts", "A11y", "CLI", "UX"];

// Thread rows are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-forum-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbChip, LucideMessageSquare, LucidePin, SbBadge, SbButton, SbInput],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 48rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">Community</p>
          <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Forum</h1>
        </div>
        <button sbButton type="button">New thread</button>
      </header>

      <div class="d-flex flex-column gap-3">
        <input sbInput [value]="q()" (input)="q.set(valueOf($event))" placeholder="Search threads" aria-label="Search threads" />
        <div class="d-flex flex-wrap gap-2" role="group" aria-label="Filter by tag">
          @for (t of allTags; track t) {
            <button sbChip [pressed]="tag() === t" (pressedChange)="tag.set(t)">
              {{ t }}
            </button>
          }
        </div>
      </div>

      <ul class="list-unstyled mb-0 border-top">
        @for (t of list(); track t.id) {
          <li class="border-bottom py-3">
            <a href="#" class="text-decoration-none fg-body d-flex flex-column gap-2">
              <div class="d-flex align-items-start justify-content-between gap-3">
                <div class="d-flex align-items-center gap-2 min-w-0">
                  @if (t.pinned) {
                    <svg lucidePin [size]="14" class="fg-3 flex-shrink-0" aria-label="Pinned"></svg>
                  }
                  <span class="fw-medium text-truncate">{{ t.title }}</span>
                </div>
                <span class="fg-3 small flex-shrink-0 d-flex align-items-center gap-1">
                  <svg lucideMessageSquare [size]="14" aria-hidden="true"></svg>
                  {{ t.replies }}
                </span>
              </div>
              <div class="d-flex flex-wrap align-items-center gap-2">
                @for (tagName of t.tags; track tagName) {
                  <span sbBadge variant="outline">{{ tagName }}</span>
                }
                <span class="fg-3 small ms-auto">{{ t.author }} · {{ t.activity }}</span>
              </div>
            </a>
          </li>
        } @empty {
          <li class="py-5 text-center fg-3">No threads match. Try another tag.</li>
        }
      </ul>
    </main>
  `,
})
export class ForumPage {
  protected readonly allTags = allTags;
  protected readonly tag = signal("All");
  protected readonly q = signal("");

  protected readonly list = computed(() => {
    const tag = this.tag();
    const q = this.q();
    return threads.filter((t) => {
      const tagOk = tag === "All" || t.tags.includes(tag);
      const qOk = !q || t.title.toLowerCase().includes(q.toLowerCase());
      return tagOk && qOk;
    });
  });

  protected valueOf(event: Event) {
    return (event.target as HTMLInputElement).value;
  }
}
