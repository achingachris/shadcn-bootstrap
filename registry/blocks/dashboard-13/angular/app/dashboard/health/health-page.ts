import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideActivity, LucideCpu, LucideDynamicIcon, LucideHardDrive, LucideServer } from "@lucide/angular";
import { SbBadge } from "@/components/ui/badge";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbProgress } from "@/components/ui/progress";
import { SbTableImports } from "@/components/ui/table";

const telemetry = [
  { label: "Global uptime", value: "99.98%", note: "30-day rolling SLA", icon: LucideActivity },
  { label: "API p95 latency", value: "138 ms", note: "Target under 200 ms", icon: LucideServer },
  { label: "Cluster CPU", value: "44%", note: "32 nodes healthy", icon: LucideCpu },
  { label: "Error rate", value: "0.08%", note: "5xx over 24h", icon: LucideHardDrive },
];

const regions = [
  { id: "us-east-1", location: "Virginia", latency: "84 ms", cpu: 41, status: "Healthy" },
  { id: "eu-west-1", location: "Frankfurt", latency: "192 ms", cpu: 78, status: "Elevated" },
  { id: "ap-south-1", location: "Singapore", latency: "118 ms", cpu: 36, status: "Healthy" },
  { id: "sa-east-1", location: "Sao Paulo", latency: "134 ms", cpu: 29, status: "Healthy" },
];

// Each card's icon comes from its data, so it renders through Lucide's dynamic icon (svg[lucideIcon]).
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-health-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideDynamicIcon, SbBadge, SbRow, SbCol, SbProgress, SbTableImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 70rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-2">
        <div>
          <p class="fg-3 small mb-1">Infrastructure</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">System health</h1>
        </div>
        <span sbBadge variant="outline">All critical checks passing</span>
      </header>

      <div sbRow class="g-3">
        @for (item of telemetry; track item.label) {
          <div sbCol [span]="6" [lg]="3">
            <article class="border p-4 h-100 d-flex flex-column gap-2" style="border-radius: var(--radius)">
              <div class="d-flex align-items-center justify-content-between fg-3 small">
                <span>{{ item.label }}</span>
                <svg [lucideIcon]="item.icon" [size]="14" aria-hidden="true"></svg>
              </div>
              <strong class="h3 mb-0" style="letter-spacing: -0.03em; font-variant-numeric: tabular-nums">{{ item.value }}</strong>
              <span class="fg-3 small">{{ item.note }}</span>
            </article>
          </div>
        }
      </div>

      <div class="border" style="border-radius: var(--radius)">
        <sb-table>
          <thead sbTableHeader>
            <tr sbTableRow>
              <th sbTableHead>Region</th>
              <th sbTableHead>Location</th>
              <th sbTableHead class="text-end">p95 latency</th>
              <th sbTableHead style="min-width: 10rem">CPU utilization</th>
              <th sbTableHead>Status</th>
            </tr>
          </thead>
          <tbody sbTableBody>
            @for (region of regions; track region.id) {
              <tr sbTableRow>
                <td sbTableCell class="font-monospace small fw-medium">{{ region.id }}</td>
                <td sbTableCell>{{ region.location }}</td>
                <td sbTableCell class="text-end font-monospace">{{ region.latency }}</td>
                <td sbTableCell>
                  <div class="d-flex align-items-center gap-2">
                    <sb-progress [value]="region.cpu" [attr.aria-label]="region.id + ' CPU ' + region.cpu + '%'" />
                    <span class="fg-3 small font-monospace">{{ region.cpu }}%</span>
                  </div>
                </td>
                <td sbTableCell>
                  <span sbBadge [variant]="region.status === 'Elevated' ? 'destructive' : 'outline'">{{ region.status }}</span>
                </td>
              </tr>
            }
          </tbody>
        </sb-table>
      </div>
    </main>
  `,
})
export class HealthPage {
  protected readonly telemetry = telemetry;
  protected readonly regions = regions;
}
