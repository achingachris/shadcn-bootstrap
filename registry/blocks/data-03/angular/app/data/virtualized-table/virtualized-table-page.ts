import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";

import { SbBadge, type BadgeVariant } from "@/components/ui/badge";

const TOTAL_ROWS = 1000;
const ROW_HEIGHT = 40;
const VIEWPORT_HEIGHT = 360;
const OVERSCAN = 4;

const statuses = ["200 OK", "201 Created", "204 No Content", "429 Throttled", "502 Bad Gateway"] as const;
const paths = ["/v2/events", "/v2/invoices", "/v2/users/sync", "/v2/webhooks/deliver", "/v2/tokens/verify"] as const;

const allRows = Array.from({ length: TOTAL_ROWS }, (_, i) => ({
  id: `EVT-${String(10000 - i)}`,
  path: paths[i % paths.length],
  status: statuses[i % 17 === 0 ? 4 : i % 11 === 0 ? 3 : i % 3],
  latency: `${24 + ((i * 37) % 210)} ms`,
  region: i % 2 === 0 ? "us-east-1" : "eu-west-1",
}));

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-virtualized-table-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbBadge],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 68rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-2">
        <div>
          <p class="fg-3 small mb-1">High-volume stream</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Sticky header and virtualized table</h1>
        </div>
        <span class="fg-3 small font-monospace">
          Rendering rows {{ startIndex() + 1 }} to {{ endIndex() }} of {{ totalRows.toLocaleString() }}
        </span>
      </header>

      <div
        class="border overflow-auto"
        style="border-radius: var(--radius)"
        [style.height.px]="viewportHeight + 44"
        (scroll)="onScroll($event)"
        tabindex="0"
        aria-label="Virtualized request log table"
      >
        <table class="table mb-0">
          <thead style="position: sticky; top: 0; z-index: 1; background: var(--background)">
            <tr>
              <th scope="col">Event ID</th>
              <th scope="col">Endpoint</th>
              <th scope="col">Region</th>
              <th scope="col">Status</th>
              <th scope="col" class="text-end">Latency</th>
            </tr>
          </thead>
          <tbody>
            @if (topPad() > 0) {
              <tr aria-hidden="true">
                <td colspan="5" style="padding: 0; border: 0" [style.height.px]="topPad()"></td>
              </tr>
            }
            @for (row of slice(); track row.id) {
              <tr [style.height.px]="rowHeight">
                <td class="font-monospace small fw-medium">{{ row.id }}</td>
                <td class="font-monospace small">{{ row.path }}</td>
                <td class="font-monospace small fg-3">{{ row.region }}</td>
                <td>
                  <span sbBadge [variant]="statusVariant(row.status)">{{ row.status }}</span>
                </td>
                <td class="text-end font-monospace small">{{ row.latency }}</td>
              </tr>
            }
            @if (bottomPad() > 0) {
              <tr aria-hidden="true">
                <td colspan="5" style="padding: 0; border: 0" [style.height.px]="bottomPad()"></td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </main>
  `,
})
export class VirtualizedTablePage {
  protected readonly totalRows = TOTAL_ROWS;
  protected readonly rowHeight = ROW_HEIGHT;
  protected readonly viewportHeight = VIEWPORT_HEIGHT;
  protected readonly scrollTop = signal(0);

  protected readonly startIndex = computed(() => Math.max(0, Math.floor(this.scrollTop() / ROW_HEIGHT) - OVERSCAN));
  private readonly visibleCount = Math.ceil(VIEWPORT_HEIGHT / ROW_HEIGHT) + OVERSCAN * 2;
  protected readonly endIndex = computed(() => Math.min(TOTAL_ROWS, this.startIndex() + this.visibleCount));
  protected readonly slice = computed(() => allRows.slice(this.startIndex(), this.endIndex()));

  protected readonly topPad = computed(() => this.startIndex() * ROW_HEIGHT);
  protected readonly bottomPad = computed(() => (TOTAL_ROWS - this.endIndex()) * ROW_HEIGHT);

  protected onScroll(event: Event) {
    this.scrollTop.set((event.currentTarget as HTMLElement).scrollTop);
  }

  protected statusVariant(status: string): BadgeVariant {
    return status.startsWith("5") ? "destructive" : status.startsWith("4") ? "default" : "outline";
  }
}
