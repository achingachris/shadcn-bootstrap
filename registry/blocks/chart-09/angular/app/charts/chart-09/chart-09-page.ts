import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { SbCardImports } from "@/components/ui/card";
import { SbChartImports } from "@/components/ui/chart";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbToggleGroupImports } from "@/components/ui/toggle-group";

const samples = [
  12, 14, 15, 16, 18, 19, 20, 21, 22, 22, 23, 24, 25, 25, 26, 27, 28, 28, 29, 30, 31, 32, 33, 34, 35, 36, 38, 40, 42, 45, 48,
  52, 55, 58, 62,
];

function binsFor(size: number) {
  const min = Math.min(...samples);
  const max = Math.max(...samples);
  const edges: number[] = [];
  for (let start = Math.floor(min / size) * size; start <= max; start += size) {
    edges.push(start);
  }
  return edges.map((start) => {
    const end = start + size;
    const count = samples.filter((v) => v >= start && v < end).length;
    return { tick: `${start}`, label: `${start}-${end - 1}`, value: count, start, end };
  });
}

const median = [...samples].sort((a, b) => a - b)[Math.floor(samples.length / 2)];

let nextId = 0;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-chart-09-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbCardImports, SbChartImports, SbRow, SbCol, SbToggleGroupImports],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div sbRow>
        <div sbCol [span]="12" [lg]="10" style="margin-inline: auto">
          <sb-card>
            <sb-card-header>
              <sb-card-title>Response time</sb-card-title>
              <sb-card-description>Distribution of first-reply minutes</sb-card-description>
              <sb-card-action>
                <sb-toggle-group type="single" variant="outline" [spacing]="0" aria-label="Bin size">
                  @for (size of sizes; track size) {
                    <label sbToggleGroupItem>
                      <input type="radio" [name]="name" [value]="size" [checked]="binSize() === size" (change)="binSize.set(size)" />{{ size }}m
                    </label>
                  }
                </sb-toggle-group>
              </sb-card-action>
            </sb-card-header>
            <sb-card-content>
              <div class="wrap">
                <div class="median" [style.inset-inline-start.%]="medianPct()">
                  <span class="median-label">Median {{ median }}m</span>
                </div>
                <sb-chart-container style="--sb-chart-aspect-ratio: auto; --sb-chart-min-height: 16rem">
                  <div class="chart-plot" role="group" aria-label="Histogram of response times">
                    <div
                      class="chart-bars"
                      [style]="{ '--chart-max': maxCount(), '--sb-chart-bar-radius': '2px', '--sb-chart-bar-category-gap': '0.05' }"
                    >
                      <div class="chart-grid"></div>
                      <div class="chart-points" role="list">
                        @for (bin of bins(); track bin.tick) {
                          <div class="chart-point" role="listitem" tabindex="0">
                            <span class="chart-bar" [style]="{ '--chart-value': bin.value, '--chart-color': 'var(--chart-1)' }"></span>
                            <span class="chart-tick" aria-hidden="true">{{ bin.tick }}</span>
                            <sb-chart-tooltip>
                              <sb-chart-tooltip-content>
                                <div class="chart-tooltip-label">{{ bin.label }} min</div>
                                <div class="chart-tooltip-item">
                                  <span
                                    class="chart-tooltip-indicator chart-tooltip-indicator-dot"
                                    style="--chart-indicator: var(--chart-1)"
                                  ></span>
                                  <span class="chart-tooltip-name">Count</span>
                                  <span class="chart-tooltip-value">{{ bin.value }}</span>
                                </div>
                              </sb-chart-tooltip-content>
                            </sb-chart-tooltip>
                          </div>
                        }
                      </div>
                    </div>
                  </div>
                </sb-chart-container>
              </div>
            </sb-card-content>
          </sb-card>
        </div>
      </div>
    </section>
  `,
  styles: `
    @layer custom {
      .wrap {
        position: relative;
      }

      .median {
        position: absolute;
        inset-block: 0 1.75rem;
        z-index: 2;
        width: 0;
        border-inline-start: 1.5px solid var(--chart-3);
        pointer-events: none;
      }

      .median-label {
        position: absolute;
        inset-block-start: 0;
        translate: -50% -100%;
        font-size: 0.75rem;
        white-space: nowrap;
        color: var(--chart-3);
      }
    }
  `,
})
export class Chart09Page {
  protected readonly median = median;
  protected readonly sizes = ["5", "10", "15"];
  // One name per instance for the radios, as React's useId gives.
  protected readonly name = `chart-09-bin-${nextId++}`;

  protected readonly binSize = signal("5");
  protected readonly bins = computed(() => binsFor(Number(this.binSize())));
  protected readonly maxCount = computed(() => Math.max(...this.bins().map((b) => b.value), 1));
  protected readonly medianPct = computed(() => {
    const bins = this.bins();
    const medianIndex = bins.findIndex((b) => median >= b.start && median < b.end);
    return ((medianIndex + 0.5) / bins.length) * 100;
  });
}
