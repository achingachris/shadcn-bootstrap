import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbCardImports } from "@/components/ui/card";
import { SbChartImports } from "@/components/ui/chart";
import { SbCol, SbRow } from "@/components/ui/grid";

const axes = [
  { tick: "Speed", you: 82, peer: 70 },
  { tick: "Reliability", you: 90, peer: 88 },
  { tick: "Support", you: 74, peer: 80 },
  { tick: "Price", you: 68, peer: 75 },
  { tick: "Features", you: 88, peer: 72 },
  { tick: "Ease", you: 79, peer: 84 },
];

const series = [
  { key: "you" as const, label: "Your plan", color: "var(--chart-1)" },
  { key: "peer" as const, label: "Peer avg", color: "var(--chart-2)" },
];

const max = 100;

const youVars = Object.fromEntries(axes.map((a, i) => [`--chart-v${i + 1}`, a.you]));
const peerVars = Object.fromEntries(axes.map((a, i) => [`--chart-v${i + 1}`, a.peer]));

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-chart-17-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbCardImports, SbChartImports, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div sbRow>
        <div sbCol [span]="12" [lg]="8" style="margin-inline: auto">
          <sb-card>
            <sb-card-header class="text-center">
              <sb-card-title>Plan comparison</sb-card-title>
              <sb-card-description>Your scores against the peer average</sb-card-description>
            </sb-card-header>
            <sb-card-content>
              <sb-chart-container>
                <div class="chart-plot" role="group" aria-label="Radar comparing your plan to peer average">
                  <div class="chart-radar" [style]="{ '--chart-axes': 6, '--chart-max': max }">
                    <div class="chart-radar-grid">
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                    <div class="chart-series" [style]="youStyle"></div>
                    <div class="chart-series" [style]="peerStyle"></div>
                    <div class="chart-points" role="list">
                      @for (axis of axes; track axis.tick) {
                        <div class="chart-point" role="listitem" tabindex="0">
                          <span class="chart-tick">{{ axis.tick }}</span>
                          <sb-chart-tooltip>
                            <sb-chart-tooltip-content>
                              <div class="chart-tooltip-label">{{ axis.tick }}</div>
                              @for (s of series; track s.key) {
                                <div class="chart-tooltip-item">
                                  <span
                                    class="chart-tooltip-indicator chart-tooltip-indicator-line"
                                    [style.--chart-indicator]="s.color"
                                  ></span>
                                  <span class="chart-tooltip-name">{{ s.label }}</span>
                                  <span class="chart-tooltip-value">{{ axis[s.key] }}</span>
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
export class Chart17Page {
  protected readonly axes = axes;
  protected readonly series = series;
  protected readonly max = max;
  // Template expressions can't spread, so the series' styles are built here.
  protected readonly youStyle = { "--chart-color": series[0].color, ...youVars };
  protected readonly peerStyle = { "--chart-color": series[1].color, "--sb-chart-fill-opacity": 0.35, ...peerVars };
}
