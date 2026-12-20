import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideTrendingUp } from "@lucide/angular";
import { SbCardImports } from "@/components/ui/card";
import { SbChartImports } from "@/components/ui/chart";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbToggleGroupImports } from "@/components/ui/toggle-group";

const ranges = {
  "7d": { label: "7 days", points: [
    { tick: "Mon", desktop: 142, mobile: 98, label: "Monday" },
    { tick: "Tue", desktop: 168, mobile: 120, label: "Tuesday" },
    { tick: "Wed", desktop: 155, mobile: 110, label: "Wednesday" },
    { tick: "Thu", desktop: 190, mobile: 145, label: "Thursday" },
    { tick: "Fri", desktop: 210, mobile: 160, label: "Friday" },
    { tick: "Sat", desktop: 130, mobile: 180, label: "Saturday" },
    { tick: "Sun", desktop: 118, mobile: 170, label: "Sunday" },
  ]},
  "30d": { label: "30 days", points: [
    { tick: "W1", desktop: 820, mobile: 640, label: "Week 1" },
    { tick: "W2", desktop: 910, mobile: 700, label: "Week 2" },
    { tick: "W3", desktop: 860, mobile: 680, label: "Week 3" },
    { tick: "W4", desktop: 980, mobile: 760, label: "Week 4" },
  ]},
  "90d": { label: "90 days", points: [
    { tick: "Jan", desktop: 186, mobile: 80, label: "January" },
    { tick: "Feb", desktop: 305, mobile: 200, label: "February" },
    { tick: "Mar", desktop: 237, mobile: 120, label: "March" },
    { tick: "Apr", desktop: 273, mobile: 190, label: "April" },
    { tick: "May", desktop: 209, mobile: 130, label: "May" },
    { tick: "Jun", desktop: 214, mobile: 140, label: "June" },
  ]},
} as const;

type Range = keyof typeof ranges;
type SeriesKey = "desktop" | "mobile";

const seriesMeta: { key: SeriesKey; label: string; color: string }[] = [
  { key: "desktop", label: "Desktop", color: "var(--chart-1)" },
  { key: "mobile", label: "Mobile", color: "var(--chart-2)" },
];

let nextId = 0;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-chart-01-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideTrendingUp, SbCardImports, SbChartImports, SbRow, SbCol, SbToggleGroupImports],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div sbRow>
        <div sbCol [span]="12" [lg]="10" style="margin-inline: auto">
          <sb-card>
            <sb-card-header>
              <sb-card-title>Traffic by channel</sb-card-title>
              <sb-card-description>Sessions for the selected range</sb-card-description>
              <sb-card-action>
                <sb-toggle-group type="single" variant="outline" [spacing]="0">
                  @for (value of rangeKeys; track value) {
                    <label sbToggleGroupItem>
                      <input type="radio" [name]="name" [value]="value" [checked]="range() === value" (change)="range.set(value)" />{{ value }}
                    </label>
                  }
                </sb-toggle-group>
              </sb-card-action>
            </sb-card-header>
            <sb-card-content>
              <sb-chart-container style="--sb-chart-aspect-ratio: auto; --sb-chart-min-height: 16rem">
                <div class="chart-plot" role="group" [attr.aria-label]="'Desktop and mobile sessions, ' + ranges[range()].label">
                  <div class="chart-line chart-smooth" [style.--chart-max]="max()">
                    <div class="chart-grid"></div>
                    @for (s of visible(); track s.key) {
                      <div class="chart-series" [style.--chart-color]="s.color">
                        @for (segment of segments()[s.key]; track $index) {
                          <span class="chart-segment" [style]="segment"></span>
                        }
                      </div>
                    }
                    <div class="chart-points" role="list">
                      @for (point of data(); track point.label) {
                        <div class="chart-point" role="listitem" tabindex="0">
                          @for (s of visible(); track s.key) {
                            <span class="chart-dot" [style]="{ '--chart-value': point[s.key], '--chart-color': s.color }"></span>
                          }
                          <span class="chart-tick" aria-hidden="true">{{ point.tick }}</span>
                          <sb-chart-tooltip>
                            <sb-chart-tooltip-content>
                              <div class="chart-tooltip-label">{{ point.label }}</div>
                              @for (s of visible(); track s.key) {
                                <div class="chart-tooltip-item">
                                  <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" [style.--chart-indicator]="s.color"></span>
                                  <span class="chart-tooltip-name">{{ s.label }}</span>
                                  <span class="chart-tooltip-value">{{ point[s.key].toLocaleString("en-US") }}</span>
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
                    @for (s of seriesMeta; track s.key) {
                      <button
                        type="button"
                        class="chart-legend-item border-0 bg-transparent p-0"
                        [attr.aria-pressed]="active().includes(s.key)"
                        [style.opacity]="active().includes(s.key) ? 1 : 0.4"
                        (click)="toggleSeries(s.key)"
                      >
                        <span class="chart-legend-swatch" [style.background-color]="s.color"></span>
                        {{ s.label }}
                      </button>
                    }
                  </sb-chart-legend-content>
                </sb-chart-legend>
              </sb-chart-container>
            </sb-card-content>
            <sb-card-footer class="d-flex flex-column align-items-start gap-1 small">
              <div class="d-flex align-items-center gap-2 fw-medium">
                Up 5.2% vs prior range
                <svg lucideTrendingUp [size]="16" aria-hidden="true"></svg>
              </div>
              <div class="fg-3">Toggle a series in the legend to hide it</div>
            </sb-card-footer>
          </sb-card>
        </div>
      </div>
    </section>
  `,
})
export class Chart01Page {
  protected readonly ranges = ranges;
  protected readonly rangeKeys = Object.keys(ranges) as Range[];
  protected readonly seriesMeta = seriesMeta;
  /** The radios' shared name. */
  protected readonly name = `chart-01-range-${nextId++}`;
  protected readonly range = signal<Range>("90d");
  protected readonly active = signal<SeriesKey[]>(["desktop", "mobile"]);

  protected readonly data = computed(() => ranges[this.range()].points);
  protected readonly visible = computed(() => seriesMeta.filter((s) => this.active().includes(s.key)));
  protected readonly max = computed(
    () => Math.ceil(Math.max(...this.data().flatMap((p) => this.visible().map((s) => p[s.key]))) * 1.1 / 50) * 50 || 100,
  );
  // Each series' line from point i to i + 1, with its neighbors for the smooth curve.
  protected readonly segments = computed(() => {
    const data = this.data();
    const segmentsOf = (key: SeriesKey) =>
      data.slice(1).map((_, i) => ({
        "--chart-prev": data[i - 1]?.[key],
        "--chart-from": data[i][key],
        "--chart-to": data[i + 1][key],
        "--chart-next": data[i + 2]?.[key],
      }));
    return { desktop: segmentsOf("desktop"), mobile: segmentsOf("mobile") };
  });

  protected toggleSeries(key: SeriesKey) {
    this.active.update((prev) => {
      if (prev.includes(key)) {
        if (prev.length === 1) return prev;
        return prev.filter((k) => k !== key);
      }
      return [...prev, key];
    });
  }
}
