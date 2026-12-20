import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideTrendingUp } from "@lucide/angular";
import { SbCardImports } from "@/components/ui/card";
import { SbChartImports } from "@/components/ui/chart";
import { SbCol, SbRow } from "@/components/ui/grid";

const data = [
  { tick: "Mon", label: "Monday", current: 186, previous: 160 },
  { tick: "Tue", label: "Tuesday", current: 220, previous: 190 },
  { tick: "Wed", label: "Wednesday", current: 198, previous: 210 },
  { tick: "Thu", label: "Thursday", current: 250, previous: 205 },
  { tick: "Fri", label: "Friday", current: 278, previous: 230 },
  { tick: "Sat", label: "Saturday", current: 240, previous: 215 },
  { tick: "Sun", label: "Sunday", current: 210, previous: 185 },
];

const series = [
  { key: "previous" as const, label: "Last week", color: "var(--chart-2)", fillOpacity: 0.25 },
  { key: "current" as const, label: "This week", color: "var(--chart-1)", fillOpacity: 0.45 },
];

type SeriesKey = (typeof series)[number]["key"];

const max = 320;

// Each series' area from point i to i + 1, with its neighbors for the smooth curve.
const segmentsOf = (key: SeriesKey) =>
  data.slice(1).map((_, i) => ({
    "--chart-prev": data[i - 1]?.[key],
    "--chart-from": data[i][key],
    "--chart-to": data[i + 1][key],
    "--chart-next": data[i + 2]?.[key],
  }));

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-chart-02-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideTrendingUp, SbCardImports, SbChartImports, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div sbRow>
        <div sbCol [span]="12" [lg]="10" style="margin-inline: auto">
          <sb-card>
            <sb-card-header>
              <sb-card-title>Weekly revenue</sb-card-title>
              <sb-card-description>This week against the same days last week</sb-card-description>
            </sb-card-header>
            <sb-card-content>
              <sb-chart-container style="--sb-chart-aspect-ratio: auto; --sb-chart-min-height: 16rem">
                <div class="chart-plot" role="group" aria-label="Revenue this week versus last week">
                  <div class="chart-area chart-smooth chart-gradient" [style.--chart-max]="max">
                    <div class="chart-grid"></div>
                    @for (s of series; track s.key) {
                      <div class="chart-series" [style]="{ '--chart-color': s.color, '--sb-chart-fill-opacity': s.fillOpacity }">
                        @for (segment of segments[s.key]; track $index) {
                          <span class="chart-segment" [style]="segment"></span>
                        }
                      </div>
                    }
                    <div class="chart-points" role="list">
                      @for (point of data; track point.label) {
                        <div class="chart-point" role="listitem" tabindex="0">
                          @for (s of series; track s.key) {
                            <span class="chart-dot" [style]="{ '--chart-value': point[s.key], '--chart-color': s.color }"></span>
                          }
                          <span class="chart-tick" aria-hidden="true">{{ point.tick }}</span>
                          <sb-chart-tooltip>
                            <sb-chart-tooltip-content>
                              <div class="chart-tooltip-label">{{ point.label }}</div>
                              @for (s of series; track s.key) {
                                <div class="chart-tooltip-item">
                                  <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" [style.--chart-indicator]="s.color"></span>
                                  <span class="chart-tooltip-name">{{ s.label }}</span>
                                  <span class="chart-tooltip-value">\${{ point[s.key].toLocaleString("en-US") }}</span>
                                </div>
                              }
                            </sb-chart-tooltip-content>
                          </sb-chart-tooltip>
                        </div>
                      }
                    </div>
                  </div>
                </div>
                <sb-chart-legend>
                  <sb-chart-legend-content>
                    @for (s of series; track s.key) {
                      <div class="chart-legend-item">
                        <span class="chart-legend-swatch" [style.background-color]="s.color"></span>
                        {{ s.label }}
                      </div>
                    }
                  </sb-chart-legend-content>
                </sb-chart-legend>
              </sb-chart-container>
            </sb-card-content>
            <sb-card-footer class="d-flex flex-column align-items-start gap-1 small">
              <div class="d-flex align-items-center gap-2 fw-medium">
                Up 12% week over week
                <svg lucideTrendingUp [size]="16" aria-hidden="true"></svg>
              </div>
              <div class="fg-3">Friday remains the peak for both periods</div>
            </sb-card-footer>
          </sb-card>
        </div>
      </div>
    </section>
  `,
})
export class Chart02Page {
  protected readonly data = data;
  protected readonly series = series;
  protected readonly max = max;
  protected readonly segments = { previous: segmentsOf("previous"), current: segmentsOf("current") };
}
