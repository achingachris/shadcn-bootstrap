import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbCardImports } from "@/components/ui/card";
import { SbCol, SbRow } from "@/components/ui/grid";

// A tile grid map of the United States: one square per state (and DC), placed so the shape
// reads as the country. Rows are strings of two-letter codes; "." is an empty cell.
const layout = [
  "AK . . . . . . . . . ME",
  ". . . . . WI . . . VT NH",
  "WA ID MT ND MN IL MI . NY MA .",
  "OR NV WY SD IA IN OH PA NJ CT RI",
  "CA UT CO NE MO KY WV VA MD DE .",
  ". AZ NM KS AR TN NC SC DC . .",
  ". . . OK LA MS AL GA . . .",
  "HI . . TX . . . . FL . .",
];

// Illustrative adoption rate, 22 to 91 percent, derived from the code so it is stable.
function rateFor(code: string) {
  return 22 + ((code.charCodeAt(0) * 31 + code.charCodeAt(1) * 17) % 70);
}

type Tile = { code: string; col: number; row: number; value: number };

const tiles: Tile[] = layout.flatMap((line, row) =>
  line.split(" ").flatMap((code, col) => (code === "." ? [] : [{ code, col: col + 1, row: row + 1, value: rateFor(code) }])),
);

const steps = [
  { from: 0, label: "Under 40%", fill: "color-mix(in oklab, var(--chart-1) 18%, var(--muted))" },
  { from: 40, label: "40 to 54%", fill: "color-mix(in oklab, var(--chart-1) 38%, var(--muted))" },
  { from: 55, label: "55 to 69%", fill: "color-mix(in oklab, var(--chart-1) 62%, var(--muted))" },
  { from: 70, label: "70 to 84%", fill: "color-mix(in oklab, var(--chart-1) 84%, var(--muted))" },
  { from: 85, label: "85% and over", fill: "var(--chart-1)" },
];

// The two darkest steps are saturated: near-black reads on the orange in light mode, white on
// the deep blue it becomes in dark mode. The lighter steps are tints, so the foreground reads.
function stepFor(value: number) {
  let index = 0;
  steps.forEach((step, i) => {
    if (value >= step.from) index = i;
  });
  return index;
}

function inkFor(index: number) {
  return index >= 3 ? "light-dark(oklch(0.145 0 0), oklch(1 0 0))" : "var(--foreground)";
}

// Each tile with its step's fill and ink, worked out once.
const cells = tiles.map((tile) => {
  const index = stepFor(tile.value);
  return { ...tile, fill: steps[index].fill, ink: inkFor(index) };
});

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-chart-23-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbCardImports, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div sbRow>
        <div sbCol [span]="12" [lg]="9" style="margin-inline: auto">
          <sb-card>
            <sb-card-header>
              <sb-card-title>Adoption by state</sb-card-title>
              <sb-card-description>Percent of accounts active in the last 30 days</sb-card-description>
            </sb-card-header>
            <sb-card-content>
              <div class="map" role="group" aria-label="Tile map of adoption by state">
                @for (tile of cells; track tile.code) {
                  <button
                    type="button"
                    class="tile"
                    [style]="{ 'grid-column': tile.col, 'grid-row': tile.row, background: tile.fill, color: tile.ink }"
                    [attr.aria-label]="tile.code + ': ' + tile.value + ' percent'"
                    [title]="tile.code + ': ' + tile.value + '%'"
                  >
                    {{ tile.code }}
                  </button>
                }
              </div>
              <ul class="scale" aria-label="Color scale">
                @for (step of steps; track step.label) {
                  <li>
                    <span class="swatch" [style.background]="step.fill"></span>
                    {{ step.label }}
                  </li>
                }
              </ul>
            </sb-card-content>
          </sb-card>
        </div>
      </div>
    </section>
  `,
  styles: `
    @layer custom {
      .map {
        display: grid;
        grid-template-columns: repeat(11, minmax(0, 1fr));
        gap: 0.25rem;
        max-width: 36rem;
        margin-inline: auto;
      }

      .tile {
        aspect-ratio: 1;
        display: grid;
        place-items: center;
        padding: 0;
        font-size: clamp(0.5rem, 1.6vw, 0.75rem);
        font-weight: 600;
        border: 0;
        border-radius: 0.3rem;
      }

      .tile:hover {
        outline: 2px solid var(--foreground);
        outline-offset: 1px;
      }

      .tile:focus-visible {
        outline: 2px solid var(--ring);
        outline-offset: 2px;
      }

      .scale {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: 0.5rem 1rem;
        padding: 0;
        margin: 1.5rem 0 0;
        font-size: 0.75rem;
        color: var(--muted-foreground);
        list-style: none;
      }

      .scale li {
        display: flex;
        align-items: center;
        gap: 0.375rem;
      }

      .swatch {
        width: 0.875rem;
        height: 0.875rem;
        border-radius: 0.2rem;
      }
    }
  `,
})
export class Chart23Page {
  protected readonly cells = cells;
  protected readonly steps = steps;
}
