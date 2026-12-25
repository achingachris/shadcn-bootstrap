import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbCard, SbCardAction, SbCardContent, SbCardDescription, SbCardHeader, SbCardTitle } from "@/components/ui/card";
import { SbNativeSelect, SbNativeSelectOption } from "@/components/ui/native-select";
import { SbChartContainer, SbChartTooltip, SbChartTooltipContent } from "@/components/ui/chart";

// d-contents: the host element adds no box, so the card lays out as the React and HTML versions do.
@Component({
  selector: "app-chart-pie-interactive",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbCard, SbCardAction, SbCardContent, SbCardDescription, SbCardHeader, SbCardTitle, SbNativeSelect, SbNativeSelectOption, SbChartContainer, SbChartTooltip, SbChartTooltipContent],
  host: { class: "d-contents" },
  template: `
    <sb-card>
      <sb-card-header>
        <sb-card-title>Pie Chart - Interactive</sb-card-title>
        <sb-card-description>January - June 2024</sb-card-description>
        <sb-card-action>
          <select sbNativeSelect controlSize="sm" class="chart-select" aria-label="Month">
            <option sbNativeSelectOption value="january">January</option>
            <option sbNativeSelectOption value="february">February</option>
            <option sbNativeSelectOption value="march">March</option>
            <option sbNativeSelectOption value="april">April</option>
            <option sbNativeSelectOption value="may">May</option>
          </select>
        </sb-card-action>
      </sb-card-header>
      <sb-card-content>
        <sb-chart-container style="--sb-chart-polar-size: 18.75rem">
          <div class="chart-plot" role="group" aria-label="Desktop visitors by month">
            <div class="chart-pie" style="--chart-max: 1110; --sb-chart-polar-size: 18.75rem; --sb-chart-sector-gap: 5px; --sb-chart-active-offset: 0.0667; --sb-chart-active-ring: 0.0867">
              <div class="chart-points" role="list">
                <div class="chart-point" role="listitem" data-chart-active="1" style="--chart-to: 186; --chart-inner: 0.4; --chart-color: var(--chart-1)">
                  <span class="chart-sector" tabindex="0" aria-label="January: 186"></span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-1)"></span>
                        <span class="chart-tooltip-name">January</span>
                        <span class="chart-tooltip-value">186</span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point" role="listitem" data-chart-active="2" style="--chart-from: 186; --chart-to: 491; --chart-inner: 0.4; --chart-color: var(--chart-2)">
                  <span class="chart-sector" tabindex="0" aria-label="February: 305"></span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-2)"></span>
                        <span class="chart-tooltip-name">February</span>
                        <span class="chart-tooltip-value">305</span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point" role="listitem" data-chart-active="3" style="--chart-from: 491; --chart-to: 728; --chart-inner: 0.4; --chart-color: var(--chart-3)">
                  <span class="chart-sector" tabindex="0" aria-label="March: 237"></span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-3)"></span>
                        <span class="chart-tooltip-name">March</span>
                        <span class="chart-tooltip-value">237</span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point" role="listitem" data-chart-active="4" style="--chart-from: 728; --chart-to: 901; --chart-inner: 0.4; --chart-color: var(--chart-4)">
                  <span class="chart-sector" tabindex="0" aria-label="April: 173"></span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-4)"></span>
                        <span class="chart-tooltip-name">April</span>
                        <span class="chart-tooltip-value">173</span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
                <div class="chart-point" role="listitem" data-chart-active="5" style="--chart-from: 901; --chart-to: 1110; --chart-inner: 0.4; --chart-color: var(--chart-5)">
                  <span class="chart-sector" tabindex="0" aria-label="May: 209"></span>
                  <sb-chart-tooltip>
                    <sb-chart-tooltip-content>
                      <div class="chart-tooltip-item">
                        <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-5)"></span>
                        <span class="chart-tooltip-name">May</span>
                        <span class="chart-tooltip-value">209</span>
                      </div>
                    </sb-chart-tooltip-content>
                  </sb-chart-tooltip>
                </div>
              </div>
              <div class="chart-center">
                <span class="chart-center-value" data-chart-active="1">186</span>
                <span class="chart-center-value" data-chart-active="2">305</span>
                <span class="chart-center-value" data-chart-active="3">237</span>
                <span class="chart-center-value" data-chart-active="4">173</span>
                <span class="chart-center-value" data-chart-active="5">209</span>
                <span class="chart-center-label">Visitors</span>
              </div>
            </div>
          </div>
        </sb-chart-container>
      </sb-card-content>
    </sb-card>
  `,
})
export class ChartPieInteractive {}
