import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbCard, SbCardContent, SbCardDescription, SbCardFooter, SbCardHeader, SbCardTitle } from "@/components/ui/card";
import { SbChartContainer, SbChartTooltip, SbChartTooltipContent } from "@/components/ui/chart";

// d-contents: the host element adds no box, so the card lays out as the React and HTML versions do.
@Component({
  selector: "app-chart-line-multiple",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbCard, SbCardContent, SbCardDescription, SbCardFooter, SbCardHeader, SbCardTitle, SbChartContainer, SbChartTooltip, SbChartTooltipContent],
  host: { class: "d-contents" },
  template: `
    <sb-card>
      <sb-card-header>
        <sb-card-title>Line Chart - Multiple</sb-card-title>
        <sb-card-description>January - June 2024</sb-card-description>
      </sb-card-header>
      <sb-card-content>
        <sb-chart-container>
          <div class="chart-plot" role="group" aria-label="Desktop and mobile visitors, January to June 2024">
            <div class="chart-line chart-smooth" style="--chart-max: 320">
              <div class="chart-grid"></div>
              <div class="chart-series" style="--chart-color: var(--chart-1)">
                <span class="chart-segment" style="--chart-from: 186; --chart-to: 305; --chart-next: 237"></span>
                <span class="chart-segment" style="--chart-prev: 186; --chart-from: 305; --chart-to: 237; --chart-next: 73"></span>
                <span class="chart-segment" style="--chart-prev: 305; --chart-from: 237; --chart-to: 73; --chart-next: 209"></span>
                <span class="chart-segment" style="--chart-prev: 237; --chart-from: 73; --chart-to: 209; --chart-next: 214"></span>
                <span class="chart-segment" style="--chart-prev: 73; --chart-from: 209; --chart-to: 214"></span>
              </div>
              <div class="chart-series" style="--chart-color: var(--chart-2)">
                <span class="chart-segment" style="--chart-from: 80; --chart-to: 200; --chart-next: 120"></span>
                <span class="chart-segment" style="--chart-prev: 80; --chart-from: 200; --chart-to: 120; --chart-next: 190"></span>
                <span class="chart-segment" style="--chart-prev: 200; --chart-from: 120; --chart-to: 190; --chart-next: 130"></span>
                <span class="chart-segment" style="--chart-prev: 120; --chart-from: 190; --chart-to: 130; --chart-next: 140"></span>
                <span class="chart-segment" style="--chart-prev: 190; --chart-from: 130; --chart-to: 140"></span>
              </div>
              <div class="chart-points" role="list">
                <div class="chart-point" role="listitem" tabindex="0">
                  <span class="chart-dot" style="--chart-value: 186; --chart-color: var(--chart-1)"></span>
                  <span class="chart-dot" style="--chart-value: 80; --chart-color: var(--chart-2)"></span>
                  <span class="chart-tick" aria-hidden="true">Jan</span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-label">January</div>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-1)"></span>
                        <span class="chart-tooltip-name">Desktop</span>
                        <span class="chart-tooltip-value">186</span>
                      </div>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-2)"></span>
                        <span class="chart-tooltip-name">Mobile</span>
                        <span class="chart-tooltip-value">80</span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point" role="listitem" tabindex="0">
                  <span class="chart-dot" style="--chart-value: 305; --chart-color: var(--chart-1)"></span>
                  <span class="chart-dot" style="--chart-value: 200; --chart-color: var(--chart-2)"></span>
                  <span class="chart-tick" aria-hidden="true">Feb</span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-label">February</div>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-1)"></span>
                        <span class="chart-tooltip-name">Desktop</span>
                        <span class="chart-tooltip-value">305</span>
                      </div>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-2)"></span>
                        <span class="chart-tooltip-name">Mobile</span>
                        <span class="chart-tooltip-value">200</span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point" role="listitem" tabindex="0">
                  <span class="chart-dot" style="--chart-value: 237; --chart-color: var(--chart-1)"></span>
                  <span class="chart-dot" style="--chart-value: 120; --chart-color: var(--chart-2)"></span>
                  <span class="chart-tick" aria-hidden="true">Mar</span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-label">March</div>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-1)"></span>
                        <span class="chart-tooltip-name">Desktop</span>
                        <span class="chart-tooltip-value">237</span>
                      </div>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-2)"></span>
                        <span class="chart-tooltip-name">Mobile</span>
                        <span class="chart-tooltip-value">120</span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point" role="listitem" tabindex="0">
                  <span class="chart-dot" style="--chart-value: 73; --chart-color: var(--chart-1)"></span>
                  <span class="chart-dot" style="--chart-value: 190; --chart-color: var(--chart-2)"></span>
                  <span class="chart-tick" aria-hidden="true">Apr</span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-label">April</div>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-1)"></span>
                        <span class="chart-tooltip-name">Desktop</span>
                        <span class="chart-tooltip-value">73</span>
                      </div>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-2)"></span>
                        <span class="chart-tooltip-name">Mobile</span>
                        <span class="chart-tooltip-value">190</span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point" role="listitem" tabindex="0">
                  <span class="chart-dot" style="--chart-value: 209; --chart-color: var(--chart-1)"></span>
                  <span class="chart-dot" style="--chart-value: 130; --chart-color: var(--chart-2)"></span>
                  <span class="chart-tick" aria-hidden="true">May</span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-label">May</div>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-1)"></span>
                        <span class="chart-tooltip-name">Desktop</span>
                        <span class="chart-tooltip-value">209</span>
                      </div>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-2)"></span>
                        <span class="chart-tooltip-name">Mobile</span>
                        <span class="chart-tooltip-value">130</span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point" role="listitem" tabindex="0">
                  <span class="chart-dot" style="--chart-value: 214; --chart-color: var(--chart-1)"></span>
                  <span class="chart-dot" style="--chart-value: 140; --chart-color: var(--chart-2)"></span>
                  <span class="chart-tick" aria-hidden="true">Jun</span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-label">June</div>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-1)"></span>
                        <span class="chart-tooltip-name">Desktop</span>
                        <span class="chart-tooltip-value">214</span>
                      </div>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-2)"></span>
                        <span class="chart-tooltip-name">Mobile</span>
                        <span class="chart-tooltip-value">140</span>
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
        <div class="d-flex flex-column align-items-start gap-2 small w-100">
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
export class ChartLineMultiple {}
