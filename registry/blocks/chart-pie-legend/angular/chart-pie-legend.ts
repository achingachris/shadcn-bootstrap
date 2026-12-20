import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbCard, SbCardContent, SbCardDescription, SbCardHeader, SbCardTitle } from "@/components/ui/card";
import { SbChartContainer, SbChartLegend, SbChartLegendContent } from "@/components/ui/chart";

// d-contents: the host element adds no box, so the card lays out as the React and HTML versions do.
@Component({
  selector: "app-chart-pie-legend",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbCard, SbCardContent, SbCardDescription, SbCardHeader, SbCardTitle, SbChartContainer, SbChartLegend, SbChartLegendContent],
  host: { class: "d-contents" },
  template: `
    <sb-card>
      <sb-card-header class="text-center">
        <sb-card-title>Pie Chart - Legend</sb-card-title>
        <sb-card-description>January - June 2024</sb-card-description>
      </sb-card-header>
      <sb-card-content>
        <sb-chart-container>
          <div class="chart-plot" role="group" aria-label="Visitors by browser">
            <div class="chart-pie" style="--chart-max: 925">
              <div class="chart-points" role="list">
                <div class="chart-point" role="listitem" style="--chart-to: 275; --chart-color: var(--chart-1)">
                  <span class="chart-sector" tabindex="0" aria-label="Chrome: 275"></span>
                </div>
                <div class="chart-point" role="listitem" style="--chart-from: 275; --chart-to: 475; --chart-color: var(--chart-2)">
                  <span class="chart-sector" tabindex="0" aria-label="Safari: 200"></span>
                </div>
                <div class="chart-point" role="listitem" style="--chart-from: 475; --chart-to: 662; --chart-color: var(--chart-3)">
                  <span class="chart-sector" tabindex="0" aria-label="Firefox: 187"></span>
                </div>
                <div class="chart-point" role="listitem" style="--chart-from: 662; --chart-to: 835; --chart-color: var(--chart-4)">
                  <span class="chart-sector" tabindex="0" aria-label="Edge: 173"></span>
                </div>
                <div class="chart-point" role="listitem" style="--chart-from: 835; --chart-to: 925; --chart-color: var(--chart-5)">
                  <span class="chart-sector" tabindex="0" aria-label="Other: 90"></span>
                </div>
              </div>
            </div>
          </div>
          <sb-chart-legend>
            <sb-chart-legend-content style="--sb-chart-legend-item-basis: 25%">
              <div class="chart-legend-item">
                <span class="chart-legend-swatch" style="background-color: var(--chart-1)"></span>
                Chrome
              </div>
              <div class="chart-legend-item">
                <span class="chart-legend-swatch" style="background-color: var(--chart-2)"></span>
                Safari
              </div>
              <div class="chart-legend-item">
                <span class="chart-legend-swatch" style="background-color: var(--chart-3)"></span>
                Firefox
              </div>
              <div class="chart-legend-item">
                <span class="chart-legend-swatch" style="background-color: var(--chart-4)"></span>
                Edge
              </div>
              <div class="chart-legend-item">
                <span class="chart-legend-swatch" style="background-color: var(--chart-5)"></span>
                Other
              </div>
            </sb-chart-legend-content>
          </sb-chart-legend>
        </sb-chart-container>
      </sb-card-content>
    </sb-card>
  `,
})
export class ChartPieLegend {}
