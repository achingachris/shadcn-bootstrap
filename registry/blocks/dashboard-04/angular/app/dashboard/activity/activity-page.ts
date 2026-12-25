import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBadge } from "@/components/ui/badge";
import { SbChip } from "@/components/ui/chip";

type Kind = "All" | "Deploy" | "Billing" | "Access";

const events: { id: string; actor: string; initials: string; kind: Exclude<Kind, "All">; action: string; target: string; time: string }[] = [
  { id: "1", actor: "Amara Osei", initials: "AO", kind: "Deploy", action: "promoted release", target: "v2.18.0 to eu-west", time: "3m ago" },
  { id: "2", actor: "Noah Kim", initials: "NK", kind: "Access", action: "rotated signing key", target: "prod-webhook-key", time: "21m ago" },
  { id: "3", actor: "Priya Nair", initials: "PN", kind: "Billing", action: "updated seat cap", target: "Enterprise plan (120 seats)", time: "1h ago" },
  { id: "4", actor: "Tomasz Kowalski", initials: "TK", kind: "Deploy", action: "rolled back migration", target: "0042_drop_legacy_tokens", time: "2h ago" },
  { id: "5", actor: "Claire Dubois", initials: "CD", kind: "Access", action: "approved SCIM sync", target: "Okta Production", time: "4h ago" },
  { id: "6", actor: "Dev Patel", initials: "DP", kind: "Billing", action: "downloaded invoice", target: "INV-2026-0419", time: "Yesterday" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
// &ngsp; keeps the spaces between the spans: Angular drops whitespace-only text between elements.
@Component({
  selector: "app-activity-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbAvatarImports, SbBadge, SbChip],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto" style="max-width: 56rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3 border-bottom pb-4 mb-4">
        <div>
          <p class="fg-3 small mb-1">Workspace stream</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Recent activity</h1>
        </div>
        <div class="d-flex flex-wrap gap-2" role="group" aria-label="Filter activity">
          @for (kind of kinds; track kind) {
            <button sbChip variant="outline" [pressed]="filter() === kind" (pressedChange)="filter.set(kind)">
              {{ kind }}
            </button>
          }
        </div>
      </header>

      <ol class="list-unstyled mb-0">
        @for (event of visible(); track event.id) {
          <li class="border-bottom py-3 d-flex flex-wrap align-items-center justify-content-between gap-3">
            <div class="d-flex align-items-center gap-3">
              <sb-avatar>
                <sb-avatar-fallback>{{ event.initials }}</sb-avatar-fallback>
              </sb-avatar>
              <div class="small">
                <span class="fw-medium">{{ event.actor }}</span>&ngsp;<span class="fg-3">{{ event.action }}</span>&ngsp;<span class="fw-medium font-monospace">{{ event.target }}</span>
              </div>
            </div>
            <div class="d-flex align-items-center gap-3">
              <span sbBadge variant="outline">{{ event.kind }}</span>
              <span class="fg-3 small" style="min-width: 4.5rem; text-align: end">{{ event.time }}</span>
            </div>
          </li>
        }
      </ol>
    </main>
  `,
})
export class ActivityPage {
  protected readonly kinds: Kind[] = ["All", "Deploy", "Billing", "Access"];
  protected readonly filter = signal<Kind>("All");
  protected readonly visible = computed(() => {
    const filter = this.filter();
    return filter === "All" ? events : events.filter((e) => e.kind === filter);
  });
}
