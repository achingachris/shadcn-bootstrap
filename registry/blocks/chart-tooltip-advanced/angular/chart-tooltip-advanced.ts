import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbCard, SbCardContent, SbCardDescription, SbCardHeader, SbCardTitle } from "@/components/ui/card";
import { SbChartContainer, SbChartTooltip, SbChartTooltipContent } from "@/components/ui/chart";

// d-contents: the host element adds no box, so the card lays out as the React and HTML versions do.
@Component({
  selector: "app-chart-tooltip-advanced",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbCard, SbCardContent, SbCardDescription, SbCardHeader, SbCardTitle, SbChartContainer, SbChartTooltip, SbChartTooltipContent],
  host: { class: "d-contents" },
  template: `
    <sb-card>
      <sb-card-header>
        <sb-card-title>Tooltip - Advanced</sb-card-title>
        <sb-card-description>Tooltip with custom formatter and total.</sb-card-description>
      </sb-card-header>
      <sb-card-content>
        <sb-chart-container>
          <div class="chart-plot" role="group" aria-label="Running and swimming calories, July 15 to 20, 2024">
            <div class="chart-bars chart-bars-stacked" style="--chart-max: 1000; --sb-chart-bar-radius: 4px">
              <div class="chart-points" role="list">
                <div class="chart-point" role="listitem" tabindex="0">
                  <span class="chart-bar" style="--chart-value: 450"></span>
                  <span class="chart-bar" style="--chart-value: 300; --chart-color: var(--chart-2)"></span>
                  <span class="chart-tick" aria-hidden="true">Mon</span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content style="width: 180px">
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-1)"></span>
                        <span class="chart-tooltip-name">Running</span>
                        <span class="chart-tooltip-value">450<span class="chart-tooltip-unit">kcal</span></span>
                      </div>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-2)"></span>
                        <span class="chart-tooltip-name">Swimming</span>
                        <span class="chart-tooltip-value">300<span class="chart-tooltip-unit">kcal</span></span>
                      </div>
                      <div class="chart-tooltip-total">
                        <span>Total</span>
                        <span class="chart-tooltip-value">750<span class="chart-tooltip-unit">kcal</span></span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point active" role="listitem" tabindex="0">
                  <span class="chart-bar" style="--chart-value: 380"></span>
                  <span class="chart-bar" style="--chart-value: 420; --chart-color: var(--chart-2)"></span>
                  <span class="chart-tick" aria-hidden="true">Tue</span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content style="width: 180px">
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-1)"></span>
                        <span class="chart-tooltip-name">Running</span>
                        <span class="chart-tooltip-value">380<span class="chart-tooltip-unit">kcal</span></span>
                      </div>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-2)"></span>
                        <span class="chart-tooltip-name">Swimming</span>
                        <span class="chart-tooltip-value">420<span class="chart-tooltip-unit">kcal</span></span>
                      </div>
                      <div class="chart-tooltip-total">
                        <span>Total</span>
                        <span class="chart-tooltip-value">800<span class="chart-tooltip-unit">kcal</span></span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point" role="listitem" tabindex="0">
                  <span class="chart-bar" style="--chart-value: 520"></span>
                  <span class="chart-bar" style="--chart-value: 120; --chart-color: var(--chart-2)"></span>
                  <span class="chart-tick" aria-hidden="true">Wed</span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content style="width: 180px">
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-1)"></span>
                        <span class="chart-tooltip-name">Running</span>
                        <span class="chart-tooltip-value">520<span class="chart-tooltip-unit">kcal</span></span>
                      </div>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-2)"></span>
                        <span class="chart-tooltip-name">Swimming</span>
                        <span class="chart-tooltip-value">120<span class="chart-tooltip-unit">kcal</span></span>
                      </div>
                      <div class="chart-tooltip-total">
                        <span>Total</span>
                        <span class="chart-tooltip-value">640<span class="chart-tooltip-unit">kcal</span></span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point" role="listitem" tabindex="0">
                  <span class="chart-bar" style="--chart-value: 140"></span>
                  <span class="chart-bar" style="--chart-value: 550; --chart-color: var(--chart-2)"></span>
                  <span class="chart-tick" aria-hidden="true">Thu</span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content style="width: 180px">
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-1)"></span>
                        <span class="chart-tooltip-name">Running</span>
                        <span class="chart-tooltip-value">140<span class="chart-tooltip-unit">kcal</span></span>
                      </div>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-2)"></span>
                        <span class="chart-tooltip-name">Swimming</span>
                        <span class="chart-tooltip-value">550<span class="chart-tooltip-unit">kcal</span></span>
                      </div>
                      <div class="chart-tooltip-total">
                        <span>Total</span>
                        <span class="chart-tooltip-value">690<span class="chart-tooltip-unit">kcal</span></span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point" role="listitem" tabindex="0">
                  <span class="chart-bar" style="--chart-value: 600"></span>
                  <span class="chart-bar" style="--chart-value: 350; --chart-color: var(--chart-2)"></span>
                  <span class="chart-tick" aria-hidden="true">Fri</span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content style="width: 180px">
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-1)"></span>
                        <span class="chart-tooltip-name">Running</span>
                        <span class="chart-tooltip-value">600<span class="chart-tooltip-unit">kcal</span></span>
                      </div>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-2)"></span>
                        <span class="chart-tooltip-name">Swimming</span>
                        <span class="chart-tooltip-value">350<span class="chart-tooltip-unit">kcal</span></span>
                      </div>
                      <div class="chart-tooltip-total">
                        <span>Total</span>
                        <span class="chart-tooltip-value">950<span class="chart-tooltip-unit">kcal</span></span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point" role="listitem" tabindex="0">
                  <span class="chart-bar" style="--chart-value: 480"></span>
                  <span class="chart-bar" style="--chart-value: 400; --chart-color: var(--chart-2)"></span>
                  <span class="chart-tick" aria-hidden="true">Sat</span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content style="width: 180px">
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-1)"></span>
                        <span class="chart-tooltip-name">Running</span>
                        <span class="chart-tooltip-value">480<span class="chart-tooltip-unit">kcal</span></span>
                      </div>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-2)"></span>
                        <span class="chart-tooltip-name">Swimming</span>
                        <span class="chart-tooltip-value">400<span class="chart-tooltip-unit">kcal</span></span>
                      </div>
                      <div class="chart-tooltip-total">
                        <span>Total</span>
                        <span class="chart-tooltip-value">880<span class="chart-tooltip-unit">kcal</span></span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
              </div>
            </div>
          </div>
        </sb-chart-container>
      </sb-card-content>
    </sb-card>
  `,
})
export class ChartTooltipAdvanced {}
