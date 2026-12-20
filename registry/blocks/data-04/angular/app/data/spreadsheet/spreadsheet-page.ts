import { ChangeDetectionStrategy, Component, signal } from "@angular/core";

import { SbInput } from "@/components/ui/input";

const cols = ["A", "B", "C", "D"] as const;
const rowHeaders = ["Item", "Q1 ($)", "Q2 ($)", "Q3 ($)"];

const initialGrid = [
  ["Compute", "14200", "15800", "16400"],
  ["Storage", "4800", "5100", "5600"],
  ["Bandwidth", "3100", "3450", "3900"],
  ["Observability", "2400", "2400", "2750"],
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-spreadsheet-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbInput],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 66rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-2">
        <div>
          <p class="fg-3 small mb-1">Infrastructure forecast</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Spreadsheet grid</h1>
        </div>
        <div class="d-flex align-items-center gap-2 border px-3 py-1 small font-monospace" style="border-radius: var(--radius)">
          <span class="fg-3">{{ cols[active().c] }}{{ active().r + 1 }}</span>
          <span class="border-start ps-2">{{ grid()[active().r][active().c] }}</span>
        </div>
      </header>

      <div class="border overflow-x-auto" style="border-radius: var(--radius)">
        <table class="table table-bordered mb-0">
          <thead>
            <tr class="bg-1 small fg-3">
              <th scope="col" style="width: 2.5rem" class="text-center font-monospace">#</th>
              @for (label of rowHeaders; track label; let i = $index) {
                <th scope="col"><span class="font-monospace me-2">{{ cols[i] }}</span>{{ label }}</th>
              }
              <th scope="col" class="text-end font-monospace">E · Total</th>
            </tr>
          </thead>
          <tbody>
            @for (row of grid(); track $index; let r = $index) {
              <tr>
                <th scope="row" class="text-center font-monospace small fg-3 bg-1 align-middle">{{ r + 1 }}</th>
                @for (cell of row; track $index; let c = $index) {
                  <td class="p-1">
                    <input
                      #cellField
                      sbInput
                      [value]="cell"
                      (focus)="active.set({ r: r, c: c })"
                      (input)="updateCell(r, c, cellField.value)"
                      [attr.aria-label]="'Cell ' + cols[c] + (r + 1)"
                      class="border-0 shadow-none"
                      [class.text-end]="c > 0"
                      [class.font-monospace]="c > 0"
                      [class.fw-medium]="c === 0"
                    />
                  </td>
                }
                <td class="text-end font-monospace align-middle fw-medium bg-1">\${{ rowSum(r).toLocaleString() }}</td>
              </tr>
            }
          </tbody>
          <tfoot>
            <tr class="bg-1 fw-semibold">
              <td class="text-center font-monospace small fg-3">Σ</td>
              <td>Subtotal</td>
              @for (c of quarters; track c) {
                <td class="text-end font-monospace">\${{ colSum(c).toLocaleString() }}</td>
              }
              <td class="text-end font-monospace">\${{ (colSum(1) + colSum(2) + colSum(3)).toLocaleString() }}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </main>
  `,
})
export class SpreadsheetPage {
  protected readonly cols = cols;
  protected readonly rowHeaders = rowHeaders;
  protected readonly quarters = [1, 2, 3];
  protected readonly grid = signal(initialGrid);
  protected readonly active = signal<{ r: number; c: number }>({ r: 0, c: 1 });

  protected updateCell(r: number, c: number, value: string) {
    this.grid.update((prev) => prev.map((row, ri) => (ri === r ? row.map((cell, ci) => (ci === c ? value : cell)) : row)));
  }

  protected colSum(c: number) {
    return this.grid().reduce((sum, row) => sum + (Number(row[c]) || 0), 0);
  }

  protected rowSum(r: number) {
    return [1, 2, 3].reduce((sum, c) => sum + (Number(this.grid()[r][c]) || 0), 0);
  }
}
