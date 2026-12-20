import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";

type Cadence = "monthly" | "quarterly";

const summaries: Record<
  Cadence,
  {
    headline: [string, string, string][];
    tiers: [string, string, number, string][];
  }
> = {
  monthly: {
    headline: [
      ["MRR", "$128,400", "+14.2% MoM"],
      ["New business", "$21,900", "38 accounts"],
      ["Expansion", "$9,400", "14 upgrades"],
      ["Churned MRR", "$3,120", "2.4% logo churn"],
    ],
    tiers: [
      ["Enterprise", "$68,200", 53, "var(--chart-1)"],
      ["Team", "$41,800", 33, "var(--chart-2)"],
      ["Pro", "$18,400", 14, "var(--chart-3)"],
    ],
  },
  quarterly: {
    headline: [
      ["Q2 Revenue", "$374,900", "+19.6% QoQ"],
      ["New business", "$64,200", "109 accounts"],
      ["Expansion", "$28,600", "41 upgrades"],
      ["Churned MRR", "$8,940", "2.1% logo churn"],
    ],
    tiers: [
      ["Enterprise", "$204,500", 55, "var(--chart-1)"],
      ["Team", "$118,900", 32, "var(--chart-2)"],
      ["Pro", "$51,500", 13, "var(--chart-3)"],
    ],
  },
};

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-revenue-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 68rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3 border-bottom pb-4">
        <div>
          <p class="fg-3 small mb-1">Finance</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Revenue summary</h1>
        </div>
        <div class="d-inline-flex border p-1 gap-1" style="border-radius: var(--radius)" role="group" aria-label="Reporting period">
          <button sbButton type="button" size="sm" [variant]="cadence() === 'monthly' ? 'default' : 'ghost'" (click)="cadence.set('monthly')">
            Monthly
          </button>
          <button sbButton type="button" size="sm" [variant]="cadence() === 'quarterly' ? 'default' : 'ghost'" (click)="cadence.set('quarterly')">
            Quarterly
          </button>
        </div>
      </header>

      <div sbRow class="g-0 border-bottom">
        @for (item of current().headline; track item[0]) {
          <div sbCol [span]="6" [lg]="3" class="pb-4 pe-4">
            <span class="fg-3 small d-block mb-1">{{ item[0] }}</span>
            <strong class="h2 d-block mb-1" style="letter-spacing: -0.04em; font-variant-numeric: tabular-nums">{{ item[1] }}</strong>
            <span class="fg-3 small">{{ item[2] }}</span>
          </div>
        }
      </div>

      <section class="d-flex flex-column gap-3" aria-label="Revenue by plan tier">
        <h2 class="h6 mb-0">Breakdown by plan tier</h2>
        <div class="d-flex overflow-hidden" style="height: 0.875rem; border-radius: var(--radius)">
          @for (tier of current().tiers; track tier[0]) {
            <div [style.width.%]="tier[2]" [style.background]="tier[3]" [title]="tier[0] + ': ' + tier[2] + '%'"></div>
          }
        </div>
        <div sbRow class="g-3 pt-2">
          @for (tier of current().tiers; track tier[0]) {
            <div sbCol [sm]="4">
              <div class="border p-3 d-flex align-items-center justify-content-between" style="border-radius: var(--radius)">
                <span class="d-inline-flex align-items-center gap-2 small fw-medium">
                  <span style="width: 10px; height: 10px; border-radius: 2px; display: inline-block" [style.background]="tier[3]"></span>
                  {{ tier[0] }}
                </span>
                <span class="font-monospace small">
                  {{ tier[1] }} <span class="fg-3">({{ tier[2] }}%)</span>
                </span>
              </div>
            </div>
          }
        </div>
      </section>
    </main>
  `,
})
export class RevenuePage {
  protected readonly cadence = signal<Cadence>("monthly");
  protected readonly current = computed(() => summaries[this.cadence()]);
}
