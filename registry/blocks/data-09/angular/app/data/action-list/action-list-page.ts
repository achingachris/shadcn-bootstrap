import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideArchive, LucideChevronLeft, LucideChevronRight, LucidePin, LucideTrash2 } from "@lucide/angular";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";

interface Entry {
  id: string;
  title: string;
  meta: string;
  pinned: boolean;
}

const seed: Entry[] = [
  { id: "m1", title: "Confirm EU data residency sign-off", meta: "Legal · Due today", pinned: true },
  { id: "m2", title: "Publish Bootstrap 6 alpha.2 migration note", meta: "Docs · Updated 1h ago", pinned: false },
  { id: "m3", title: "Rotate staging webhook signing key", meta: "Security · Due tomorrow", pinned: false },
  { id: "m4", title: "Send Q2 enterprise usage summary", meta: "Billing · Draft", pinned: false },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-action-list-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideArchive, LucideChevronLeft, LucideChevronRight, LucidePin, LucideTrash2, SbBadge, SbButton],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 52rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-2">
        <div>
          <p class="fg-3 small mb-1">Actionable items</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">List with inline and reveal actions</h1>
        </div>
        @if (items().length === 0) {
          <button sbButton type="button" size="sm" variant="outline" (click)="items.set(seed)">Restore items</button>
        }
      </header>

      <ul class="list-unstyled mb-0 border overflow-hidden" style="border-radius: var(--radius)">
        @for (item of items(); track item.id; let first = $first) {
          <li class="d-flex align-items-stretch justify-content-between" [class.border-top]="!first">
            <div class="p-3 md:p-4 flex-fill d-flex align-items-center justify-content-between gap-3">
              <div>
                <div class="d-flex align-items-center gap-2">
                  <span class="fw-medium small">{{ item.title }}</span>
                  @if (item.pinned) {
                    <span sbBadge variant="secondary">Pinned</span>
                  }
                </div>
                <span class="fg-3 small">{{ item.meta }}</span>
              </div>
              <button
                sbButton
                type="button"
                size="icon-sm"
                variant="ghost"
                [attr.aria-expanded]="revealed() === item.id"
                [attr.aria-label]="(revealed() === item.id ? 'Hide actions for ' : 'Reveal actions for ') + item.title"
                (click)="revealed.set(revealed() === item.id ? null : item.id)"
              >
                @if (revealed() === item.id) {
                  <svg lucideChevronRight [size]="15" aria-hidden="true"></svg>
                } @else {
                  <svg lucideChevronLeft [size]="15" aria-hidden="true"></svg>
                }
              </button>
            </div>

            @if (revealed() === item.id) {
              <div class="d-flex align-items-center gap-1 px-3 border-start bg-1">
                <button sbButton type="button" size="sm" variant="ghost" (click)="togglePin(item.id)">
                  <svg lucidePin [size]="14" aria-hidden="true"></svg>
                  {{ item.pinned ? "Unpin" : "Pin" }}
                </button>
                <button sbButton type="button" size="sm" variant="ghost" (click)="removeItem(item.id)">
                  <svg lucideArchive [size]="14" aria-hidden="true"></svg>
                  Archive
                </button>
                <button sbButton type="button" size="sm" variant="destructive" (click)="removeItem(item.id)">
                  <svg lucideTrash2 [size]="14" aria-hidden="true"></svg>
                  Delete
                </button>
              </div>
            }
          </li>
        }
      </ul>
    </main>
  `,
})
export class ActionListPage {
  protected readonly seed = seed;
  protected readonly items = signal<Entry[]>(seed);
  protected readonly revealed = signal<string | null>("m2");

  protected togglePin(id: string) {
    this.items.update((prev) => prev.map((item) => (item.id === id ? { ...item, pinned: !item.pinned } : item)));
  }

  protected removeItem(id: string) {
    this.items.update((prev) => prev.filter((item) => item.id !== id));
  }
}
