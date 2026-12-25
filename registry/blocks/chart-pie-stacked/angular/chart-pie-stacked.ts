import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbCard, SbCardContent, SbCardDescription, SbCardFooter, SbCardHeader, SbCardTitle } from "@/components/ui/card";
import { SbChartContainer, SbChartTooltip, SbChartTooltipContent } from "@/components/ui/chart";

// d-contents: the host element adds no box, so the card lays out as the React and HTML versions do.
@Component({
  selector: "app-chart-pie-stacked",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbCard, SbCardContent, SbCardDescription, SbCardFooter, SbCardHeader, SbCardTitle, SbChartContainer, SbChartTooltip, SbChartTooltipContent],
  host: { class: "d-contents" },
  template: `
    <sb-card>
      <sb-card-header class="text-center">
        <sb-card-title>Pie Chart - Stacked</sb-card-title>
        <sb-card-description>January - June 2024</sb-card-description>
      </sb-card-header>
      <sb-card-content>
        <sb-chart-container>
          <div class="chart-plot" role="group" aria-label="Desktop and mobile visitors by month">
            <div class="chart-pie" style="--chart-max: 100">
              <div class="chart-points" role="list">
                <div class="chart-point" role="listitem" style="--chart-to: 16.757; --chart-outer: 0.48; --chart-color: var(--chart-1)">
                  <span class="chart-sector" tabindex="0" aria-label="Desktop, January: 186"></span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-1)"></span>
                        <span class="chart-tooltip-name"><span class="chart-tooltip-label">Desktop</span><span>January</span></span>
                        <span class="chart-tooltip-value">186</span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point" role="listitem" style="--chart-from: 16.757; --chart-to: 44.234; --chart-outer: 0.48; --chart-color: var(--chart-2)">
                  <span class="chart-sector" tabindex="0" aria-label="Desktop, February: 305"></span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-2)"></span>
                        <span class="chart-tooltip-name"><span class="chart-tooltip-label">Desktop</span><span>February</span></span>
                        <span class="chart-tooltip-value">305</span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point" role="listitem" style="--chart-from: 44.234; --chart-to: 65.586; --chart-outer: 0.48; --chart-color: var(--chart-3)">
                  <span class="chart-sector" tabindex="0" aria-label="Desktop, March: 237"></span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-3)"></span>
                        <span class="chart-tooltip-name"><span class="chart-tooltip-label">Desktop</span><span>March</span></span>
                        <span class="chart-tooltip-value">237</span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point" role="listitem" style="--chart-from: 65.586; --chart-to: 81.171; --chart-outer: 0.48; --chart-color: var(--chart-4)">
                  <span class="chart-sector" tabindex="0" aria-label="Desktop, April: 173"></span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-4)"></span>
                        <span class="chart-tooltip-name"><span class="chart-tooltip-label">Desktop</span><span>April</span></span>
                        <span class="chart-tooltip-value">173</span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point" role="listitem" style="--chart-from: 81.171; --chart-to: 100; --chart-outer: 0.48; --chart-color: var(--chart-5)">
                  <span class="chart-sector" tabindex="0" aria-label="Desktop, May: 209"></span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-5)"></span>
                        <span class="chart-tooltip-name"><span class="chart-tooltip-label">Desktop</span><span>May</span></span>
                        <span class="chart-tooltip-value">209</span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point" role="listitem" style="--chart-to: 11.111; --chart-inner: 0.56; --chart-outer: 0.72; --chart-color: var(--chart-1)">
                  <span class="chart-sector" tabindex="0" aria-label="Mobile, January: 80"></span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-1)"></span>
                        <span class="chart-tooltip-name"><span class="chart-tooltip-label">Mobile</span><span>January</span></span>
                        <span class="chart-tooltip-value">80</span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point" role="listitem" style="--chart-from: 11.111; --chart-to: 38.889; --chart-inner: 0.56; --chart-outer: 0.72; --chart-color: var(--chart-2)">
                  <span class="chart-sector" tabindex="0" aria-label="Mobile, February: 200"></span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-2)"></span>
                        <span class="chart-tooltip-name"><span class="chart-tooltip-label">Mobile</span><span>February</span></span>
                        <span class="chart-tooltip-value">200</span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point" role="listitem" style="--chart-from: 38.889; --chart-to: 55.556; --chart-inner: 0.56; --chart-outer: 0.72; --chart-color: var(--chart-3)">
                  <span class="chart-sector" tabindex="0" aria-label="Mobile, March: 120"></span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-3)"></span>
                        <span class="chart-tooltip-name"><span class="chart-tooltip-label">Mobile</span><span>March</span></span>
                        <span class="chart-tooltip-value">120</span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point" role="listitem" style="--chart-from: 55.556; --chart-to: 81.944; --chart-inner: 0.56; --chart-outer: 0.72; --chart-color: var(--chart-4)">
                  <span class="chart-sector" tabindex="0" aria-label="Mobile, April: 190"></span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-4)"></span>
                        <span class="chart-tooltip-name"><span class="chart-tooltip-label">Mobile</span><span>April</span></span>
                        <span class="chart-tooltip-value">190</span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point" role="listitem" style="--chart-from: 81.944; --chart-to: 100; --chart-inner: 0.56; --chart-outer: 0.72; --chart-color: var(--chart-5)">
                  <span class="chart-sector" tabindex="0" aria-label="Mobile, May: 130"></span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-5)"></span>
                        <span class="chart-tooltip-name"><span class="chart-tooltip-label">Mobile</span><span>May</span></span>
                        <span class="chart-tooltip-value">130</span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
              </div>
            </div>
          </div>
        </sb-chart-container>
      </sb-card-content>
      <sb-card-footer>
        <div class="d-flex flex-column align-items-center gap-2 small w-100">
          <div class="d-flex align-items-center gap-2 lh-1 fw-medium">
            Trending up by 5.2% this month
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
          </div>
          <div class="lh-1 fg-3">Showing total visitors for the last 6 months</div>
        </div>
      </sb-card-footer>
    </sb-card>
  `,
})
export class ChartPieStacked {}
