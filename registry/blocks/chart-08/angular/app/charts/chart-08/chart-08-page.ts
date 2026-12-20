import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbCardImports } from "@/components/ui/card";
import { SbChartImports } from "@/components/ui/chart";
import { SbCol, SbRow } from "@/components/ui/grid";

const data = [
  { tick: "Q1", label: "Quarter 1", y2024: 420, y2025: 480 },
  { tick: "Q2", label: "Quarter 2", y2024: 460, y2025: 510 },
  { tick: "Q3", label: "Quarter 3", y2024: 390, y2025: 455 },
  { tick: "Q4", label: "Quarter 4", y2024: 520, y2025: 560 },
];

const series = [
  { key: "y2024" as const, label: "2024", color: "var(--chart-2)" },
  { key: "y2025" as const, label: "2025", color: "var(--chart-1)" },
];

const max = 600;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-chart-08-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbCardImports, SbChartImports, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div sbRow>
        <div sbCol [span]="12" [lg]="10" style="margin-inline: auto">
          <sb-card>
            <sb-card-header>
              <sb-card-title>Quarterly bookings</sb-card-title>
              <sb-card-description>2025 versus 2024 by quarter</sb-card-description>
            </sb-card-header>
            <sb-card-content>
              <sb-chart-container style="--sb-chart-aspect-ratio: auto; --sb-chart-min-height: 16rem">
                <div class="chart-plot" role="group" aria-label="Bookings by quarter for 2024 and 2025">
                  <div class="chart-bars" [style]="{ '--chart-max': max, '--sb-chart-bar-radius': '4px' }">
                    <div class="chart-grid"></div>
                    <div class="chart-points" role="list">
                      @for (point of data; track point.tick) {
                        <div class="chart-point" role="listitem" tabindex="0">
                          @for (s of series; track s.key) {
                            <span class="chart-bar" [style]="{ '--chart-value': point[s.key], '--chart-color': s.color }"></span>
                          }
                          <span class="chart-tick" aria-hidden="true">{{ point.tick }}</span>
                          <sb-chart-tooltip>
                            <sb-chart-tooltip-content>
                              <div class="chart-tooltip-label">{{ point.label }}</div>
                              @for (s of series; track s.key) {
                                <div class="chart-tooltip-item">
                                  <span
                                    class="chart-tooltip-indicator chart-tooltip-indicator-dot"
                                    [style.--chart-indicator]="s.color"
                                  ></span>
                                  <span class="chart-tooltip-name">{{ s.label }}</span>
                                  <span class="chart-tooltip-value">{{ format(point[s.key]) }}</span>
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
          </sb-card>
        </div>
      </div>
    </section>
  `,
})
export class Chart08Page {
  protected readonly data = data;
  protected readonly series = series;
  protected readonly max = max;

  protected format(value: number) {
    return `$${value.toLocaleString("en-US")}k`;
  }
}
