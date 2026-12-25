import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";

import { SbButton } from "@/components/ui/button";
import { SbTableImports } from "@/components/ui/table";

const records = [
  { region: "North America", plan: "Enterprise", q1: 120, q2: 145, q3: 160 },
  { region: "North America", plan: "Team", q1: 64, q2: 72, q3: 80 },
  { region: "Europe", plan: "Enterprise", q1: 92, q2: 108, q3: 118 },
  { region: "Europe", plan: "Team", q1: 51, q2: 59, q3: 66 },
  { region: "Asia-Pacific", plan: "Enterprise", q1: 48, q2: 61, q3: 74 },
  { region: "Asia-Pacific", plan: "Team", q1: 33, q2: 40, q3: 49 },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-pivot-table-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbTableImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 62rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">ARR bookings ($k)</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Pivot table</h1>
        </div>
        <div class="d-inline-flex border p-1 gap-1" style="border-radius: var(--radius)" role="group" aria-label="Group rows by">
          <button sbButton type="button" size="sm" [variant]="groupBy() === 'region' ? 'default' : 'ghost'" (click)="groupBy.set('region')">
            Group by region
          </button>
          <button sbButton type="button" size="sm" [variant]="groupBy() === 'plan' ? 'default' : 'ghost'" (click)="groupBy.set('plan')">
            Group by plan
          </button>
        </div>
      </header>

      <div class="border" style="border-radius: var(--radius)">
        <sb-table>
          <thead sbTableHeader>
            <tr sbTableRow>
              <th sbTableHead>{{ groupBy() === "region" ? "Region" : "Plan tier" }}</th>
              <th sbTableHead class="text-end">Q1</th>
              <th sbTableHead class="text-end">Q2</th>
              <th sbTableHead class="text-end">Q3</th>
              <th sbTableHead class="text-end">Row total</th>
            </tr>
          </thead>
          <tbody sbTableBody>
            @for (row of grouped(); track row.key) {
              <tr sbTableRow>
                <td sbTableCell class="fw-medium">{{ row.key }}</td>
                <td sbTableCell class="text-end font-monospace">\${{ row.q1 }}k</td>
                <td sbTableCell class="text-end font-monospace">\${{ row.q2 }}k</td>
                <td sbTableCell class="text-end font-monospace">\${{ row.q3 }}k</td>
                <td sbTableCell class="text-end font-monospace fw-semibold">\${{ row.total }}k</td>
              </tr>
            }
            <tr sbTableRow class="bg-1 fw-semibold">
              <td sbTableCell>Grand total</td>
              <td sbTableCell class="text-end font-monospace">\${{ totals().q1 }}k</td>
              <td sbTableCell class="text-end font-monospace">\${{ totals().q2 }}k</td>
              <td sbTableCell class="text-end font-monospace">\${{ totals().q3 }}k</td>
              <td sbTableCell class="text-end font-monospace">\${{ totals().total }}k</td>
            </tr>
          </tbody>
        </sb-table>
      </div>
    </main>
  `,
})
export class PivotTablePage {
  protected readonly groupBy = signal<"region" | "plan">("region");

  protected readonly grouped = computed(() => {
    const groupBy = this.groupBy();
    const keys = Array.from(new Set(records.map((r) => r[groupBy])));
    return keys.map((key) => {
      const items = records.filter((r) => r[groupBy] === key);
      const q1 = items.reduce((s, r) => s + r.q1, 0);
      const q2 = items.reduce((s, r) => s + r.q2, 0);
      const q3 = items.reduce((s, r) => s + r.q3, 0);
      return { key, q1, q2, q3, total: q1 + q2 + q3 };
    });
  });

  protected readonly totals = computed(() =>
    this.grouped().reduce(
      (acc, g) => ({ q1: acc.q1 + g.q1, q2: acc.q2 + g.q2, q3: acc.q3 + g.q3, total: acc.total + g.total }),
      { q1: 0, q2: 0, q3: 0, total: 0 },
    ),
  );
}
