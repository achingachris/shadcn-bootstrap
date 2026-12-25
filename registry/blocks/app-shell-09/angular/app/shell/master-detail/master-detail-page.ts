import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideArrowLeft, LucideSearch } from "@lucide/angular";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbInput } from "@/components/ui/input";

const records = [
  { id: "INC-204", title: "Webhook retry delay on eu-west", severity: "High", owner: "Samir Rahman", updated: "8m ago", summary: "Elevated p99 delivery latency for outgoing webhooks in Frankfurt. Queue depth is draining after scaling workers from 6 to 10." },
  { id: "INC-203", title: "PDF export font fallback for Arabic", severity: "Medium", owner: "Mei Lin", updated: "2h ago", summary: "Exported weekly briefs dropped bold weights when RTL headings were present. Fixed by bundling the static font weight in the worker image." },
  { id: "INC-202", title: "SSO callback redirect loop on Safari", severity: "High", owner: "Jordan Kim", updated: "Yesterday", summary: "Strict cookie partitioning cleared the transient OIDC state parameter. Switched to PKCE session storage." },
  { id: "INC-201", title: "CSV import skipped trailing blank column", severity: "Low", owner: "Amina Okonkwo", updated: "3d ago", summary: "Updated parser to preserve explicit null values on the final column." },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-master-detail-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideArrowLeft, LucideSearch, SbBadge, SbButton, SbInput],
  host: { class: "d-contents" },
  template: `
    <div class="wrap" [attr.data-detail]="mobileDetail() ? 'true' : null">
      <aside class="master" aria-label="Incident list">
        <div class="p-3 border-bottom d-flex flex-column gap-2">
          <div class="d-flex align-items-center justify-content-between">
            <h1 class="h5 mb-0">Incidents</h1>
            <span class="fg-3 small" style="font-variant-numeric: tabular-nums">{{ visible().length }}</span>
          </div>
          <div class="d-flex align-items-center gap-2 border px-2" style="border-radius: var(--radius)">
            <svg lucideSearch [size]="14" class="fg-3 flex-shrink-0" aria-hidden="true"></svg>
            <input
              sbInput
              aria-label="Filter incidents"
              placeholder="Filter by ID or title"
              [value]="query()"
              (input)="onQuery($event)"
              class="border-0 shadow-none form-control-sm px-0"
            />
          </div>
        </div>

        <ul class="list-unstyled mb-0">
          @for (item of visible(); track item.id) {
            <li class="border-bottom">
              <button
                type="button"
                class="w-100 text-start border-0 p-3 d-flex flex-column gap-1"
                [style]="{
                  background: item.id === current().id ? 'var(--muted)' : 'transparent',
                  color: 'var(--foreground)',
                  cursor: 'pointer'
                }"
                (click)="select(item.id)"
              >
                <div class="d-flex align-items-center justify-content-between gap-2 w-100">
                  <span class="font-monospace small fg-3">{{ item.id }}</span>
                  <span sbBadge [variant]="item.severity === 'High' ? 'destructive' : 'outline'">{{ item.severity }}</span>
                </div>
                <p class="mb-0 small fw-medium">{{ item.title }}</p>
                <p class="mb-0 fg-3" style="font-size: 0.75rem">{{ item.owner }} · {{ item.updated }}</p>
              </button>
            </li>
          }
        </ul>
      </aside>

      <main class="detail">
        <div class="md:d-none mb-3">
          <button sbButton type="button" variant="ghost" size="sm" class="px-0" (click)="mobileDetail.set(false)">
            <svg lucideArrowLeft [size]="14" aria-hidden="true"></svg>
            Back to list
          </button>
        </div>

        <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 border-bottom pb-3 mb-4">
          <div class="d-flex align-items-center gap-2">
            <span class="font-monospace small fg-3">{{ current().id }}</span>
            <span sbBadge [variant]="current().severity === 'High' ? 'destructive' : 'outline'">{{ current().severity }} severity</span>
          </div>
          <span class="fg-3 small">Updated {{ current().updated }}</span>
        </div>

        <h2 class="h3 mb-3" style="letter-spacing: -0.03em">{{ current().title }}</h2>
        <p class="mb-4" style="max-width: 42rem; line-height: 1.65">{{ current().summary }}</p>

        <dl class="d-grid grid-cols-1 sm:grid-cols-2 gap-3 border-top pt-4 mb-0 small" style="max-width: 30rem">
          <div>
            <dt class="fg-3 fw-normal">Incident owner</dt>
            <dd class="mb-0 fw-medium">{{ current().owner }}</dd>
          </div>
          <div>
            <dt class="fg-3 fw-normal">Status</dt>
            <dd class="mb-0 fw-medium">Monitoring fix</dd>
          </div>
        </dl>
      </main>
    </div>
  `,
  styles: `
    @layer custom {
      .wrap {
        display: grid;
        grid-template-columns: 21rem 1fr;
        min-height: 100vh;
        background: var(--background);
      }

      .master {
        border-inline-end: 1px solid var(--border);
      }

      .detail {
        padding: 1.75rem 2rem;
        min-width: 0;
      }

      @media (max-width: 767.98px) {
        .wrap {
          grid-template-columns: 1fr;
        }

        .master {
          border-inline-end: 0;
        }

        .detail {
          display: none;
        }

        .wrap[data-detail="true"] .master {
          display: none;
        }

        .wrap[data-detail="true"] .detail {
          display: block;
        }
      }
    }
  `,
})
export class MasterDetailPage {
  protected readonly query = signal("");
  protected readonly selectedId = signal("INC-204");
  protected readonly mobileDetail = signal(false);

  protected readonly visible = computed(() => {
    const q = this.query().toLowerCase();
    return records.filter((r) => r.title.toLowerCase().includes(q) || r.id.toLowerCase().includes(q));
  });
  protected readonly current = computed(() => records.find((r) => r.id === this.selectedId()) ?? records[0]);

  protected onQuery(event: Event) {
    this.query.set((event.target as HTMLInputElement).value);
  }

  protected select(id: string) {
    this.selectedId.set(id);
    this.mobileDetail.set(true);
  }
}
