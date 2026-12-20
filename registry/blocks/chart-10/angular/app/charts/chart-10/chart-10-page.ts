import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbCardImports } from "@/components/ui/card";
import { SbCol, SbRow } from "@/components/ui/grid";

type Box = { name: string; min: number; q1: number; median: number; q3: number; max: number };

const groups: Box[] = [
  { name: "Mobile", min: 40, q1: 62, median: 78, q3: 95, max: 120 },
  { name: "Desktop", min: 55, q1: 80, median: 98, q3: 118, max: 145 },
  { name: "Tablet", min: 48, q1: 70, median: 86, q3: 104, max: 130 },
  { name: "TV", min: 30, q1: 50, median: 66, q3: 82, max: 110 },
];

const scaleMin = 20;
const scaleMax = 160;
const y = (v: number) => ((v - scaleMin) / (scaleMax - scaleMin)) * 100;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-chart-10-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbCardImports, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div sbRow>
        <div sbCol [span]="12" [lg]="10" style="margin-inline: auto">
          <sb-card>
            <sb-card-header>
              <sb-card-title>Session length</sb-card-title>
              <sb-card-description>Minutes by device class (min, Q1, median, Q3, max)</sb-card-description>
            </sb-card-header>
            <sb-card-content>
              <div class="plot" role="img" aria-label="Box plots of session length by device">
                @for (g of groups; track g.name) {
                  <div class="col" [title]="g.name + ': median ' + g.median">
                    <span class="whisker" [style.bottom.%]="y(g.min)" [style.height.%]="y(g.max) - y(g.min)"></span>
                    <span class="cap" [style.bottom.%]="y(g.min)"></span>
                    <span class="cap" [style.bottom.%]="y(g.max)"></span>
                    <span class="box" [style.bottom.%]="y(g.q1)" [style.height.%]="boxHeight(g)">
                      <span class="median" [style.bottom.%]="medianOffset(g)"></span>
                    </span>
                  </div>
                }
              </div>
              <div class="ticks">
                @for (g of groups; track g.name) {
                  <span>{{ g.name }}</span>
                }
              </div>
              <div class="legend" aria-hidden="true">
                @for (g of groups; track g.name) {
                  <span>{{ g.name }}: {{ g.min }}-{{ g.max }} (med {{ g.median }})</span>
                }
              </div>
            </sb-card-content>
          </sb-card>
        </div>
      </div>
    </section>
  `,
  styles: `
    @layer custom {
      .plot {
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: 1fr;
        align-items: end;
        height: 16rem;
        gap: 1rem;
        padding-block: 0.5rem 0;
        border-block-end: 1px solid var(--border);
      }

      .col {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-end;
        height: 100%;
      }

      .whisker {
        position: absolute;
        width: 1px;
        background: var(--foreground);
        opacity: 0.5;
      }

      .cap {
        position: absolute;
        width: 1rem;
        height: 1px;
        background: var(--foreground);
        opacity: 0.5;
      }

      .box {
        position: absolute;
        width: 2.25rem;
        border: 1px solid var(--border);
        border-radius: 0.25rem;
        background: color-mix(in oklab, var(--chart-1) 35%, transparent);
      }

      .median {
        position: absolute;
        inset-inline: 0;
        height: 2px;
        background: var(--chart-1);
      }

      .ticks {
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: 1fr;
        gap: 1rem;
        margin-block-start: 0.5rem;
        font-size: 0.75rem;
        color: var(--bs-secondary-color, var(--muted-foreground));
        text-align: center;
      }

      .legend {
        display: flex;
        flex-wrap: wrap;
        gap: 0.75rem 1.25rem;
        margin-block-start: 1rem;
        font-size: 0.8125rem;
      }
    }
  `,
})
export class Chart10Page {
  protected readonly groups = groups;
  protected readonly y = y;

  protected boxHeight(g: Box) {
    return Math.max(y(g.q3) - y(g.q1), 2);
  }

  protected medianOffset(g: Box) {
    return ((g.median - g.q1) / (g.q3 - g.q1 || 1)) * 100;
  }
}
