import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideArrowDown, LucideArrowUp, LucideDownload } from "@lucide/angular";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbTableImports } from "@/components/ui/table";

type Range = "7d" | "30d" | "90d";

const datasets: Record<
  Range,
  {
    kpis: [string, string, string, boolean][];
    bars: [string, number, number][];
    channels: [string, string, string, string][];
  }
> = {
  "7d": {
    kpis: [
      ["Sessions", "48,910", "+9.4%", true],
      ["Signups", "1,842", "+14.1%", true],
      ["Conversion", "3.77%", "+0.4 pts", true],
      ["Avg. latency", "142 ms", "-6.2%", true],
    ],
    bars: [
      ["Mon", 58, 28],
      ["Tue", 74, 38],
      ["Wed", 82, 46],
      ["Thu", 69, 35],
      ["Fri", 91, 52],
      ["Sat", 49, 24],
      ["Sun", 63, 31],
    ],
    channels: [
      ["Organic search", "22,410", "4.2%", "+11%"],
      ["Direct", "13,805", "3.9%", "+6%"],
      ["Product docs", "7,920", "5.1%", "+18%"],
      ["Referrals", "4,775", "2.4%", "-2%"],
    ],
  },
  "30d": {
    kpis: [
      ["Sessions", "194,200", "+12.8%", true],
      ["Signups", "7,410", "+16.3%", true],
      ["Conversion", "3.82%", "+0.5 pts", true],
      ["Avg. latency", "149 ms", "+3.1%", false],
    ],
    bars: [
      ["W1", 62, 34],
      ["W2", 78, 41],
      ["W3", 86, 48],
      ["W4", 94, 56],
    ],
    channels: [
      ["Organic search", "88,120", "4.3%", "+15%"],
      ["Direct", "54,310", "3.8%", "+8%"],
      ["Product docs", "31,940", "5.4%", "+22%"],
      ["Referrals", "19,830", "2.3%", "-4%"],
    ],
  },
  "90d": {
    kpis: [
      ["Sessions", "562,840", "+24.1%", true],
      ["Signups", "21,190", "+28.7%", true],
      ["Conversion", "3.76%", "+0.7 pts", true],
      ["Avg. latency", "156 ms", "-11.4%", true],
    ],
    bars: [
      ["Mar", 66, 36],
      ["Apr", 81, 45],
      ["May", 96, 58],
    ],
    channels: [
      ["Organic search", "261,400", "4.1%", "+26%"],
      ["Direct", "158,920", "3.7%", "+19%"],
      ["Product docs", "91,300", "5.2%", "+31%"],
      ["Referrals", "51,220", "2.5%", "+4%"],
    ],
  },
};

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-analytics-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideArrowDown, LucideArrowUp, LucideDownload, SbBadge, SbButton, SbRow, SbCol, SbTableImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-6" style="max-width: 74rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3 border-bottom pb-4">
        <div>
          <p class="fg-3 small mb-1">Analytics</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Acquisition overview</h1>
        </div>
        <div class="d-flex flex-wrap align-items-center gap-2">
          <div class="d-inline-flex border p-1 gap-1" style="border-radius: var(--radius)" role="group" aria-label="Date range">
            @for (key of ranges; track key) {
              <button sbButton type="button" size="sm" [variant]="range() === key ? 'default' : 'ghost'" (click)="range.set(key)">
                {{ key }}
              </button>
            }
          </div>
          <button sbButton type="button" variant="outline" size="sm">
            <svg lucideDownload [size]="14" aria-hidden="true"></svg>
            Export CSV
          </button>
        </div>
      </header>

      <div sbRow class="g-0 border-bottom">
        @for (kpi of data().kpis; track kpi[0]) {
          <div sbCol [span]="6" [lg]="3" class="pb-4 pe-4">
            <span class="fg-3 small d-block mb-1">{{ kpi[0] }}</span>
            <strong class="h2 d-block mb-1" style="letter-spacing: -0.04em; font-variant-numeric: tabular-nums">
              {{ kpi[1] }}
            </strong>
            <span class="small d-inline-flex align-items-center gap-1 fg-3">
              @if (kpi[3]) {
                <svg lucideArrowUp [size]="13" aria-hidden="true"></svg>
              } @else {
                <svg lucideArrowDown [size]="13" aria-hidden="true"></svg>
              }
              {{ kpi[2] }} vs prior {{ range() }}
            </span>
          </div>
        }
      </div>

      <div sbRow class="g-5">
        <div sbCol [lg]="7">
          <section class="border p-4 h-100 d-flex flex-column justify-content-between gap-4" style="border-radius: var(--radius)">
            <div class="d-flex flex-wrap align-items-center justify-content-between gap-2">
              <div>
                <h2 class="h6 mb-1">Sessions vs signups</h2>
                <p class="fg-3 small mb-0">Normalized share across the selected window.</p>
              </div>
              <div class="d-flex align-items-center gap-3 small fg-3">
                <span class="d-inline-flex align-items-center gap-1">
                  <span style="width: 10px; height: 10px; border-radius: 2px; background: var(--chart-1); display: inline-block"></span>
                  Sessions
                </span>
                <span class="d-inline-flex align-items-center gap-1">
                  <span style="width: 10px; height: 10px; border-radius: 2px; background: var(--chart-2); display: inline-block"></span>
                  Signups
                </span>
              </div>
            </div>

            <div
              class="d-flex align-items-end gap-3"
              style="height: 13rem"
              role="img"
              [attr.aria-label]="'Bar chart for ' + range() + ' sessions and signups'"
            >
              @for (bar of data().bars; track bar[0]) {
                <div class="flex-fill d-flex flex-column align-items-center gap-2 h-100 justify-content-end">
                  <div class="d-flex align-items-end gap-1 w-100 justify-content-center" style="height: 11rem">
                    <span
                      style="width: 42%; max-width: 1.5rem; background: var(--chart-1); border-radius: 3px 3px 0 0"
                      [style.height.%]="bar[1]"
                    ></span>
                    <span
                      style="width: 42%; max-width: 1.5rem; background: var(--chart-2); border-radius: 3px 3px 0 0"
                      [style.height.%]="bar[2]"
                    ></span>
                  </div>
                  <span class="fg-3 small font-monospace">{{ bar[0] }}</span>
                </div>
              }
            </div>
          </section>
        </div>

        <div sbCol [lg]="5">
          <section class="border p-4 h-100" style="border-radius: var(--radius)">
            <div class="d-flex align-items-center justify-content-between mb-3">
              <h2 class="h6 mb-0">Top channels</h2>
              <span sbBadge variant="outline">{{ range() }}</span>
            </div>
            <sb-table>
              <thead sbTableHeader>
                <tr sbTableRow>
                  <th sbTableHead>Channel</th>
                  <th sbTableHead class="text-end">Sessions</th>
                  <th sbTableHead class="text-end">Conv.</th>
                  <th sbTableHead class="text-end">Delta</th>
                </tr>
              </thead>
              <tbody sbTableBody>
                @for (row of data().channels; track row[0]) {
                  <tr sbTableRow>
                    <td sbTableCell class="fw-medium">{{ row[0] }}</td>
                    <td sbTableCell class="text-end font-monospace">{{ row[1] }}</td>
                    <td sbTableCell class="text-end font-monospace">{{ row[2] }}</td>
                    <td sbTableCell class="text-end font-monospace fg-3">{{ row[3] }}</td>
                  </tr>
                }
              </tbody>
            </sb-table>
          </section>
        </div>
      </div>
    </main>
  `,
})
export class AnalyticsPage {
  protected readonly ranges: Range[] = ["7d", "30d", "90d"];
  protected readonly range = signal<Range>("7d");
  protected readonly data = computed(() => datasets[this.range()]);
}
