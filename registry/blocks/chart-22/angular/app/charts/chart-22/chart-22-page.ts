import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbCardImports } from "@/components/ui/card";
import { SbCol, SbRow } from "@/components/ui/grid";

const weeks = 53;
const days = 7;
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const colors = [
  "color-mix(in oklab, var(--chart-1) 10%, var(--muted))",
  "color-mix(in oklab, var(--chart-1) 35%, transparent)",
  "color-mix(in oklab, var(--chart-1) 55%, transparent)",
  "color-mix(in oklab, var(--chart-1) 75%, transparent)",
  "var(--chart-1)",
];

function level(week: number, day: number) {
  const n = (week * 7 + day) * 17;
  if (n % 11 === 0) return 0;
  return n % 5;
}

const cells = Array.from({ length: weeks * days }, (_, i) => {
  const week = Math.floor(i / days);
  const day = i % days;
  return { week, day, level: level(week, day), key: `${week}-${day}` };
});

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-chart-22-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbCardImports, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div sbRow>
        <div sbCol [span]="12" style="margin-inline: auto">
          <sb-card>
            <sb-card-header>
              <sb-card-title>Contributions</sb-card-title>
              <sb-card-description>1,284 activities in the last year</sb-card-description>
            </sb-card-header>
            <sb-card-content>
              <div class="wrap">
                <div class="months" aria-hidden="true">
                  @for (m of months; track m) {
                    <span class="month">{{ m }}</span>
                  }
                </div>
                <div class="graph" role="img" aria-label="Contribution graph for the past year">
                  @for (c of cells; track c.key) {
                    <button
                      type="button"
                      class="cell"
                      [style.background]="colors[c.level]"
                      [title]="'Week ' + (c.week + 1) + ', day ' + (c.day + 1) + ': level ' + c.level"
                      [attr.aria-label]="'Week ' + (c.week + 1) + ', weekday ' + (c.day + 1) + ', intensity ' + c.level + ' of 4'"
                    ></button>
                  }
                </div>
              </div>
              <div class="legend">
                Less
                @for (c of colors; track $index) {
                  <span class="swatch" [style.background]="c"></span>
                }
                More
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
        overflow-x: auto;
      }

      .graph {
        display: grid;
        grid-auto-flow: column;
        grid-template-rows: repeat(7, 0.7rem);
        grid-auto-columns: 0.7rem;
        gap: 0.2rem;
        width: max-content;
      }

      .cell {
        width: 0.7rem;
        height: 0.7rem;
        border-radius: 0.125rem;
        border: 0;
        padding: 0;
      }

      .cell:focus-visible {
        outline: 2px solid var(--ring);
        outline-offset: 1px;
      }

      .months {
        display: flex;
        gap: 0;
        margin-block-end: 0.35rem;
        font-size: 0.7rem;
        color: var(--bs-secondary-color, var(--muted-foreground));
        width: max-content;
      }

      .month {
        width: calc(4 * 0.9rem);
      }

      .legend {
        display: flex;
        align-items: center;
        gap: 0.35rem;
        margin-block-start: 0.85rem;
        font-size: 0.75rem;
        color: var(--bs-secondary-color, var(--muted-foreground));
      }

      .swatch {
        width: 0.7rem;
        height: 0.7rem;
        border-radius: 0.125rem;
      }
    }
  `,
})
export class Chart22Page {
  protected readonly months = months;
  protected readonly cells = cells;
  protected readonly colors = colors;
}
