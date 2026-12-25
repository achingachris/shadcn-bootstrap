import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbCardImports } from "@/components/ui/card";
import { SbCol, SbRow } from "@/components/ui/grid";

type Step = { label: string; delta: number; kind: "total" | "up" | "down" };

const steps: Step[] = [
  { label: "Open", delta: 420, kind: "total" },
  { label: "Sales", delta: 180, kind: "up" },
  { label: "Refunds", delta: -45, kind: "down" },
  { label: "Fees", delta: -28, kind: "down" },
  { label: "Other", delta: 22, kind: "up" },
  { label: "Close", delta: 0, kind: "total" },
];

type Running = { label: string; bottom: number; top: number; value: number; kind: Step["kind"] };

const running: Running[] = [];
let balance = 0;
for (const step of steps) {
  if (step.kind === "total" && step.label === "Open") {
    balance = step.delta;
    running.push({ label: step.label, bottom: 0, top: balance, value: balance, kind: step.kind });
  } else if (step.kind === "total") {
    running.push({ label: step.label, bottom: 0, top: balance, value: balance, kind: step.kind });
  } else {
    const start = balance;
    balance += step.delta;
    running.push({
      label: step.label,
      bottom: Math.min(start, balance),
      top: Math.max(start, balance),
      value: step.delta,
      kind: step.kind,
    });
  }
}

const max = Math.max(...running.map((r) => r.top)) * 1.05;
const y = (v: number) => (v / max) * 100;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-chart-11-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbCardImports, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div sbRow>
        <div sbCol [span]="12" [lg]="10" style="margin-inline: auto">
          <sb-card>
            <sb-card-header>
              <sb-card-title>Cash bridge</sb-card-title>
              <sb-card-description>Opening balance to close for March</sb-card-description>
            </sb-card-header>
            <sb-card-content>
              <div class="plot" role="img" aria-label="Waterfall from opening to closing balance">
                @for (r of running; track r.label; let last = $last) {
                  <div class="col">
                    @if (!last) {
                      <span class="connector" [style.bottom.%]="y(r.top)" style="width: calc(100% + 0.5rem)"></span>
                    }
                    <span
                      [class]="'bar ' + barClass(r)"
                      [style.bottom.%]="y(r.bottom)"
                      [style.height.%]="barHeight(r)"
                    ></span>
                  </div>
                }
              </div>
              <div class="ticks">
                @for (r of running; track r.label) {
                  <span>{{ r.label }}</span>
                }
              </div>
              <div class="values">
                @for (r of running; track r.label) {
                  <span>{{ r.kind === "total" ? "" : r.value > 0 ? "+" : "" }}{{ r.value }}</span>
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
        gap: 0.5rem;
        padding-block-end: 0;
        border-block-end: 1px solid var(--border);
      }

      .col {
        position: relative;
        height: 100%;
      }

      .bar {
        position: absolute;
        inset-inline: 15%;
        border-radius: 0.25rem 0.25rem 0 0;
      }

      .open,
      .close {
        background: var(--chart-2);
      }

      .up {
        background: var(--chart-1);
      }

      .down {
        background: var(--chart-5);
      }

      .connector {
        position: absolute;
        inset-inline: 50% 0;
        height: 1px;
        background: color-mix(in oklab, var(--foreground) 35%, transparent);
      }

      .ticks {
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: 1fr;
        gap: 0.5rem;
        margin-block-start: 0.5rem;
        font-size: 0.75rem;
        text-align: center;
        color: var(--bs-secondary-color, var(--muted-foreground));
      }

      .values {
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: 1fr;
        gap: 0.5rem;
        margin-block-start: 0.25rem;
        font-size: 0.75rem;
        text-align: center;
        font-variant-numeric: tabular-nums;
      }
    }
  `,
})
export class Chart11Page {
  protected readonly running = running;
  protected readonly y = y;

  protected barClass(r: Running) {
    return r.kind === "total" ? (r.label === "Open" ? "open" : "close") : r.kind;
  }

  protected barHeight(r: Running) {
    return Math.max(y(r.top) - y(r.bottom), 1.5);
  }
}
