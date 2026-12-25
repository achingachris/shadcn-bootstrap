import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbCardImports } from "@/components/ui/card";
import { SbCol, SbRow } from "@/components/ui/grid";

const sources = [
  { name: "Organic", value: 420 },
  { name: "Paid", value: 310 },
  { name: "Referral", value: 180 },
];

const outcomes = [
  { name: "Signup", value: 390 },
  { name: "Bounce", value: 320 },
  { name: "Subscribe", value: 200 },
];

// Paths roughly map source rows to outcome rows
const links = [
  { d: "M0 40 C120 40, 120 50, 240 50", w: 28 },
  { d: "M0 40 C120 40, 120 150, 240 150", w: 14 },
  { d: "M0 120 C120 120, 120 50, 240 50", w: 18 },
  { d: "M0 120 C120 120, 120 150, 240 150", w: 16 },
  { d: "M0 120 C120 120, 120 250, 240 250", w: 10 },
  { d: "M0 200 C120 200, 120 250, 240 250", w: 22 },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
// The node columns are .nodes, not the CSS module's .col: Angular keeps class names as written, and .col is Bootstrap's grid column.
@Component({
  selector: "app-chart-20-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbCardImports, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div sbRow>
        <div sbCol [span]="12" [lg]="10" style="margin-inline: auto">
          <sb-card>
            <sb-card-header>
              <sb-card-title>Traffic flow</sb-card-title>
              <sb-card-description>Sources on the left, outcomes on the right</sb-card-description>
            </sb-card-header>
            <sb-card-content>
              <div class="sankey" role="img" aria-label="Sankey diagram of traffic from source to outcome">
                <div class="nodes">
                  @for (s of sources; track s.name) {
                    <div class="node">
                      {{ s.name }}
                      <div class="fg-3 fw-normal small">{{ s.value.toLocaleString("en-US") }}</div>
                    </div>
                  }
                </div>
                <svg class="flows" viewBox="0 0 240 300" preserveAspectRatio="none" aria-hidden="true">
                  @for (link of links; track link.d) {
                    <path class="flow" [attr.d]="link.d" [attr.stroke-width]="link.w" />
                  }
                </svg>
                <div class="nodes">
                  @for (o of outcomes; track o.name) {
                    <div class="node">
                      {{ o.name }}
                      <div class="fg-3 fw-normal small">{{ o.value.toLocaleString("en-US") }}</div>
                    </div>
                  }
                </div>
              </div>
              <p class="caption mb-0">Organic and paid feed most signups; referral leans toward subscribe.</p>
            </sb-card-content>
          </sb-card>
        </div>
      </div>
    </section>
  `,
  styles: `
    @layer custom {
      .sankey {
        display: grid;
        grid-template-columns: auto 1fr auto;
        gap: 0.75rem;
        align-items: stretch;
        min-height: 16rem;
      }

      .nodes {
        display: flex;
        flex-direction: column;
        justify-content: space-around;
        gap: 0.5rem;
      }

      .node {
        padding: 0.65rem 0.85rem;
        border-radius: var(--bs-border-radius-sm, 0.375rem);
        background: var(--muted);
        border: 1px solid var(--border);
        font-size: 0.8125rem;
        font-weight: 500;
        min-width: 6.5rem;
      }

      .flows {
        width: 100%;
        height: 100%;
        min-height: 16rem;
      }

      .flow {
        fill: none;
        stroke-linecap: butt;
        opacity: 0.45;
      }

      .flow:nth-child(1) {
        stroke: var(--chart-1);
      }

      .flow:nth-child(2) {
        stroke: var(--chart-2);
      }

      .flow:nth-child(3) {
        stroke: var(--chart-3);
      }

      .flow:nth-child(4) {
        stroke: var(--chart-4);
      }

      .flow:nth-child(5) {
        stroke: var(--chart-5);
      }

      .flow:nth-child(6) {
        stroke: var(--chart-1);
      }

      .caption {
        margin-block-start: 1rem;
        font-size: 0.8125rem;
        color: var(--bs-secondary-color, var(--muted-foreground));
      }
    }
  `,
})
export class Chart20Page {
  protected readonly sources = sources;
  protected readonly outcomes = outcomes;
  protected readonly links = links;
}
