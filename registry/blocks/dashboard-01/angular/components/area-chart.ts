import { ChangeDetectionStrategy, Component, booleanAttribute, computed, input } from "@angular/core";
import { SbChartImports } from "@/components/ui/chart";

// shadcn draws the dashboard's charts with Recharts' <AreaChart>. Here the chart CSS draws a
// stacked, smooth area chart from custom properties: each series is a row of .chart-segment
// elements (one between each pair of neighboring points), and each point is a .chart-point that
// holds its dots, x-axis tick and tooltip. No chart library and no JavaScript for the drawing.

export type AreaChartSeries = {
  key: string;
  label: string;
  color: string;
  /** Opacity of the area under the line (the chart's default is 0.4). */
  fillOpacity?: number;
};

export type AreaChartPoint = {
  /** The tooltip's heading. */
  label: string;
  /** The x-axis label under this point, if it gets one. */
  tick?: string;
  values: Record<string, number>;
};

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
// The class and style given to <app-area-chart> go on the chart too, as React's className and style do
// (the chart sets --sb-chart-* on itself, so they can't be inherited from the host).
@Component({
  selector: "app-area-chart",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbChartImports],
  host: { class: "d-contents" },
  template: `
    <sb-chart-container [class]="className()" [attr.style]="chartStyle() || null">
      <div class="chart-plot" role="group" [attr.aria-label]="label()">
        <div class="chart-area chart-smooth" [class.chart-gradient]="gradient()" [style.--chart-max]="max()">
          <div class="chart-grid"></div>
          @for (s of series(); track s.key; let si = $index) {
            <div class="chart-series" [style]="{ '--chart-color': s.color, '--sb-chart-fill-opacity': s.fillOpacity }">
              @for (segment of segments()[si]; track $index) {
                <span class="chart-segment" [style]="segment"></span>
              }
            </div>
          }
          <div class="chart-points" role="list">
            @for (point of data(); track point.label; let i = $index) {
              <div class="chart-point" role="listitem">
                @for (s of series(); track s.key; let si = $index) {
                  <span class="chart-dot" [style]="{ '--chart-value': tops()[i][si], '--chart-color': s.color }"></span>
                }
                @if (point.tick) {
                  <span class="chart-tick" aria-hidden="true">{{ point.tick }}</span>
                }
                <sb-chart-tooltip>
                  <sb-chart-tooltip-content>
                    <div class="chart-tooltip-label">{{ point.label }}</div>
                    @for (s of series(); track s.key) {
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" [style.--chart-indicator]="s.color"></span>
                        <span class="chart-tooltip-name">{{ s.label }}</span>
                        <span class="chart-tooltip-value">{{ value(point, s) }}</span>
                      </div>
                    }
                  </sb-chart-tooltip-content>
                </sb-chart-tooltip>
              </div>
            }
          </div>
        </div>
      </div>
    </sb-chart-container>
  `,
})
export class AreaChart {
  readonly data = input.required<AreaChartPoint[]>();
  /** From the bottom of the stack up. */
  readonly series = input.required<AreaChartSeries[]>();
  /** The value at the top of the chart. */
  readonly max = input.required<number>();
  /** Fade each area toward the bottom (Recharts' linearGradient fill). */
  readonly gradient = input(false, { transform: booleanAttribute });
  /** Describes the chart for assistive tech. */
  readonly label = input.required<string>();
  readonly className = input("", { alias: "class" });
  readonly chartStyle = input("", { alias: "style" });

  // Where each series' line sits at each point: its value plus those of the series below it.
  protected readonly tops = computed(() =>
    this.data().map((point) => {
      let total = 0;
      return this.series().map((s) => (total += point.values[s.key] ?? 0));
    }),
  );

  // Each series' segments, one between each pair of neighboring points.
  protected readonly segments = computed(() => {
    const tops = this.tops();
    const at = (i: number, s: number) => (s < 0 ? undefined : tops[i]?.[s]);
    return this.series().map((_, si) =>
      this.data()
        .slice(1)
        .map((_, i) => ({
          "--chart-prev": at(i - 1, si),
          "--chart-from": at(i, si),
          "--chart-to": at(i + 1, si),
          "--chart-next": at(i + 2, si),
          // A series above the first starts where the one below it ends.
          "--chart-base-prev": si > 0 ? at(i - 1, si - 1) : undefined,
          "--chart-base-from": at(i, si - 1),
          "--chart-base-to": at(i + 1, si - 1),
          "--chart-base-next": si > 0 ? at(i + 2, si - 1) : undefined,
        })),
    );
  });

  protected value(point: AreaChartPoint, s: AreaChartSeries) {
    return (point.values[s.key] ?? 0).toLocaleString("en-US");
  }
}
