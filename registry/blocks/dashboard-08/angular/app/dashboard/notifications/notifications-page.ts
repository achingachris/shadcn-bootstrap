import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideCheck } from "@lucide/angular";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";

interface Item {
  id: string;
  title: string;
  body: string;
  time: string;
  category: string;
  unread: boolean;
}

const seed: Item[] = [
  { id: "n1", title: "Production deploy succeeded", body: "v2.18.0 is live across all 4 regions.", time: "4m ago", category: "Deploy", unread: true },
  { id: "n2", title: "Amara Osei requested review", body: "PR #482: Token bridge contrast audit.", time: "27m ago", category: "Review", unread: true },
  { id: "n3", title: "Usage alert: API requests at 84%", body: "8.4M of 10M monthly quota consumed.", time: "2h ago", category: "Quota", unread: true },
  { id: "n4", title: "Invoice INV-2026-0419 paid", body: "$4,800.00 settled via ACH.", time: "Yesterday", category: "Billing", unread: false },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-notifications-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheck, SbBadge, SbButton],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto" style="max-width: 46rem">
      <section class="border" style="border-radius: var(--radius)">
        <header class="p-4 border-bottom d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div class="d-flex align-items-center gap-2">
            <h1 class="h5 mb-0">Notifications</h1>
            <span sbBadge [variant]="unreadCount() > 0 ? 'default' : 'outline'">{{ unreadCount() }} unread</span>
          </div>
          <div class="d-flex align-items-center gap-2">
            <button sbButton type="button" size="sm" [variant]="tab() === 'all' ? 'secondary' : 'ghost'" (click)="tab.set('all')">All</button>
            <button sbButton type="button" size="sm" [variant]="tab() === 'unread' ? 'secondary' : 'ghost'" (click)="tab.set('unread')">
              Unread
            </button>
            <button sbButton type="button" size="sm" variant="outline" [disabled]="unreadCount() === 0" (click)="markAllRead()">
              <svg lucideCheck [size]="14" aria-hidden="true"></svg>
              Mark all read
            </button>
          </div>
        </header>

        @if (visible().length === 0) {
          <p class="p-5 text-center fg-3 small mb-0">You are all caught up.</p>
        } @else {
          <ul class="list-unstyled mb-0">
            @for (item of visible(); track item.id; let idx = $index) {
              <li class="p-4 d-flex flex-wrap align-items-start justify-content-between gap-3" [class.border-top]="idx > 0">
                <div class="d-flex flex-column gap-1">
                  <div class="d-flex align-items-center gap-2">
                    <span class="fw-medium small">{{ item.title }}</span>
                    @if (item.unread) {
                      <span sbBadge variant="default">New</span>
                    }
                    <span sbBadge variant="outline">{{ item.category }}</span>
                  </div>
                  <p class="fg-3 small mb-0">{{ item.body }}</p>
                  <span class="fg-3" style="font-size: 0.75rem">{{ item.time }}</span>
                </div>
                @if (item.unread) {
                  <button sbButton type="button" size="sm" variant="ghost" (click)="markRead(item.id)">Mark read</button>
                }
              </li>
            }
          </ul>
        }
      </section>
    </main>
  `,
})
export class NotificationsPage {
  protected readonly items = signal<Item[]>(seed);
  protected readonly tab = signal<"all" | "unread">("all");
  protected readonly unreadCount = computed(() => this.items().filter((item) => item.unread).length);
  protected readonly visible = computed(() => (this.tab() === "unread" ? this.items().filter((item) => item.unread) : this.items()));

  protected markRead(id: string) {
    this.items.update((prev) => prev.map((item) => (item.id === id ? { ...item, unread: false } : item)));
  }

  protected markAllRead() {
    this.items.update((prev) => prev.map((item) => ({ ...item, unread: false })));
  }
}
