import { ChangeDetectionStrategy, Component, computed, signal, type WritableSignal } from "@angular/core";
import { LucidePlay } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCheckbox } from "@/components/ui/checkbox";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbTableImports } from "@/components/ui/table";

const dimensions = ["Project", "Owner", "Week"] as const;
const measures = ["Hours", "Tasks closed", "Incidents"] as const;

const raw = [
  { project: "Blocks catalog", owner: "Amara", week: "W10", hours: 38, tasks: 12, incidents: 0 },
  { project: "Blocks catalog", owner: "Noah", week: "W10", hours: 22, tasks: 7, incidents: 1 },
  { project: "Theme generator", owner: "Noah", week: "W10", hours: 18, tasks: 4, incidents: 0 },
  { project: "Docs coverage", owner: "Priya", week: "W11", hours: 30, tasks: 9, incidents: 0 },
  { project: "CLI scaffolding", owner: "Claire", week: "W11", hours: 16, tasks: 3, incidents: 2 },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-reports-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucidePlay, SbBadge, SbButton, SbCheckbox, SbRow, SbCol, SbTableImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 74rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">Analytics</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Report builder</h1>
        </div>
        <button
          sbButton
          type="button"
          size="sm"
          [disabled]="dims().length === 0 || meas().length === 0"
          (click)="ran.set(true)"
        >
          <svg lucidePlay [size]="14" aria-hidden="true"></svg>
          Run preview
        </button>
      </header>

      <div sbRow class="g-4">
        <div sbCol [md]="4" class="d-flex flex-column gap-4">
          <section class="border p-4 d-flex flex-column gap-3" style="border-radius: var(--radius)">
            <h2 class="h6 mb-0">Dimensions</h2>
            @for (dim of dimensions; track dim) {
              <label class="d-flex align-items-center gap-2 small" style="cursor: pointer">
                <input type="checkbox" sbCheckbox [checked]="dims().includes(dim)" (change)="toggle(dims, dim)" />
                {{ dim }}
              </label>
            }
          </section>
          <section class="border p-4 d-flex flex-column gap-3" style="border-radius: var(--radius)">
            <h2 class="h6 mb-0">Measures</h2>
            @for (measure of measures; track measure) {
              <label class="d-flex align-items-center gap-2 small" style="cursor: pointer">
                <input type="checkbox" sbCheckbox [checked]="meas().includes(measure)" (change)="toggle(meas, measure)" />
                {{ measure }}
              </label>
            }
          </section>
        </div>

        <div sbCol [md]="8">
          <div class="border overflow-x-auto" style="border-radius: var(--radius)">
            <div class="px-4 py-3 border-bottom d-flex align-items-center justify-content-between gap-2">
              <h2 class="h6 mb-0">Preview</h2>
              <span sbBadge variant="outline">{{ ran() ? preview().length + " rows" : "Stale" }}</span>
            </div>
            @if (!ran()) {
              <p class="fg-3 small mb-0 p-4">Selection changed. Run preview to refresh the table.</p>
            } @else if (preview().length === 0) {
              <p class="fg-3 small mb-0 p-4">Pick at least one dimension and one measure.</p>
            } @else {
              <sb-table>
                <thead sbTableHeader>
                  <tr sbTableRow>
                    @for (dim of dims(); track dim) {
                      <th sbTableHead>{{ dim }}</th>
                    }
                    @for (measure of meas(); track measure) {
                      <th sbTableHead class="text-end">{{ measure }}</th>
                    }
                  </tr>
                </thead>
                <tbody sbTableBody>
                  @for (row of preview(); track $index) {
                    <tr sbTableRow>
                      @for (key of row.keys; track $index) {
                        <td sbTableCell>{{ key }}</td>
                      }
                      @for (value of row.values; track $index) {
                        <td sbTableCell class="text-end font-monospace small">{{ value }}</td>
                      }
                    </tr>
                  }
                </tbody>
              </sb-table>
            }
          </div>
        </div>
      </div>
    </main>
  `,
})
export class ReportsPage {
  protected readonly dimensions = dimensions;
  protected readonly measures = measures;
  protected readonly dims = signal<string[]>(["Project", "Owner"]);
  protected readonly meas = signal<string[]>(["Hours", "Tasks closed"]);
  protected readonly ran = signal(true);

  protected readonly preview = computed(() => {
    if (!this.ran()) return [];
    const dims = this.dims();
    const meas = this.meas();
    return raw.map((row) => ({
      keys: dims.map((dim) => {
        if (dim === "Project") return row.project;
        if (dim === "Owner") return row.owner;
        return row.week;
      }),
      values: meas.map((measure) => {
        if (measure === "Hours") return row.hours;
        if (measure === "Tasks closed") return row.tasks;
        return row.incidents;
      }),
    }));
  });

  protected toggle(list: WritableSignal<string[]>, value: string) {
    list.update((items) => (items.includes(value) ? items.filter((item) => item !== value) : [...items, value]));
    this.ran.set(false);
  }
}
