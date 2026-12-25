import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideChevronDown, LucideChevronRight, LucideSearch } from "@lucide/angular";

import { SbBadge, type BadgeVariant } from "@/components/ui/badge";
import { SbChip } from "@/components/ui/chip";
import { SbInput } from "@/components/ui/input";
import { SbInputGroupImports } from "@/components/ui/input-group";

type Level = "All" | "INFO" | "WARN" | "ERROR";

const entries = [
  { id: "l1", ts: "12:41:02.114", level: "INFO" as const, service: "edge-proxy", message: "TLS handshake completed", payload: { region: "eu-west-1", protocol: "h3", ms: 14 } },
  { id: "l2", ts: "12:41:03.890", level: "WARN" as const, service: "webhook-worker", message: "Retry scheduled after 429 from target", payload: { attempt: 2, tenant: "org_northwind", backoffMs: 4000 } },
  { id: "l3", ts: "12:41:05.004", level: "ERROR" as const, service: "billing-sync", message: "Stripe webhook signature mismatch", payload: { eventId: "evt_91x8a", status: 400, secretVersion: "v3" } },
  { id: "l4", ts: "12:41:06.422", level: "INFO" as const, service: "auth-gateway", message: "SCIM directory delta synced", payload: { added: 3, updated: 1, removed: 0 } },
];

type Entry = (typeof entries)[number];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-logs-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideChevronDown, LucideChevronRight, LucideSearch, SbBadge, SbChip, SbInput, SbInputGroupImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 70rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">Production stream</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Logs viewer</h1>
        </div>
        <div class="d-flex flex-wrap align-items-center gap-2">
          <sb-input-group style="width: 15rem">
            <sb-input-group-addon>
              <svg lucideSearch [size]="14" aria-hidden="true"></svg>
            </sb-input-group-addon>
            <input
              #queryField
              sbInput
              [value]="query()"
              (input)="query.set(queryField.value)"
              placeholder="Filter logs..."
              aria-label="Filter logs"
            />
          </sb-input-group>
          @for (lvl of levels; track lvl) {
            <button sbChip variant="outline" [pressed]="level() === lvl" (pressedChange)="level.set(lvl)">
              {{ lvl }}
            </button>
          }
        </div>
      </header>

      <div class="border font-monospace small" style="border-radius: var(--radius)">
        @for (entry of visible(); track entry.id; let idx = $index) {
          <div [class.border-top]="idx > 0">
            <button
              type="button"
              (click)="openId.set(openId() === entry.id ? null : entry.id)"
              [attr.aria-expanded]="openId() === entry.id"
              class="w-100 text-start border-0 bg-transparent px-3 py-2 d-flex flex-wrap align-items-center gap-3"
              style="cursor: pointer"
            >
              @if (openId() === entry.id) {
                <svg lucideChevronDown [size]="14" aria-hidden="true"></svg>
              } @else {
                <svg lucideChevronRight [size]="14" aria-hidden="true"></svg>
              }
              <span class="fg-3">{{ entry.ts }}</span>
              <span sbBadge [variant]="badgeVariant(entry)">{{ entry.level }}</span>
              <span class="fg-3">{{ entry.service }}</span>
              <span class="fg-body">{{ entry.message }}</span>
            </button>
            @if (openId() === entry.id) {
              <pre class="m-0 px-4 py-3 bg-1 border-top overflow-x-auto" style="font-size: 0.78rem">{{ json(entry) }}</pre>
            }
          </div>
        }
      </div>
    </main>
  `,
})
export class LogsPage {
  protected readonly levels: Level[] = ["All", "INFO", "WARN", "ERROR"];
  protected readonly level = signal<Level>("All");
  protected readonly query = signal("");
  protected readonly openId = signal<string | null>("l3");

  protected readonly visible = computed(() => {
    const q = this.query().toLowerCase();
    const level = this.level();
    return entries.filter(
      (entry) =>
        (level === "All" || entry.level === level) &&
        (entry.message.toLowerCase().includes(q) || entry.service.toLowerCase().includes(q)),
    );
  });

  /** Clicking the pressed chip keeps it pressed, as in React: one level is always selected. */

  protected badgeVariant(entry: Entry): BadgeVariant {
    return entry.level === "ERROR" ? "destructive" : entry.level === "WARN" ? "default" : "outline";
  }

  protected json(entry: Entry) {
    return JSON.stringify(entry.payload, null, 2);
  }
}
