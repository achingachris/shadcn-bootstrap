import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbCardImports } from "@/components/ui/card";
import { SbCol, SbRow } from "@/components/ui/grid";

const cells = [
  { className: "a", name: "Engineering", value: "$420k", pct: "38%" },
  { className: "b", name: "Marketing", value: "$210k", pct: "19%" },
  { className: "c", name: "Sales", value: "$165k", pct: "15%" },
  { className: "d", name: "Support", value: "$120k", pct: "11%" },
  { className: "e", name: "Operations", value: "$185k", pct: "17%" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-chart-14-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbCardImports, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div sbRow>
        <div sbCol [span]="12" [lg]="10" style="margin-inline: auto">
          <sb-card>
            <sb-card-header>
              <sb-card-title>Spend by category</sb-card-title>
              <sb-card-description>Operating budget for the current quarter</sb-card-description>
            </sb-card-header>
            <sb-card-content>
              <div class="tree" role="list" aria-label="Treemap of spend by category">
                @for (cell of cells; track cell.name) {
                  <div
                    [class]="'cell ' + cell.className"
                    role="listitem"
                    tabindex="0"
                    [attr.aria-label]="cell.name + ': ' + cell.value + ', ' + cell.pct"
                  >
                    <span class="name">{{ cell.name }}</span>
                    <span class="value">{{ cell.value }} · {{ cell.pct }}</span>
                  </div>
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
      .tree {
        display: grid;
        grid-template-columns: 2fr 1fr 1fr;
        grid-template-rows: 1.4fr 1fr 0.8fr;
        gap: 0.35rem;
        min-height: 18rem;
      }

      .cell {
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        gap: 0.15rem;
        padding: 0.75rem;
        border-radius: var(--bs-border-radius, 0.5rem);
        color: light-dark(oklch(0.145 0 0), oklch(0.145 0 0));
        min-height: 4rem;
      }

      .cell:focus-visible {
        outline: 2px solid var(--ring);
        outline-offset: 2px;
      }

      .name {
        font-size: 0.8125rem;
        font-weight: 500;
      }

      .value {
        font-size: 0.75rem;
        opacity: 0.9;
        font-variant-numeric: tabular-nums;
      }

      .a {
        color: light-dark(oklch(0.145 0 0), oklch(1 0 0));
        grid-column: 1;
        grid-row: 1 / span 2;
        background: var(--chart-1);
      }

      .b {
        color: light-dark(oklch(0.145 0 0), oklch(0.145 0 0));
        grid-column: 2 / span 2;
        grid-row: 1;
        background: var(--chart-2);
      }

      .c {
        color: light-dark(oklch(1 0 0), oklch(0.145 0 0));
        grid-column: 2;
        grid-row: 2;
        background: var(--chart-3);
      }

      .d {
        color: light-dark(oklch(0.145 0 0), oklch(1 0 0));
        grid-column: 3;
        grid-row: 2;
        background: var(--chart-4);
      }

      .e {
        color: light-dark(oklch(0.145 0 0), oklch(0.145 0 0));
        grid-column: 1 / span 3;
        grid-row: 3;
        background: var(--chart-5);
      }
    }
  `,
})
export class Chart14Page {
  protected readonly cells = cells;
}
