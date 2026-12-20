import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideExternalLink, LucideRefreshCw } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbTableImports } from "@/components/ui/table";

type Status = "Ready" | "Building" | "Error" | "Canceled";

interface Deployment {
  id: string;
  env: string;
  status: Status;
  commit: string;
  message: string;
  author: string;
  duration: string;
  when: string;
}

const seed: Deployment[] = [
  {
    id: "d1",
    env: "Production",
    status: "Ready",
    commit: "a91c2e4",
    message: "feat(blocks): productivity set",
    author: "Amara",
    duration: "41s",
    when: "8m ago",
  },
  {
    id: "d2",
    env: "Preview",
    status: "Building",
    commit: "7fb31aa",
    message: "fix(docs): calendar booking copy",
    author: "Noah",
    duration: "—",
    when: "Just now",
  },
  {
    id: "d3",
    env: "Preview",
    status: "Ready",
    commit: "c4e0192",
    message: "chore: regenerate chart examples",
    author: "Priya",
    duration: "38s",
    when: "1h ago",
  },
  {
    id: "d4",
    env: "Production",
    status: "Error",
    commit: "55d0bc1",
    message: "feat(cli): draft add command",
    author: "Claire",
    duration: "1m 12s",
    when: "Yesterday",
  },
  {
    id: "d5",
    env: "Staging",
    status: "Canceled",
    commit: "9aa1ef0",
    message: "wip: incident timeline",
    author: "Amara",
    duration: "12s",
    when: "Yesterday",
  },
];

const statusVariant: Record<Status, "default" | "secondary" | "destructive" | "outline"> = {
  Ready: "secondary",
  Building: "outline",
  Error: "destructive",
  Canceled: "outline",
};

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-deployments-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideExternalLink, LucideRefreshCw, SbBadge, SbButton, SbTableImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 74rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">shadcn-bootstrap</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Deployments</h1>
        </div>
        <div class="d-flex flex-wrap gap-2">
          @for (item of filters; track item) {
            <button
              sbButton
              type="button"
              size="sm"
              [variant]="filter() === item ? 'secondary' : 'outline'"
              (click)="filter.set(item)"
            >
              {{ item }}
            </button>
          }
          <button sbButton type="button" size="sm" variant="outline">
            <svg lucideRefreshCw [size]="14" aria-hidden="true"></svg>
            Refresh
          </button>
        </div>
      </header>

      <div class="border overflow-x-auto" style="border-radius: var(--radius)">
        <sb-table>
          <thead sbTableHeader>
            <tr sbTableRow>
              <th sbTableHead>Status</th>
              <th sbTableHead>Environment</th>
              <th sbTableHead>Commit</th>
              <th sbTableHead>Duration</th>
              <th sbTableHead>When</th>
              <th sbTableHead class="text-end">Open</th>
            </tr>
          </thead>
          <tbody sbTableBody>
            @for (row of visible(); track row.id) {
              <tr sbTableRow>
                <td sbTableCell>
                  <span sbBadge [variant]="statusVariant[row.status]">{{ row.status }}</span>
                </td>
                <td sbTableCell>{{ row.env }}</td>
                <td sbTableCell>
                  <div class="d-flex flex-column">
                    <span class="font-monospace small">{{ row.commit }}</span>
                    <span class="fg-3" style="font-size: 0.75rem">{{ row.message }} · {{ row.author }}</span>
                  </div>
                </td>
                <td sbTableCell class="font-monospace small">{{ row.duration }}</td>
                <td sbTableCell class="fg-3 small">{{ row.when }}</td>
                <td sbTableCell class="text-end">
                  <button
                    sbButton
                    type="button"
                    size="icon-sm"
                    variant="ghost"
                    [attr.aria-label]="'Open deployment ' + row.commit"
                  >
                    <svg lucideExternalLink [size]="14" aria-hidden="true"></svg>
                  </button>
                </td>
              </tr>
            } @empty {
              <tr sbTableRow>
                <td sbTableCell colspan="6" class="fg-3 small text-center py-5">No deployments for this filter.</td>
              </tr>
            }
          </tbody>
        </sb-table>
      </div>
    </main>
  `,
})
export class DeploymentsPage {
  protected readonly filters = ["All", "Ready", "Building", "Error", "Canceled"] as const;
  protected readonly statusVariant = statusVariant;
  protected readonly filter = signal<"All" | Status>("All");
  protected readonly visible = computed(() =>
    seed.filter((row) => this.filter() === "All" || row.status === this.filter()),
  );
}
