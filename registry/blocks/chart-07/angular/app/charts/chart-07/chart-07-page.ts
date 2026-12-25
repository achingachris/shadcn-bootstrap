import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { SbCardImports } from "@/components/ui/card";
import { SbChartImports } from "@/components/ui/chart";
import { SbCol, SbRow } from "@/components/ui/grid";

type SeriesKey = "direct" | "organic" | "referral";

const seriesMeta: { key: SeriesKey; label: string; color: string }[] = [
  { key: "direct", label: "Direct", color: "var(--chart-1)" },
  { key: "organic", label: "Organic", color: "var(--chart-2)" },
  { key: "referral", label: "Referral", color: "var(--chart-3)" },
];

const data = [
  { tick: "Jan", label: "January", direct: 120, organic: 90, referral: 40 },
  { tick: "Feb", label: "February", direct: 140, organic: 110, referral: 55 },
  { tick: "Mar", label: "March", direct: 130, organic: 100, referral: 48 },
  { tick: "Apr", label: "April", direct: 160, organic: 125, referral: 62 },
  { tick: "May", label: "May", direct: 150, organic: 118, referral: 58 },
  { tick: "Jun", label: "June", direct: 170, organic: 135, referral: 70 },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-chart-07-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbCardImports, SbChartImports, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div sbRow>
        <div sbCol [span]="12" [lg]="10" style="margin-inline: auto">
          <sb-card>
            <sb-card-header>
              <sb-card-title>Acquisition mix</sb-card-title>
              <sb-card-description>Click a legend item to filter the stack</sb-card-description>
            </sb-card-header>
            <sb-card-content>
              <sb-chart-container style="--sb-chart-aspect-ratio: auto; --sb-chart-min-height: 16rem">
                <div class="chart-plot" role="group" aria-label="Stacked acquisition by month">
                  <div class="chart-bars chart-bars-stacked" [style]="{ '--chart-max': max(), '--sb-chart-bar-radius': '4px' }">
                    <div class="chart-grid"></div>
                    <div class="chart-points" role="list">
                      @for (point of data; track point.tick) {
                        <div class="chart-point" role="listitem" tabindex="0">
                          @for (s of visible(); track s.key) {
                            <span class="chart-bar" [style]="{ '--chart-value': point[s.key], '--chart-color': s.color }"></span>
                          }
                          <span class="chart-tick" aria-hidden="true">{{ point.tick }}</span>
                          <sb-chart-tooltip>
                            <sb-chart-tooltip-content>
                              <div class="chart-tooltip-label">{{ point.label }}</div>
                              @for (s of visible(); track s.key) {
                                <div class="chart-tooltip-item">
                                  <span
                                    class="chart-tooltip-indicator chart-tooltip-indicator-dot"
                                    [style.--chart-indicator]="s.color"
                                  ></span>
                                  <span class="chart-tooltip-name">{{ s.label }}</span>
                                  <span class="chart-tooltip-value">{{ point[s.key] }}</span>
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
                        (click)="toggle(s.key)"
                      >
                        <span class="chart-legend-swatch" [style.background-color]="s.color"></span>
                        {{ s.label }}
                      </button>
                    }
                  </sb-chart-legend-content>
                </sb-chart-legend>
              </sb-chart-container>
            </sb-card-content>
          </sb-card>
        </div>
      </div>
    </section>
  `,
})
export class Chart07Page {
  protected readonly data = data;
  protected readonly seriesMeta = seriesMeta;

  protected readonly active = signal<SeriesKey[]>(["direct", "organic", "referral"]);
  protected readonly visible = computed(() => seriesMeta.filter((s) => this.active().includes(s.key)));
  protected readonly max = computed(
    () => Math.ceil(Math.max(...data.map((d) => this.visible().reduce((sum, s) => sum + d[s.key], 0))) / 50) * 50 || 100,
  );

  protected toggle(key: SeriesKey) {
    this.active.update((prev) => {
      if (prev.includes(key)) {
        // Keep at least one series in the stack.
        if (prev.length === 1) return prev;
        return prev.filter((k) => k !== key);
      }
      return [...prev, key];
    });
  }
}
