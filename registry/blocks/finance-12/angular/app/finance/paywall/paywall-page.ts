import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideCheck, LucideLock } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbCardImports } from "@/components/ui/card";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-paywall-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheck, LucideLock, SbButton, SbCardImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto" style="max-width: 42rem">
      <header class="mb-4">
        <p class="fg-3 small mb-1">Insights</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Quarterly finance brief</h1>
      </header>

      <div class="position-relative">
        <article class="d-flex flex-column gap-3 locked" aria-hidden="true">
          @for (paragraph of preview; track paragraph) {
            <p class="mb-0" style="line-height: 1.65">{{ paragraph }}</p>
          }
          <p class="mb-0" style="line-height: 1.65">
            Operating expenses tracked 4 points below forecast after the office consolidation closed.
          </p>
          <p class="mb-0" style="line-height: 1.65">
            Pipeline coverage for next quarter sits at 3.1x, with three enterprise renewals still open.
          </p>
        </article>

        <div class="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3 scrim">
          <sb-card class="w-100" style="max-width: 22rem">
            <sb-card-header>
              <sb-card-title class="d-flex align-items-center gap-2">
                <svg lucideLock [size]="16" aria-hidden="true"></svg>
                Pro content
              </sb-card-title>
              <sb-card-description>Unlock the full brief and archive for your workspace.</sb-card-description>
            </sb-card-header>
            <sb-card-content>
              <ul class="list-unstyled mb-0 d-flex flex-column gap-2">
                @for (perk of perks; track perk) {
                  <li class="d-flex align-items-center gap-2">
                    <svg lucideCheck [size]="14" aria-hidden="true"></svg>
                    <span class="small">{{ perk }}</span>
                  </li>
                }
              </ul>
            </sb-card-content>
            <sb-card-footer class="d-flex flex-column gap-2 align-items-stretch">
              <button sbButton type="button">Upgrade to Pro · $29/mo</button>
              <button sbButton type="button" variant="ghost" size="sm">Compare plans</button>
            </sb-card-footer>
          </sb-card>
        </div>
      </div>
    </main>
  `,
  styles: `
    @layer custom {
      .locked {
        filter: blur(5px);
        user-select: none;
        pointer-events: none;
      }

      @media (prefers-reduced-motion: reduce) {
        .locked {
          filter: blur(3px);
        }
      }

      .scrim {
        background: color-mix(in oklch, var(--background) 72%, transparent);
      }
    }
  `,
})
export class PaywallPage {
  protected readonly preview = [
    "Q1 revenue rose 18% against plan, led by enterprise seats.",
    "Churn stayed under 1.2% after the pricing change in February.",
    "Cash runway extends to 19 months at the current burn.",
  ];

  protected readonly perks = ["Full report PDF", "Exportable tables", "Team seats included"];
}
