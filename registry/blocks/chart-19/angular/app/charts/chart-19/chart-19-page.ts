import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbCardImports } from "@/components/ui/card";
import { SbCol, SbRow } from "@/components/ui/grid";

const bubbles = [
  { name: "US", x: 72, y: 68, size: 420 },
  { name: "EU", x: 58, y: 55, size: 310 },
  { name: "APAC", x: 40, y: 78, size: 260 },
  { name: "LATAM", x: 35, y: 42, size: 140 },
  { name: "MEA", x: 28, y: 30, size: 90 },
];

const sizeMax = Math.max(...bubbles.map((b) => b.size));
const diameter = (size: number) => 1.5 + (size / sizeMax) * 4.5;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-chart-19-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbCardImports, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div sbRow>
        <div sbCol [span]="12" [lg]="9" style="margin-inline: auto">
          <sb-card>
            <sb-card-header>
              <sb-card-title>Markets</sb-card-title>
              <sb-card-description>Growth (x) · margin (y) · bubble size is revenue</sb-card-description>
            </sb-card-header>
            <sb-card-content>
              <div class="plot" role="img" aria-label="Bubble chart of markets by growth, margin, and revenue">
                @for (b of bubbles; track b.name) {
                  <button
                    type="button"
                    class="bubble border-0 p-0"
                    [style.inset-inline-start.%]="b.x"
                    [style.inset-block-end.%]="b.y"
                    [style.width.rem]="diameter(b.size)"
                    [style.height.rem]="diameter(b.size)"
                    [attr.aria-label]="b.name + ': growth ' + b.x + ', margin ' + b.y + ', revenue ' + b.size + ' million'"
                  >
                    {{ b.name }}
                  </button>
                }
              </div>
              <div class="axis">
                <span>Growth →</span>
                <span>Margin ↑</span>
              </div>
              <div class="legend">
                @for (b of bubbles; track b.name) {
                  <span>{{ b.name }}: \${{ b.size }}M</span>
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
        position: relative;
        height: 18rem;
        border: 1px solid var(--border);
        border-radius: var(--bs-border-radius, 0.5rem);
      }

      .bubble {
        position: absolute;
        border-radius: 999px;
        background: color-mix(in oklab, var(--chart-1) 55%, transparent);
        border: 1px solid var(--chart-1);
        translate: -50% 50%;
        display: grid;
        place-items: center;
        font-size: 0.65rem;
        font-weight: 500;
        color: var(--foreground);
      }

      .bubble:nth-child(2) {
        background: color-mix(in oklab, var(--chart-2) 55%, transparent);
        border-color: var(--chart-2);
      }

      .bubble:nth-child(3) {
        background: color-mix(in oklab, var(--chart-3) 55%, transparent);
        border-color: var(--chart-3);
      }

      .bubble:nth-child(4) {
        background: color-mix(in oklab, var(--chart-4) 55%, transparent);
        border-color: var(--chart-4);
      }

      .bubble:nth-child(5) {
        background: color-mix(in oklab, var(--chart-5) 55%, transparent);
        border-color: var(--chart-5);
      }

      .bubble:focus-visible {
        outline: 2px solid var(--ring);
        outline-offset: 2px;
      }

      .axis {
        display: flex;
        justify-content: space-between;
        margin-block-start: 0.5rem;
        font-size: 0.75rem;
        color: var(--bs-secondary-color, var(--muted-foreground));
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
export class Chart19Page {
  protected readonly bubbles = bubbles;
  protected readonly diameter = diameter;
}
