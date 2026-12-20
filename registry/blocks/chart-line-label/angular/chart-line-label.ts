import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbCard, SbCardContent, SbCardDescription, SbCardFooter, SbCardHeader, SbCardTitle } from "@/components/ui/card";
import { SbChartContainer, SbChartTooltip, SbChartTooltipContent } from "@/components/ui/chart";

// d-contents: the host element adds no box, so the card lays out as the React and HTML versions do.
@Component({
  selector: "app-chart-line-label",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbCard, SbCardContent, SbCardDescription, SbCardFooter, SbCardHeader, SbCardTitle, SbChartContainer, SbChartTooltip, SbChartTooltipContent],
  host: { class: "d-contents" },
  template: `
    <sb-card>
      <sb-card-header>
        <sb-card-title>Line Chart - Label</sb-card-title>
        <sb-card-description>January - June 2024</sb-card-description>
      </sb-card-header>
      <sb-card-content>
        <sb-chart-container>
          <div class="chart-plot" role="group" aria-label="Desktop visitors, January to June 2024">
            <div class="chart-line chart-smooth chart-dots" style="--chart-max: 320; --sb-chart-active-dot-size: 12px; margin-block-start: 1.25rem">
              <div class="chart-grid"></div>
              <div class="chart-series" style="--chart-color: var(--chart-1)">
                <span class="chart-segment" style="--chart-from: 186; --chart-to: 305; --chart-next: 237"></span>
                <span class="chart-segment" style="--chart-prev: 186; --chart-from: 305; --chart-to: 237; --chart-next: 73"></span>
                <span class="chart-segment" style="--chart-prev: 305; --chart-from: 237; --chart-to: 73; --chart-next: 209"></span>
                <span class="chart-segment" style="--chart-prev: 237; --chart-from: 73; --chart-to: 209; --chart-next: 214"></span>
                <span class="chart-segment" style="--chart-prev: 73; --chart-from: 209; --chart-to: 214"></span>
              </div>
              <div class="chart-points" role="list">
                <div class="chart-point" role="listitem" tabindex="0">
                  <span class="chart-dot" style="--chart-value: 186; --chart-color: var(--chart-1)"><span class="chart-label">186</span></span>
                  <span class="chart-tick" aria-hidden="true">Jan</span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-1)"></span>
                        <span class="chart-tooltip-name"><span class="chart-tooltip-label">January</span><span>Desktop</span></span>
                        <span class="chart-tooltip-value">186</span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point" role="listitem" tabindex="0">
                  <span class="chart-dot" style="--chart-value: 305; --chart-color: var(--chart-1)"><span class="chart-label">305</span></span>
                  <span class="chart-tick" aria-hidden="true">Feb</span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-1)"></span>
                        <span class="chart-tooltip-name"><span class="chart-tooltip-label">February</span><span>Desktop</span></span>
                        <span class="chart-tooltip-value">305</span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point" role="listitem" tabindex="0">
                  <span class="chart-dot" style="--chart-value: 237; --chart-color: var(--chart-1)"><span class="chart-label">237</span></span>
                  <span class="chart-tick" aria-hidden="true">Mar</span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-1)"></span>
                        <span class="chart-tooltip-name"><span class="chart-tooltip-label">March</span><span>Desktop</span></span>
                        <span class="chart-tooltip-value">237</span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point" role="listitem" tabindex="0">
                  <span class="chart-dot" style="--chart-value: 73; --chart-color: var(--chart-1)"><span class="chart-label">73</span></span>
                  <span class="chart-tick" aria-hidden="true">Apr</span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-1)"></span>
                        <span class="chart-tooltip-name"><span class="chart-tooltip-label">April</span><span>Desktop</span></span>
                        <span class="chart-tooltip-value">73</span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point" role="listitem" tabindex="0">
                  <span class="chart-dot" style="--chart-value: 209; --chart-color: var(--chart-1)"><span class="chart-label">209</span></span>
                  <span class="chart-tick" aria-hidden="true">May</span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-1)"></span>
                        <span class="chart-tooltip-name"><span class="chart-tooltip-label">May</span><span>Desktop</span></span>
                        <span class="chart-tooltip-value">209</span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point" role="listitem" tabindex="0">
                  <span class="chart-dot" style="--chart-value: 214; --chart-color: var(--chart-1)"><span class="chart-label">214</span></span>
                  <span class="chart-tick" aria-hidden="true">Jun</span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-1)"></span>
                        <span class="chart-tooltip-name"><span class="chart-tooltip-label">June</span><span>Desktop</span></span>
                        <span class="chart-tooltip-value">214</span>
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
export class ChartLineLabel {}
