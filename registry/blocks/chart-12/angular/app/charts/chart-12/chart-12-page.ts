import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbCardImports } from "@/components/ui/card";
import { SbChartImports } from "@/components/ui/chart";
import { SbCol, SbRow } from "@/components/ui/grid";

const raw = [
  { name: "Product", value: 420, color: "var(--chart-1)" },
  { name: "Services", value: 280, color: "var(--chart-2)" },
  { name: "Licensing", value: 190, color: "var(--chart-3)" },
  { name: "Support", value: 140, color: "var(--chart-4)" },
  { name: "Other", value: 70, color: "var(--chart-5)" },
].sort((a, b) => b.value - a.value);

const total = raw.reduce((sum, d) => sum + d.value, 0);
const slices = raw.reduce<
  { name: string; value: number; color: string; from: number; to: number; pct: number }[]
>((acc, item) => {
  const from = acc.length ? acc[acc.length - 1].to : 0;
  const to = from + item.value;
  acc.push({ ...item, from, to, pct: (item.value / total) * 100 });
  return acc;
}, []);

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-chart-12-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbCardImports, SbChartImports, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div sbRow class="align-items-center" [gutter]="6">
        <div sbCol [span]="12" [md]="6">
          <sb-card>
            <sb-card-header>
              <sb-card-title>Revenue mix</sb-card-title>
              <sb-card-description>Share of Q1 revenue by line</sb-card-description>
            </sb-card-header>
            <sb-card-content>
              <sb-chart-container>
                <div class="chart-plot" role="group" aria-label="Revenue mix pie chart">
                  <div class="chart-pie" [style.--chart-max]="total">
                    <div class="chart-points" role="list">
                      @for (s of slices; track s.name) {
                        <div
                          class="chart-point"
                          role="listitem"
                          [style]="{ '--chart-from': s.from || null, '--chart-to': s.to, '--chart-color': s.color }"
                        >
                          <span class="chart-sector" tabindex="0" [attr.aria-label]="s.name + ': ' + s.value"></span>
                          <sb-chart-tooltip>
                            <sb-chart-tooltip-content>
                              <div class="chart-tooltip-item">
                                <span
                                  class="chart-tooltip-indicator chart-tooltip-indicator-dot"
                                  [style.--chart-indicator]="s.color"
                                ></span>
                                <span class="chart-tooltip-name">{{ s.name }}</span>
                                <span class="chart-tooltip-value">
                                  {{ "$" + s.value.toLocaleString("en-US") }}k · {{ s.pct.toFixed(0) }}%
                                </span>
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
        <div sbCol [span]="12" [md]="6">
          <ol class="list-unstyled d-flex flex-column gap-3 mb-0" aria-label="Ranked legend">
            @for (s of slices; track s.name; let i = $index) {
              <li class="d-flex align-items-center justify-content-between gap-3 border-bottom pb-3">
                <span class="d-flex align-items-center gap-3">
                  <span class="fg-3 font-monospace" style="width: 1.25rem">
                    {{ i + 1 }}
                  </span>
                  <span
                    class="rounded-1"
                    style="width: 0.75rem; height: 0.75rem"
                    [style.background-color]="s.color"
                    aria-hidden="true"
                  ></span>
                  <span class="fw-medium">{{ s.name }}</span>
                </span>
                <span class="d-flex align-items-baseline gap-2 font-monospace">
                  <span>{{ s.pct.toFixed(0) }}%</span>
                  <span class="fg-3 small">{{ "$" + s.value.toLocaleString("en-US") }}k</span>
                </span>
              </li>
            }
          </ol>
        </div>
      </div>
    </section>
  `,
})
export class Chart12Page {
  protected readonly total = total;
  protected readonly slices = slices;
}
