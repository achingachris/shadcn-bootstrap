import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideSend } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbInput } from "@/components/ui/input";
import { SbTableImports } from "@/components/ui/table";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

interface Row {
  id: string;
  project: string;
  hours: number[];
}

const seed: Row[] = [
  { id: "r1", project: "Blocks catalog", hours: [6, 5, 7, 4, 3, 0, 0] },
  { id: "r2", project: "Theme generator", hours: [1, 2, 0, 3, 2, 0, 0] },
  { id: "r3", project: "Docs coverage", hours: [1, 1, 1, 1, 2, 0, 0] },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-timesheet-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideSend, SbBadge, SbButton, SbInput, SbTableImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 78rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">Week of Mar 9</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Timesheet</h1>
        </div>
        <div class="d-flex align-items-center gap-2">
          <span sbBadge variant="outline">{{ weekTotal() }}h total</span>
          <button
            sbButton
            type="button"
            size="sm"
            [disabled]="submitted() || weekTotal() === 0"
            (click)="submitted.set(true)"
          >
            <svg lucideSend [size]="14" aria-hidden="true"></svg>
            {{ submitted() ? "Submitted" : "Submit week" }}
          </button>
        </div>
      </header>

      <div class="border overflow-x-auto" style="border-radius: var(--radius)">
        <sb-table>
          <thead sbTableHeader>
            <tr sbTableRow>
              <th sbTableHead>Project</th>
              @for (day of days; track day) {
                <th sbTableHead class="text-center" style="min-width: 4.5rem">{{ day }}</th>
              }
              <th sbTableHead class="text-end">Row</th>
            </tr>
          </thead>
          <tbody sbTableBody>
            @for (row of rows(); track row.id) {
              <tr sbTableRow>
                <td sbTableCell class="fw-medium">{{ row.project }}</td>
                @for (hour of row.hours; track $index; let dayIndex = $index) {
                  <td sbTableCell>
                    <input
                      sbInput
                      type="number"
                      min="0"
                      max="24"
                      step="0.5"
                      [value]="hour"
                      (input)="setHour(row.id, dayIndex, $event)"
                      [attr.aria-label]="row.project + ' ' + days[dayIndex] + ' hours'"
                      class="text-center"
                      style="width: 4.25rem; margin-inline: auto"
                    />
                  </td>
                }
                <td sbTableCell class="text-end font-monospace small">{{ rowTotal(row) }}</td>
              </tr>
            }
          </tbody>
          <tfoot sbTableFooter>
            <tr sbTableRow>
              <td sbTableCell class="fw-medium">Daily total</td>
              @for (total of dayTotals(); track $index) {
                <td sbTableCell class="text-center font-monospace small">{{ total }}</td>
              }
              <td sbTableCell class="text-end font-monospace small fw-medium">{{ weekTotal() }}</td>
            </tr>
          </tfoot>
        </sb-table>
      </div>

      @if (submitted()) {
        <p class="small mb-0 fw-medium" role="status">Timesheet submitted for approval.</p>
      }
    </main>
  `,
})
export class TimesheetPage {
  protected readonly days = days;

  protected readonly rows = signal<Row[]>(seed);
  protected readonly submitted = signal(false);

  protected readonly dayTotals = computed(() =>
    days.map((_, dayIndex) => this.rows().reduce((sum, row) => sum + (row.hours[dayIndex] || 0), 0)),
  );
  protected readonly weekTotal = computed(() => this.dayTotals().reduce((a, b) => a + b, 0));

  protected rowTotal(row: Row) {
    return row.hours.reduce((a, b) => a + b, 0);
  }

  protected setHour(rowId: string, dayIndex: number, event: Event) {
    const input = event.target as HTMLInputElement;
    const next = Number(input.value);
    const hours = Number.isFinite(next) ? Math.max(0, Math.min(24, next)) : 0;
    // Keep the field on the clamped value, as React's controlled input does, even when the state doesn't change.
    if (hours !== next) input.value = String(hours);
    this.rows.update((prev) =>
      prev.map((row) =>
        row.id === rowId ? { ...row, hours: row.hours.map((h, i) => (i === dayIndex ? hours : h)) } : row,
      ),
    );
    this.submitted.set(false);
  }
}
