import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideBell } from "@lucide/angular";
import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbDropdownMenuImports } from "@/components/ui/dropdown-menu";
import { SbTabsImports } from "@/components/ui/tabs";

type Item = { id: string; name: string; initials: string; text: string; time: string; unread: boolean; kind: "all" | "mentions" };

const seed: Item[] = [
  { id: "1", name: "Mei Lin", initials: "ML", text: "mentioned you in Pricing copy", time: "2m", unread: true, kind: "mentions" },
  { id: "2", name: "Design critique", initials: "DC", text: "New message in the thread", time: "18m", unread: true, kind: "all" },
  { id: "3", name: "Samir Rahman", initials: "SR", text: "accepted your invite", time: "1h", unread: false, kind: "all" },
  { id: "4", name: "Elena Voss", initials: "EV", text: "mentioned you in Cover review", time: "3h", unread: true, kind: "mentions" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-notifications-menu-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideBell, SbAvatarImports, SbBadge, SbButton, SbDropdownMenuImports, SbTabsImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 d-flex justify-content-center">
      <sb-dropdown-menu>
        <button
          sbButton
          sbDropdownMenuTrigger
          type="button"
          variant="outline"
          class="position-relative"
          [attr.aria-label]="'Notifications' + (unread() ? ', ' + unread() + ' unread' : '')"
          data-bs-placement="bottom-end"
          data-bs-strategy="fixed"
        >
          <svg lucideBell [size]="16" aria-hidden="true"></svg>
          Notifications
          @if (unread() > 0) {
            <span sbBadge class="ms-1">{{ unread() }}</span>
          }
        </button>
        <sb-dropdown-menu-content class="p-0" style="width: 22rem">
          <div class="px-3 py-2 d-flex align-items-center justify-content-between">
            <sb-dropdown-menu-label class="p-0">Notifications</sb-dropdown-menu-label>
            <button sbButton type="button" size="sm" variant="ghost" [disabled]="unread() === 0" (click)="markAllRead()">
              Mark all read
            </button>
          </div>
          <hr sbDropdownMenuSeparator class="my-0" />
          <sb-tabs value="all" class="px-2 pb-2 pt-2">
            <sb-tabs-list class="w-100">
              <button sbTabsTrigger value="all">All</button>
              <button sbTabsTrigger value="mentions">Mentions</button>
            </sb-tabs-list>
            @for (tab of tabs; track tab) {
              <sb-tabs-content [value]="tab" class="mt-2">
                <ul class="list-unstyled mb-0">
                  @for (i of list(tab); track i.id) {
                    <li>
                      <button
                        type="button"
                        class="w-100 border-0 text-start d-flex gap-3 px-2 py-2"
                        style="color: var(--foreground); border-radius: var(--radius); cursor: pointer"
                        [style.background]="i.unread ? 'var(--muted)' : 'transparent'"
                        (click)="markRead(i.id)"
                      >
                        <sb-avatar><sb-avatar-fallback>{{ i.initials }}</sb-avatar-fallback></sb-avatar>
                        <span class="min-w-0">
                          <span class="d-block small">
                            <strong>{{ i.name }}</strong> {{ i.text }}
                          </span>
                          <span class="fg-3" style="font-size: 0.75rem">{{ i.time }}</span>
                        </span>
                      </button>
                    </li>
                  } @empty {
                    <li class="px-2 py-4 text-center fg-3 small">You are caught up.</li>
                  }
                </ul>
              </sb-tabs-content>
            }
          </sb-tabs>
        </sb-dropdown-menu-content>
      </sb-dropdown-menu>
    </main>
  `,
})
export class NotificationsMenuPage {
  protected readonly tabs = ["all", "mentions"] as const;
  protected readonly items = signal<Item[]>(seed);
  protected readonly unread = computed(() => this.items().filter((i) => i.unread).length);

  protected list(kind: "all" | "mentions") {
    return this.items().filter((i) => (kind === "all" ? true : i.kind === "mentions"));
  }

  protected markAllRead() {
    this.items.update((prev) => prev.map((i) => ({ ...i, unread: false })));
  }

  protected markRead(id: string) {
    this.items.update((prev) => prev.map((x) => (x.id === id ? { ...x, unread: false } : x)));
  }
}
