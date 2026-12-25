import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";

import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCheckbox } from "@/components/ui/checkbox";
import { SbChip } from "@/components/ui/chip";

type Note = {
  id: string;
  group: "Today" | "Yesterday" | "Earlier";
  name: string;
  initials: string;
  text: string;
  type: "mention" | "message" | "system";
  unread: boolean;
};

const seed: Note[] = [
  { id: "1", group: "Today", name: "Mei Lin", initials: "ML", text: "mentioned you in Pricing copy", type: "mention", unread: true },
  { id: "2", group: "Today", name: "Design critique", initials: "DC", text: "sent a new message", type: "message", unread: true },
  { id: "3", group: "Yesterday", name: "System", initials: "SY", text: "Weekly digest is ready", type: "system", unread: false },
  { id: "4", group: "Yesterday", name: "Elena Voss", initials: "EV", text: "mentioned you in Cover review", type: "mention", unread: true },
  { id: "5", group: "Earlier", name: "Samir Rahman", initials: "SR", text: "accepted your invite", type: "message", unread: false },
  { id: "6", group: "Earlier", name: "System", initials: "SY", text: "Security alert: new login", type: "system", unread: false },
];

const filters = ["all", "unread", "mention", "message", "system"] as const;
type Filter = (typeof filters)[number];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-notifications-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbChip, SbAvatarImports, SbBadge, SbButton, SbCheckbox],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 44rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">Inbox</p>
          <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Notification center</h1>
        </div>
        <span sbBadge variant="outline">{{ unreadCount() }} unread</span>
      </header>

      <div class="d-flex flex-wrap gap-2" role="group" aria-label="Filter notifications">
        @for (f of filters; track f) {
          <button sbChip class="text-capitalize" [pressed]="filter() === f" (pressedChange)="filter.set(f)">
            {{ f }}
          </button>
        }
      </div>

      <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 border p-2" style="border-radius: var(--radius)">
        <label class="d-flex align-items-center gap-2 mb-0 px-1">
          <input
            type="checkbox"
            sbCheckbox
            aria-label="Select all visible"
            [checked]="allVisibleSelected()"
            (change)="toggleAllVisible(checkedOf($event))"
          />
          <span class="small">Select all</span>
        </label>
        <div class="d-flex gap-2">
          <button sbButton type="button" size="sm" variant="outline" [disabled]="selected().length === 0" (click)="bulkRead()">
            Mark read
          </button>
          <button sbButton type="button" size="sm" variant="outline" [disabled]="selected().length === 0" (click)="bulkDelete()">
            Delete
          </button>
        </div>
      </div>

      @if (groups().length === 0) {
        <p class="fg-3 text-center py-5 mb-0">No notifications in this filter.</p>
      } @else {
        @for (g of groups(); track g.name) {
          <section [attr.aria-labelledby]="'group-' + g.name">
            <h2 [id]="'group-' + g.name" class="h6 fg-3 mb-2">{{ g.name }}</h2>
            <ul class="list-unstyled mb-0 border-top">
              @for (n of g.items; track n.id) {
                <li class="border-bottom py-3 d-flex align-items-start gap-3">
                  <input
                    type="checkbox"
                    sbCheckbox
                    class="mt-2"
                    [attr.aria-label]="'Select notification from ' + n.name"
                    [checked]="selected().includes(n.id)"
                    (change)="toggleOne(n.id, checkedOf($event))"
                  />
                  <sb-avatar><sb-avatar-fallback>{{ n.initials }}</sb-avatar-fallback></sb-avatar>
                  <button
                    type="button"
                    class="border-0 bg-transparent text-start flex-grow-1 p-0"
                    style="color: var(--foreground); cursor: pointer"
                    (click)="markRead(n.id)"
                  >
                    <span class="d-flex align-items-center gap-2 mb-1">
                      <span class="fw-medium">{{ n.name }}</span>
                      @if (n.unread) {
                        <span sbBadge>New</span>
                      }
                      <span sbBadge variant="outline" class="text-capitalize">{{ n.type }}</span>
                    </span>
                    <span class="d-block">{{ n.text }}</span>
                  </button>
                </li>
              }
            </ul>
          </section>
        }
      }
    </main>
  `,
})
export class NotificationsPage {
  protected readonly filters = filters;
  protected readonly items = signal<Note[]>([...seed]);
  protected readonly filter = signal<Filter>("all");
  protected readonly selected = signal<string[]>([]);

  protected readonly visible = computed(() => {
    const filter = this.filter();
    return this.items().filter((n) => {
      if (filter === "all") return true;
      if (filter === "unread") return n.unread;
      return n.type === filter;
    });
  });

  protected readonly groups = computed(() => {
    const order: Note["group"][] = ["Today", "Yesterday", "Earlier"];
    return order
      .map((g) => ({ name: g, items: this.visible().filter((n) => n.group === g) }))
      .filter((g) => g.items.length > 0);
  });

  protected readonly unreadCount = computed(() => this.items().filter((i) => i.unread).length);
  protected readonly allVisibleSelected = computed(() => {
    const visible = this.visible();
    const selected = this.selected();
    return visible.length > 0 && visible.every((n) => selected.includes(n.id));
  });

  protected checkedOf(event: Event) {
    return (event.target as HTMLInputElement).checked;
  }

  protected toggleAllVisible(checked: boolean) {
    const ids = this.visible().map((n) => n.id);
    this.selected.update((prev) => (checked ? Array.from(new Set([...prev, ...ids])) : prev.filter((id) => !ids.includes(id))));
  }

  protected toggleOne(id: string, checked: boolean) {
    this.selected.update((prev) => (checked ? [...prev, id] : prev.filter((x) => x !== id)));
  }

  protected bulkRead() {
    const selected = this.selected();
    this.items.update((prev) => prev.map((n) => (selected.includes(n.id) ? { ...n, unread: false } : n)));
    this.selected.set([]);
  }

  protected bulkDelete() {
    const selected = this.selected();
    this.items.update((prev) => prev.filter((n) => !selected.includes(n.id)));
    this.selected.set([]);
  }

  protected markRead(id: string) {
    this.items.update((prev) => prev.map((x) => (x.id === id ? { ...x, unread: false } : x)));
  }
}
