import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { SbCardImports } from "@/components/ui/card";
import { SbChartImports } from "@/components/ui/chart";
import { SbCol, SbRow } from "@/components/ui/grid";

const raw = [
  { key: "chrome", name: "Chrome", value: 275, color: "var(--chart-1)" },
  { key: "safari", name: "Safari", value: 200, color: "var(--chart-2)" },
  { key: "firefox", name: "Firefox", value: 187, color: "var(--chart-3)" },
  { key: "edge", name: "Edge", value: 173, color: "var(--chart-4)" },
  { key: "other", name: "Other", value: 90, color: "var(--chart-5)" },
];

const total = raw.reduce((sum, d) => sum + d.value, 0);
const slices = raw.reduce<
  { key: string; name: string; value: number; color: string; from: number; to: number }[]
>((acc, item) => {
  const from = acc.length ? acc[acc.length - 1].to : 0;
  acc.push({ ...item, from, to: from + item.value });
  return acc;
}, []);

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-chart-13-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbCardImports, SbChartImports, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div sbRow>
        <div sbCol [span]="12" [lg]="8" style="margin-inline: auto">
          <sb-card>
            <sb-card-header>
              <sb-card-title>Visitors by browser</sb-card-title>
              <sb-card-description>Select a segment to focus the center total</sb-card-description>
            </sb-card-header>
            <sb-card-content>
              <sb-chart-container style="--sb-chart-polar-size: 16rem">
                <div class="chart-plot" role="group" aria-label="Donut chart of visitors by browser">
                  <div
                    class="chart-pie"
                    [style]="{ '--chart-max': total, '--sb-chart-sector-gap': '5px', '--sb-chart-active-offset': '0.04' }"
                  >
                    <div class="chart-points" role="list">
                      @for (s of slices; track s.key) {
                        <div
                          class="chart-point"
                          role="listitem"
                          [attr.data-chart-active]="selected() === s.key ? '1' : null"
                          [style]="{ '--chart-from': s.from || null, '--chart-to': s.to, '--chart-inner': 0.48, '--chart-color': s.color }"
                        >
                          <span
                            class="chart-sector"
                            [class.active]="selected() === s.key"
                            tabindex="0"
                            [attr.aria-label]="s.name + ': ' + s.value"
                            [attr.aria-pressed]="selected() === s.key"
                            (click)="selected.set(s.key)"
                            (keydown.enter)="$event.preventDefault(); selected.set(s.key)"
                            (keydown.space)="$event.preventDefault(); selected.set(s.key)"
                          ></span>
                          <sb-chart-tooltip>
                            <sb-chart-tooltip-content>
                              <div class="chart-tooltip-item">
                                <span
                                  class="chart-tooltip-indicator chart-tooltip-indicator-dot"
                                  [style.--chart-indicator]="s.color"
                                ></span>
                                <span class="chart-tooltip-name">{{ s.name }}</span>
                                <span class="chart-tooltip-value">{{ s.value.toLocaleString("en-US") }}</span>
                              </div>
                            </sb-chart-tooltip-content>
                          </sb-chart-tooltip>
                        </div>
                      }
                    </div>
                    <div class="chart-center">
                      <span class="chart-center-value">{{ active().value.toLocaleString("en-US") }}</span>
                      <span class="chart-center-label">{{ active().name }}</span>
                    </div>
                  </div>
                </div>
                <sb-chart-legend>
                  <sb-chart-legend-content>
                    @for (s of slices; track s.key) {
                      <button
                        type="button"
                        class="chart-legend-item border-0 bg-transparent p-0"
                        [attr.aria-pressed]="selected() === s.key"
                        [style.opacity]="selected() === s.key ? 1 : 0.55"
                        (click)="selected.set(s.key)"
                      >
                        <span class="chart-legend-swatch" [style.background-color]="s.color"></span>
                        {{ s.name }}
                      </button>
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
export class Chart13Page {
  protected readonly total = total;
  protected readonly slices = slices;
  protected readonly selected = signal(slices[0].key);
  protected readonly active = computed(() => slices.find((s) => s.key === this.selected()) ?? slices[0]);
}
