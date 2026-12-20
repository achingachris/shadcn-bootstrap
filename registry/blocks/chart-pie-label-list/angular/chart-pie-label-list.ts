import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbCard, SbCardContent, SbCardDescription, SbCardFooter, SbCardHeader, SbCardTitle } from "@/components/ui/card";
import { SbChartContainer, SbChartTooltip, SbChartTooltipContent } from "@/components/ui/chart";

// d-contents: the host element adds no box, so the card lays out as the React and HTML versions do.
@Component({
  selector: "app-chart-pie-label-list",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbCard, SbCardContent, SbCardDescription, SbCardFooter, SbCardHeader, SbCardTitle, SbChartContainer, SbChartTooltip, SbChartTooltipContent],
  host: { class: "d-contents" },
  template: `
    <sb-card>
      <sb-card-header class="text-center">
        <sb-card-title>Pie Chart - Label List</sb-card-title>
        <sb-card-description>January - June 2024</sb-card-description>
      </sb-card-header>
      <sb-card-content>
        <sb-chart-container>
          <div class="chart-plot" role="group" aria-label="Visitors by browser">
            <div class="chart-pie" style="--chart-max: 925">
              <div class="chart-points" role="list">
                <div class="chart-point" role="listitem" style="--chart-to: 275; --chart-color: var(--chart-1)">
                  <span class="chart-sector" tabindex="0" aria-label="Chrome: 275"></span>
                  <span class="chart-label chart-label-inside">Chrome</span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-1)"></span>
                        <span class="chart-tooltip-name">Visitors</span>
                        <span class="chart-tooltip-value">275</span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point" role="listitem" style="--chart-from: 275; --chart-to: 475; --chart-color: var(--chart-2)">
                  <span class="chart-sector" tabindex="0" aria-label="Safari: 200"></span>
                  <span class="chart-label chart-label-inside">Safari</span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-2)"></span>
                        <span class="chart-tooltip-name">Visitors</span>
                        <span class="chart-tooltip-value">200</span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point" role="listitem" style="--chart-from: 475; --chart-to: 662; --chart-color: var(--chart-3)">
                  <span class="chart-sector" tabindex="0" aria-label="Firefox: 187"></span>
                  <span class="chart-label chart-label-inside">Firefox</span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-3)"></span>
                        <span class="chart-tooltip-name">Visitors</span>
                        <span class="chart-tooltip-value">187</span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point" role="listitem" style="--chart-from: 662; --chart-to: 835; --chart-color: var(--chart-4)">
                  <span class="chart-sector" tabindex="0" aria-label="Edge: 173"></span>
                  <span class="chart-label chart-label-inside">Edge</span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-4)"></span>
                        <span class="chart-tooltip-name">Visitors</span>
                        <span class="chart-tooltip-value">173</span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point" role="listitem" style="--chart-from: 835; --chart-to: 925; --chart-color: var(--chart-5)">
                  <span class="chart-sector" tabindex="0" aria-label="Other: 90"></span>
                  <span class="chart-label chart-label-inside">Other</span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-5)"></span>
                        <span class="chart-tooltip-name">Visitors</span>
                        <span class="chart-tooltip-value">90</span>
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
export class ChartPieLabelList {}
