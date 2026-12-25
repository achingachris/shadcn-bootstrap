import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbCardImports } from "@/components/ui/card";
import { SbChartImports } from "@/components/ui/chart";
import { SbCol, SbRow } from "@/components/ui/grid";

const data = [
  { tick: "Mon", label: "Monday", value: 142 },
  { tick: "Tue", label: "Tuesday", value: 168 },
  { tick: "Wed", label: "Wednesday", value: 210 },
  { tick: "Thu", label: "Thursday", value: 156 },
  { tick: "Fri", label: "Friday", value: 188 },
  { tick: "Sat", label: "Saturday", value: 124 },
  { tick: "Sun", label: "Sunday", value: 98 },
];

const average = Math.round(data.reduce((sum, d) => sum + d.value, 0) / data.length);
const max = 240;
const highlight = "Wed";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-chart-05-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbCardImports, SbChartImports, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div sbRow>
        <div sbCol [span]="12" [lg]="10" style="margin-inline: auto">
          <sb-card>
            <sb-card-header>
              <sb-card-title>Tickets closed</sb-card-title>
              <sb-card-description>Wednesday is highlighted against the weekly average</sb-card-description>
            </sb-card-header>
            <sb-card-content>
              <div class="wrap">
                <div class="avg" [style.bottom]="avgBottom">
                  <span class="avg-label">Avg {{ average }}</span>
                </div>
                <sb-chart-container style="--sb-chart-aspect-ratio: auto; --sb-chart-min-height: 16rem">
                  <div class="chart-plot" role="group" aria-label="Tickets closed per weekday with average line">
                    <div class="chart-bars" [style]="{ '--chart-max': max, '--sb-chart-bar-radius': '4px' }">
                      <div class="chart-grid"></div>
                      <div class="chart-points" role="list">
                        @for (point of data; track point.tick) {
                          <div class="chart-point" role="listitem" tabindex="0">
                            <span
                              class="chart-bar"
                              [class.muted]="point.tick !== highlight"
                              [style]="{
                                '--chart-value': point.value,
                                '--chart-color': point.tick === highlight ? 'var(--chart-1)' : 'var(--chart-2)',
                              }"
                            ></span>
                            <span class="chart-tick" aria-hidden="true">{{ point.tick }}</span>
                            <sb-chart-tooltip>
                              <sb-chart-tooltip-content>
                                <div class="chart-tooltip-label">{{ point.label }}</div>
                                <div class="chart-tooltip-item">
                                  <span
                                    class="chart-tooltip-indicator chart-tooltip-indicator-dot"
                                    style="--chart-indicator: var(--chart-1)"
                                  ></span>
                                  <span class="chart-tooltip-name">Closed</span>
                                  <span class="chart-tooltip-value">{{ point.value }}</span>
                                </div>
                              </sb-chart-tooltip-content>
                            </sb-chart-tooltip>
                          </div>
                        }
                      </div>
                    </div>
                  </div>
                </sb-chart-container>
              </div>
            </sb-card-content>
            <sb-card-footer class="small fg-3">Peak day is 37% above the weekly average</sb-card-footer>
          </sb-card>
        </div>
      </div>
    </section>
  `,
  styles: `
    @layer custom {
      .wrap {
        position: relative;
      }

      .avg {
        position: absolute;
        inset-inline: 0;
        z-index: 2;
        height: 0;
        border-block-start: 1.5px dashed var(--chart-3);
        pointer-events: none;
      }

      .avg-label {
        position: absolute;
        inset-inline-end: 0;
        translate: 0 -120%;
        font-size: 0.75rem;
        color: var(--chart-3);
      }

      .muted {
        opacity: 0.45;
      }
    }
  `,
})
export class Chart05Page {
  protected readonly data = data;
  protected readonly average = average;
  protected readonly max = max;
  protected readonly highlight = highlight;
  protected readonly avgBottom = `calc(${(average / max) * 100}% + 1.25rem)`;
}
