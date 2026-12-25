import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideTrendingDown, LucideTrendingUp } from "@lucide/angular";
import { SbBadge } from "@/components/ui/badge";
import { SbCardImports } from "@/components/ui/card";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-section-cards",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideTrendingDown, LucideTrendingUp, SbBadge, SbCardImports],
  host: { class: "d-contents" },
  template: `
    <div class="px-5 lg:px-7 cards">
      <sb-card class="card">
        <sb-card-header>
          <sb-card-description>Total Revenue</sb-card-description>
          <sb-card-title class="value">$1,250.00</sb-card-title>
          <sb-card-action>
            <span sbBadge variant="outline">
              <svg lucideTrendingUp></svg>
              +12.5%
            </span>
          </sb-card-action>
        </sb-card-header>
        <sb-card-footer class="flex-column align-items-start gap-2 fs-sm">
          <div class="d-flex gap-3 fw-medium">
            Trending up this month <svg lucideTrendingUp [size]="16"></svg>
          </div>
          <div class="fg-3">Visitors for the last 6 months</div>
        </sb-card-footer>
      </sb-card>
      <sb-card class="card">
        <sb-card-header>
          <sb-card-description>New Customers</sb-card-description>
          <sb-card-title class="value">1,234</sb-card-title>
          <sb-card-action>
            <span sbBadge variant="outline">
              <svg lucideTrendingDown></svg>
              -20%
            </span>
          </sb-card-action>
        </sb-card-header>
        <sb-card-footer class="flex-column align-items-start gap-2 fs-sm">
          <div class="d-flex gap-3 fw-medium">
            Down 20% this period <svg lucideTrendingDown [size]="16"></svg>
          </div>
          <div class="fg-3">Acquisition needs attention</div>
        </sb-card-footer>
      </sb-card>
      <sb-card class="card">
        <sb-card-header>
          <sb-card-description>Active Accounts</sb-card-description>
          <sb-card-title class="value">45,678</sb-card-title>
          <sb-card-action>
            <span sbBadge variant="outline">
              <svg lucideTrendingUp></svg>
              +12.5%
            </span>
          </sb-card-action>
        </sb-card-header>
        <sb-card-footer class="flex-column align-items-start gap-2 fs-sm">
          <div class="d-flex gap-3 fw-medium">
            Strong user retention <svg lucideTrendingUp [size]="16"></svg>
          </div>
          <div class="fg-3">Engagement exceed targets</div>
        </sb-card-footer>
      </sb-card>
      <sb-card class="card">
        <sb-card-header>
          <sb-card-description>Growth Rate</sb-card-description>
          <sb-card-title class="value">4.5%</sb-card-title>
          <sb-card-action>
            <span sbBadge variant="outline">
              <svg lucideTrendingUp></svg>
              +4.5%
            </span>
          </sb-card-action>
        </sb-card-header>
        <sb-card-footer class="flex-column align-items-start gap-2 fs-sm">
          <div class="d-flex gap-3 fw-medium">
            Steady performance increase <svg lucideTrendingUp [size]="16"></svg>
          </div>
          <div class="fg-3">Meets growth projections</div>
        </sb-card-footer>
      </sb-card>
    </div>
  `,
  styles: `
    /* shadcn's @xl/main:grid-cols-2 @5xl/main:grid-cols-4, the cards' primary tint, and the value's
       @[250px]/card:text-3xl: container queries, which Bootstrap has no utilities for. */
    @layer custom {
      .cards {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 1rem;
      }

      @container main (width >= 36rem) {
        .cards {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }

      @container main (width >= 64rem) {
        .cards {
          grid-template-columns: repeat(4, minmax(0, 1fr));
        }
      }

      .cards > .card {
        container-type: inline-size;
        background-image: linear-gradient(to top, light-dark(color-mix(in oklab, var(--primary) 5%, var(--card)), var(--card)), var(--card));
        box-shadow: var(--bs-box-shadow-xs);
      }

      .value {
        font-size: 1.5rem;
        font-weight: 600;
        line-height: 2rem;
        font-variant-numeric: tabular-nums;
      }

      @container (width >= 250px) {
        .value {
          font-size: 1.875rem;
          line-height: 2.25rem;
        }
      }
    }
  `,
})
export class SectionCards {}
