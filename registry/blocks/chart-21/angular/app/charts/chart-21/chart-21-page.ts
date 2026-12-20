import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbCardImports } from "@/components/ui/card";
import { SbCol, SbRow } from "@/components/ui/grid";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const hours = Array.from({ length: 24 }, (_, i) => i);

// Deterministic fake intensity 0-4
function intensity(day: number, hour: number) {
  const work = day < 5;
  if (hour < 7 || hour > 21) return hour % 5 === 0 ? 1 : 0;
  if (work && hour >= 9 && hour <= 17) return 2 + ((day + hour) % 3);
  if (!work && hour >= 11 && hour <= 18) return 1 + ((day + hour) % 3);
  return (day + hour) % 3;
}

const colors = [
  "color-mix(in oklab, var(--chart-1) 12%, var(--muted))",
  "color-mix(in oklab, var(--chart-1) 35%, transparent)",
  "color-mix(in oklab, var(--chart-1) 55%, transparent)",
  "color-mix(in oklab, var(--chart-1) 75%, transparent)",
  "var(--chart-1)",
];

// Each weekday with its 24 hourly levels.
const rows = days.map((day, di) => ({ day, cells: hours.map((hour) => ({ hour, level: intensity(di, hour) })) }));

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
// The heatmap is .heatmap, not the CSS module's .grid: Angular keeps class names as written, and .grid is Bootstrap's CSS grid layout.
@Component({
  selector: "app-chart-21-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbCardImports, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div sbRow>
        <div sbCol [span]="12" style="margin-inline: auto">
          <sb-card>
            <sb-card-header>
              <sb-card-title>Active hours</sb-card-title>
              <sb-card-description>Sessions by weekday and hour of day</sb-card-description>
            </sb-card-header>
            <sb-card-content class="overflow-x-auto">
              <div class="heatmap" role="grid" aria-label="Activity heatmap by weekday and hour">
                @for (row of rows; track row.day) {
                  <div role="row" style="display: contents">
                    <span class="day">{{ row.day }}</span>
                    @for (cell of row.cells; track cell.hour) {
                      <button
                        type="button"
                        class="cell"
                        [style.background]="colors[cell.level]"
                        [title]="row.day + ' ' + cell.hour + ':00 · level ' + cell.level"
                        [attr.aria-label]="row.day + ' at ' + cell.hour + ':00, intensity ' + cell.level + ' of 4'"
                      ></button>
                    }
                  </div>
                }
              </div>
              <div class="hours" aria-hidden="true">
                <span></span>
                @for (h of hours; track h) {
                  <span>{{ h % 3 === 0 ? h : "" }}</span>
                }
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
      .heatmap {
        display: grid;
        grid-template-columns: 2.5rem repeat(24, minmax(0, 1fr));
        gap: 0.2rem;
        align-items: center;
      }

      .day {
        font-size: 0.7rem;
        color: var(--bs-secondary-color, var(--muted-foreground));
      }

      .cell {
        aspect-ratio: 1;
        border-radius: 0.15rem;
        border: 0;
        padding: 0;
        min-width: 0;
      }

      .cell:focus-visible {
        outline: 2px solid var(--ring);
        outline-offset: 1px;
      }

      .hours {
        display: grid;
        grid-template-columns: 2.5rem repeat(24, minmax(0, 1fr));
        gap: 0.2rem;
        margin-block-start: 0.35rem;
        font-size: 0.65rem;
        color: var(--bs-secondary-color, var(--muted-foreground));
        text-align: center;
      }

      .legend {
        display: flex;
        align-items: center;
        gap: 0.35rem;
        margin-block-start: 1rem;
        font-size: 0.75rem;
        color: var(--bs-secondary-color, var(--muted-foreground));
      }

      .swatch {
        width: 0.75rem;
        height: 0.75rem;
        border-radius: 0.15rem;
      }
    }
  `,
})
export class Chart21Page {
  protected readonly rows = rows;
  protected readonly hours = hours;
  protected readonly colors = colors;
}
