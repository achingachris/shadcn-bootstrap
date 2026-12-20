import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbCardImports } from "@/components/ui/card";
import { SbCol, SbRow } from "@/components/ui/grid";

const points = [
  { name: "A", x: 22, y: 35 },
  { name: "B", x: 28, y: 48 },
  { name: "C", x: 35, y: 40 },
  { name: "D", x: 42, y: 62 },
  { name: "E", x: 48, y: 55 },
  { name: "F", x: 55, y: 70 },
  { name: "G", x: 62, y: 58 },
  { name: "H", x: 70, y: 78 },
  { name: "I", x: 78, y: 72 },
  { name: "J", x: 85, y: 88 },
  { name: "K", x: 30, y: 72 },
  { name: "L", x: 68, y: 32 },
];

const midX = 50;
const midY = 50;
// Simple trend: y ≈ 0.8x + 15
const trend = { x1: 10, y1: 23, x2: 90, y2: 87 };

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-chart-18-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbCardImports, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div sbRow>
        <div sbCol [span]="12" [lg]="9" style="margin-inline: auto">
          <sb-card>
            <sb-card-header>
              <sb-card-title>Effort vs impact</sb-card-title>
              <sb-card-description>Initiatives plotted with a fitted trend</sb-card-description>
            </sb-card-header>
            <sb-card-content>
              <div class="plot" role="img" aria-label="Scatter plot of effort versus impact with trend line">
                <span class="quad tl">High impact · low effort</span>
                <span class="quad tr">High impact · high effort</span>
                <span class="quad bl">Low impact · low effort</span>
                <span class="quad br">Low impact · high effort</span>
                <svg class="trend" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  <line [attr.x1]="trend.x1" [attr.y1]="100 - trend.y1" [attr.x2]="trend.x2" [attr.y2]="100 - trend.y2" />
                </svg>
                @for (p of points; track p.name) {
                  <button
                    type="button"
                    class="point border-0 p-0"
                    [style.inset-inline-start.%]="p.x"
                    [style.inset-block-end.%]="p.y"
                    [title]="p.name + ': effort ' + p.x + ', impact ' + p.y"
                    [attr.aria-label]="p.name + ', effort ' + p.x + ', impact ' + p.y"
                  ></button>
                }
              </div>
              <div class="axis">
                <span>Effort →</span>
                <span>Mid {{ midX }}/{{ midY }}</span>
                <span>Impact ↑</span>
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
        position: relative;
        height: 18rem;
        border: 1px solid var(--border);
        border-radius: var(--bs-border-radius, 0.5rem);
        background:
          linear-gradient(to right, transparent calc(50% - 0.5px), color-mix(in oklab, var(--border) 80%, transparent) 50%, transparent calc(50% + 0.5px)),
          linear-gradient(to top, transparent calc(50% - 0.5px), color-mix(in oklab, var(--border) 80%, transparent) 50%, transparent calc(50% + 0.5px));
      }

      .quad {
        position: absolute;
        font-size: 0.75rem;
        color: var(--bs-secondary-color, var(--muted-foreground));
        pointer-events: none;
      }

      .tl {
        inset-block-start: 0.75rem;
        inset-inline-start: 0.75rem;
      }

      .tr {
        inset-block-start: 0.75rem;
        inset-inline-end: 0.75rem;
      }

      .bl {
        inset-block-end: 0.75rem;
        inset-inline-start: 0.75rem;
      }

      .br {
        inset-block-end: 0.75rem;
        inset-inline-end: 0.75rem;
      }

      .point {
        position: absolute;
        width: 0.65rem;
        height: 0.65rem;
        border-radius: 999px;
        background: var(--chart-1);
        translate: -50% 50%;
      }

      .point:focus-visible {
        outline: 2px solid var(--ring);
        outline-offset: 2px;
      }

      .trend {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
      }

      .trend line {
        stroke: var(--chart-3);
        stroke-width: 1.5;
        stroke-dasharray: 4 4;
      }

      .axis {
        display: flex;
        justify-content: space-between;
        margin-block-start: 0.5rem;
        font-size: 0.75rem;
        color: var(--bs-secondary-color, var(--muted-foreground));
      }
    }
  `,
})
export class Chart18Page {
  protected readonly points = points;
  protected readonly midX = midX;
  protected readonly midY = midY;
  protected readonly trend = trend;
}
