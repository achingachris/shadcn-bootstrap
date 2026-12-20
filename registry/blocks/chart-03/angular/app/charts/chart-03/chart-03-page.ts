import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideArrowDownRight, LucideArrowUpRight } from "@lucide/angular";
import { SbBadge } from "@/components/ui/badge";
import { SbCardImports } from "@/components/ui/card";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbTableImports } from "@/components/ui/table";

const rows = [
  { name: "Acme Cloud", metric: "MRR", value: "$48.2k", change: 8.4, series: [32, 34, 33, 38, 40, 42, 48] },
  { name: "Northwind", metric: "MRR", value: "$31.0k", change: -2.1, series: [36, 35, 34, 33, 32, 31, 31] },
  { name: "Contoso", metric: "MRR", value: "$22.6k", change: 4.7, series: [18, 19, 19, 20, 21, 22, 23] },
  { name: "Fabrikam", metric: "MRR", value: "$17.4k", change: 1.2, series: [16, 16, 17, 16, 17, 17, 17] },
  { name: "Adventure Works", metric: "MRR", value: "$12.1k", change: -5.6, series: [15, 14, 14, 13, 13, 12, 12] },
  { name: "Tailspin", metric: "MRR", value: "$9.8k", change: 11.0, series: [6, 7, 7, 8, 8, 9, 10] },
];

function sparkPath(values: number[], width = 104, height = 28) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const step = width / (values.length - 1);
  const points = values.map((v, i) => {
    const x = i * step;
    const y = height - ((v - min) / span) * (height - 4) - 2;
    return [x, y] as const;
  });
  const line = points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const area = `${line} L${width} ${height} L0 ${height} Z`;
  return { line, area };
}

const trends = rows.map((row) => {
  const down = row.change < 0;
  return {
    ...row,
    ...sparkPath(row.series),
    down,
    changeText: `${Math.abs(row.change).toFixed(1)}%`,
    label: `${row.name} trend, ${down ? "down" : "up"} ${Math.abs(row.change)} percent`,
  };
});

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-chart-03-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideArrowDownRight, LucideArrowUpRight, SbBadge, SbCardImports, SbRow, SbCol, SbTableImports],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div sbRow>
        <div sbCol [span]="12" [lg]="10" style="margin-inline: auto">
          <sb-card>
            <sb-card-header>
              <sb-card-title>Account trends</sb-card-title>
              <sb-card-description>Monthly recurring revenue with a 7-point sparkline</sb-card-description>
            </sb-card-header>
            <sb-card-content class="p-0">
              <sb-table>
                <thead sbTableHeader>
                  <tr sbTableRow>
                    <th sbTableHead>Account</th>
                    <th sbTableHead class="text-end">MRR</th>
                    <th sbTableHead class="text-end">Change</th>
                    <th sbTableHead class="text-end">Trend</th>
                  </tr>
                </thead>
                <tbody sbTableBody>
                  @for (row of trends; track row.name) {
                    <tr sbTableRow>
                      <td sbTableCell class="fw-medium">{{ row.name }}</td>
                      <td sbTableCell class="text-end font-monospace">{{ row.value }}</td>
                      <td sbTableCell class="text-end">
                        <span sbBadge [variant]="row.down ? 'destructive' : 'secondary'" class="gap-1">
                          @if (row.down) {
                            <svg lucideArrowDownRight [size]="12" aria-hidden="true"></svg>
                          } @else {
                            <svg lucideArrowUpRight [size]="12" aria-hidden="true"></svg>
                          }
                          {{ row.changeText }}
                        </span>
                      </td>
                      <td sbTableCell class="text-end">
                        <svg class="spark" [class.down]="row.down" viewBox="0 0 104 28" role="img" [attr.aria-label]="row.label">
                          <path class="fill" [attr.d]="row.area" />
                          <path class="line" [attr.d]="row.line" />
                        </svg>
                      </td>
                    </tr>
                  }
                </tbody>
              </sb-table>
            </sb-card-content>
          </sb-card>
        </div>
      </div>
    </section>
  `,
  styles: `
    @layer custom {
      .spark {
        display: block;
        width: 6.5rem;
        height: 1.75rem;
      }

      .line {
        fill: none;
        stroke: var(--chart-1);
        stroke-width: 1.5;
        stroke-linecap: round;
        stroke-linejoin: round;
      }

      .fill {
        fill: color-mix(in oklab, var(--chart-1) 18%, transparent);
        stroke: none;
      }

      .down .line {
        stroke: var(--chart-5);
      }

      .down .fill {
        fill: color-mix(in oklab, var(--chart-5) 18%, transparent);
      }
    }
  `,
})
export class Chart03Page {
  protected readonly trends = trends;
}
