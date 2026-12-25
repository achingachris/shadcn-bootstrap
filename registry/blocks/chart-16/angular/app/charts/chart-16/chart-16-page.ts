import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbBadge } from "@/components/ui/badge";
import { SbCardImports } from "@/components/ui/card";
import { SbChartContainer } from "@/components/ui/chart";
import { SbCol, SbRow } from "@/components/ui/grid";

const value = 86;
const target = 90;
const max = 100;
const status = value >= target ? "On track" : value >= 70 ? "Watch" : "Behind";
const badgeVariant = status === "On track" ? "secondary" : status === "Watch" ? "outline" : "destructive";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-chart-16-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbBadge, SbCardImports, SbChartContainer, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div sbRow>
        <div sbCol [span]="12" [md]="8" [lg]="5" style="margin-inline: auto">
          <sb-card>
            <sb-card-header>
              <sb-card-title class="d-flex align-items-center justify-content-between gap-3">
                <span>SLA attainment</span>
                <span sbBadge [variant]="badgeVariant">{{ status }}</span>
              </sb-card-title>
              <sb-card-description>Target {{ target }}% · warn below 70%</sb-card-description>
            </sb-card-header>
            <sb-card-content>
              <sb-chart-container>
                <div class="chart-plot" role="group" [attr.aria-label]="'SLA gauge at ' + value + ' percent, target ' + target">
                  <div class="chart-radial" [style]="{ '--chart-max': max, '--chart-end-angle': 250 }">
                    <div class="chart-ring" style="--chart-inner: 0.64; --chart-outer: 0.72"></div>
                    <!-- threshold band hint via a faint sector to target -->
                    <div class="chart-points" role="list">
                      <div
                        class="chart-point"
                        role="listitem"
                        [style]="{
                          '--chart-to': target,
                          '--chart-inner': 0.64,
                          '--chart-outer': 0.72,
                          '--chart-color': 'var(--chart-3)',
                          '--sb-chart-fill-opacity': 0.2
                        }"
                      >
                        <span class="chart-track"></span>
                        <span class="chart-sector" aria-hidden="true" style="opacity: 0.25"></span>
                      </div>
                      <div
                        class="chart-point"
                        role="listitem"
                        [style]="{
                          '--chart-to': value,
                          '--chart-inner': 0.64,
                          '--chart-outer': 0.72,
                          '--chart-corner': 0.08,
                          '--chart-color': value >= target ? 'var(--chart-1)' : 'var(--chart-4)'
                        }"
                      >
                        <span class="chart-track"></span>
                        <span class="chart-sector" tabindex="0" [attr.aria-label]="'Current ' + value + ' percent'"></span>
                      </div>
                    </div>
                    <div class="chart-center">
                      <span class="chart-center-value" style="font-size: 2.25rem">{{ value }}%</span>
                      <span class="chart-center-label">of {{ target }}% target</span>
                    </div>
                  </div>
                </div>
              </sb-chart-container>
            </sb-card-content>
            <sb-card-footer class="small fg-3 d-flex justify-content-between w-100">
              <span>Thresholds: 70% warn · {{ target }}% target</span>
              <span>4 pts to go</span>
            </sb-card-footer>
          </sb-card>
        </div>
      </div>
    </section>
  `,
})
export class Chart16Page {
  protected readonly value = value;
  protected readonly target = target;
  protected readonly max = max;
  protected readonly status = status;
  protected readonly badgeVariant = badgeVariant;
}
