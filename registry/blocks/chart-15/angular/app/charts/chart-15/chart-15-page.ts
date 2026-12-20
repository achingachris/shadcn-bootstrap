import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbCardImports } from "@/components/ui/card";
import { SbCol, SbRow } from "@/components/ui/grid";

const steps = [
  { name: "Visited", value: 12400 },
  { name: "Signed up", value: 4100 },
  { name: "Activated", value: 2650 },
  { name: "Trial started", value: 1480 },
  { name: "Paid", value: 620 },
];

const max = steps[0].value;

// Each step's width, and its drop-off and kept rate against the step before it.
const rows = steps.map((step, i) => {
  const prev = steps[i - 1];
  const width = `${Math.max((step.value / max) * 100, 28)}%`;
  const drop = prev ? ((prev.value - step.value) / prev.value) * 100 : 0;
  const rate = prev ? (step.value / prev.value) * 100 : 100;
  return { ...step, width, drop, rate };
});

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-chart-15-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbCardImports, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div sbRow>
        <div sbCol [span]="12" [lg]="8" style="margin-inline: auto">
          <sb-card>
            <sb-card-header>
              <sb-card-title>Signup funnel</sb-card-title>
              <sb-card-description>Step-to-step conversion for the last 30 days</sb-card-description>
            </sb-card-header>
            <sb-card-content>
              <div class="funnel" role="list" aria-label="Conversion funnel">
                @for (step of rows; track step.name; let i = $index) {
                  <div class="w-100 d-flex flex-column align-items-center" role="listitem">
                    @if (i > 0) {
                      <div class="meta">
                        <span class="drop">
                          Drop-off {{ step.drop.toFixed(0) }}% · kept {{ step.rate.toFixed(0) }}%
                        </span>
                      </div>
                    }
                    <div class="step" [style.width]="step.width" tabindex="0">
                      <span class="fw-medium">{{ step.name }}</span>
                      <span class="font-monospace">{{ step.value.toLocaleString("en-US") }}</span>
                    </div>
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
      .funnel {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        align-items: center;
      }

      .step {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        padding: 0.85rem 1rem;
        border-radius: var(--bs-border-radius, 0.5rem);
        background: var(--chart-1);
        color: var(--background);
        min-height: 3rem;
      }

      .meta {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem 1rem;
        width: min(100%, 28rem);
        margin-block: 0.15rem 0.35rem;
        font-size: 0.8125rem;
      }

      .drop {
        color: var(--bs-secondary-color, var(--muted-foreground));
      }
    }
  `,
})
export class Chart15Page {
  protected readonly rows = rows;
}
