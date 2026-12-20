import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideCheck, LucideMinus } from "@lucide/angular";

import { SbSwitch } from "@/components/ui/switch";
import { SbTableImports } from "@/components/ui/table";

const specs: { feature: string; starter: boolean | string; team: boolean | string; enterprise: boolean | string }[] = [
  { feature: "Unlimited projects", starter: true, team: true, enterprise: true },
  { feature: "Custom domains", starter: "3", team: "25", enterprise: "Unlimited" },
  { feature: "SAML SSO & SCIM", starter: false, team: false, enterprise: true },
  { feature: "Audit log retention", starter: "7 days", team: "90 days", enterprise: "7 years" },
  { feature: "Data residency (EU / US)", starter: false, team: true, enterprise: true },
  { feature: "99.99% uptime SLA", starter: false, team: false, enterprise: true },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
// One cell per plan; React renders each with its CellValue helper.
@Component({
  selector: "app-comparison-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheck, LucideMinus, SbSwitch, SbTableImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 66rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">Plan capabilities</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Comparison table</h1>
        </div>
        <label class="d-inline-flex align-items-center gap-2 small" style="cursor: pointer">
          <sb-switch [(checked)]="diffOnly" />
          Show differences only
        </label>
      </header>

      <div class="border" style="border-radius: var(--radius)">
        <sb-table>
          <thead sbTableHeader>
            <tr sbTableRow>
              <th sbTableHead style="min-width: 14rem">Specification</th>
              <th sbTableHead>Starter</th>
              <th sbTableHead>Team</th>
              <th sbTableHead>Enterprise</th>
            </tr>
          </thead>
          <tbody sbTableBody>
            @for (row of visible(); track row.feature) {
              <tr sbTableRow>
                <td sbTableCell class="fw-medium">{{ row.feature }}</td>
                @for (plan of plans; track plan) {
                  @let value = row[plan];
                  <td sbTableCell>
                    @if (value === true) {
                      <svg lucideCheck [size]="15" aria-label="Included"></svg>
                    } @else if (value === false) {
                      <svg lucideMinus [size]="15" class="fg-3" aria-label="Not included"></svg>
                    } @else {
                      <span class="font-monospace small">{{ value }}</span>
                    }
                  </td>
                }
              </tr>
            }
          </tbody>
        </sb-table>
      </div>
    </main>
  `,
})
export class ComparisonPage {
  protected readonly plans = ["starter", "team", "enterprise"] as const;
  protected readonly diffOnly = signal(false);

  protected readonly visible = computed(() =>
    this.diffOnly() ? specs.filter((row) => !(row.starter === row.team && row.team === row.enterprise)) : specs,
  );
}
