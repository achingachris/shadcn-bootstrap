import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbCardImports } from "@/components/ui/card";
import { SbChartImports } from "@/components/ui/chart";
import { SbCol, SbRow } from "@/components/ui/grid";

const data = [
  { name: "Chrome", value: 275 },
  { name: "Safari", value: 200 },
  { name: "Firefox", value: 187 },
  { name: "Edge", value: 173 },
  { name: "Other", value: 90 },
].sort((a, b) => b.value - a.value);

const max = 300;
const colors = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)"];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-chart-06-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbCardImports, SbChartImports, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div sbRow>
        <div sbCol [span]="12" [lg]="8" style="margin-inline: auto">
          <sb-card>
            <sb-card-header>
              <sb-card-title>Browser share</sb-card-title>
              <sb-card-description>Ranked by sessions this quarter</sb-card-description>
            </sb-card-header>
            <sb-card-content>
              <sb-chart-container style="--sb-chart-aspect-ratio: auto; --sb-chart-min-height: 18rem">
                <div class="chart-plot" role="group" aria-label="Browser sessions ranked horizontally">
                  <div
                    class="chart-bars chart-bars-horizontal"
                    [style]="{
                      '--chart-max': max,
                      '--sb-chart-bar-radius': '4px',
                      '--sb-chart-axis-width': '4.5rem',
                      '--sb-chart-label-offset': '0.5rem',
                      'margin-inline-end': '2.5rem'
                    }"
                  >
                    <div class="chart-grid"></div>
                    <div class="chart-points" role="list">
                      @for (point of data; track point.name; let i = $index) {
                        <div class="chart-point" role="listitem" tabindex="0">
                          <span class="chart-bar" [style]="{ '--chart-value': point.value, '--chart-color': colors[i] }">
                            <span class="chart-label">{{ format(point.value) }}</span>
                          </span>
                          <span class="chart-tick">{{ point.name }}</span>
                          <sb-chart-tooltip>
                            <sb-chart-tooltip-content>
                              <div class="chart-tooltip-label">{{ point.name }}</div>
                              <div class="chart-tooltip-item">
                                <span
                                  class="chart-tooltip-indicator chart-tooltip-indicator-dot"
                                  [style.--chart-indicator]="colors[i]"
                                ></span>
                                <span class="chart-tooltip-name">Sessions</span>
                                <span class="chart-tooltip-value">{{ format(point.value) }}</span>
                              </div>
                            </sb-chart-tooltip-content>
                          </sb-chart-tooltip>
                        </div>
                      }
                    </div>
                  </div>
                </div>
              </sb-chart-container>
            </sb-card-content>
          </sb-card>
        </div>
      </div>
    </section>
  `,
})
export class Chart06Page {
  protected readonly data = data;
  protected readonly max = max;
  protected readonly colors = colors;

  protected format(value: number) {
    return value.toLocaleString("en-US");
  }
}
