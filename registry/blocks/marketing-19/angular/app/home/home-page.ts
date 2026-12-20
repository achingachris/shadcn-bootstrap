import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideCheck } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheck, SbButton, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <h2 class="mb-5" style="letter-spacing: -0.03em">Start free. Add the team when the project is real.</h2>
      <div sbRow [gutter]="3">
        @for (plan of plans; track plan.name) {
          <div sbCol [span]="12" [lg]="4">
            <article class="d-flex flex-column gap-4 h-100 p-4" [style]="plan.featured ? featuredCard : plainCard">
              <div>
                <p class="mb-2 fw-medium">{{ plan.name }}</p>
                <p class="mb-1 fw-semibold" style="font-size: 2.5rem; letter-spacing: -0.05em; line-height: 1">{{ plan.price }}</p>
                <p class="mb-0 small" style="opacity: 0.72">{{ plan.note }}</p>
              </div>
              <ul class="d-flex flex-column gap-2 list-unstyled mb-0 flex-grow-1">
                @for (item of plan.items; track item) {
                  <li class="d-flex align-items-center gap-2">
                    <svg lucideCheck [size]="16" aria-hidden="true"></svg>
                    {{ item }}
                  </li>
                }
              </ul>
              <button
                sbButton
                class="w-100"
                [variant]="plan.featured ? 'outline' : 'default'"
                [style]="plan.featured ? featuredButton : null"
              >
                {{ plan.cta }}
              </button>
            </article>
          </div>
        }
      </div>
    </section>
  `,
})
export class HomePage {
  protected readonly plans = [
    { name: "Starter", price: "$0", note: "A first project", items: ["3 people", "1 project", "The Friday note"], cta: "Start free", featured: false },
    { name: "Team", price: "$12", note: "per person, each month", items: ["Unlimited projects", "Guests", "SSO", "The review"], cta: "Start a team", featured: true },
    { name: "Company", price: "Let's talk", note: "Several teams", items: ["A shared directory", "Region choice", "A security review", "Invoicing"], cta: "Contact sales", featured: false },
  ];

  protected readonly featuredCard = { background: "var(--foreground)", color: "var(--background)", "border-radius": "calc(var(--radius) + 6px)" };
  protected readonly plainCard = { border: "1px solid var(--border)", "border-radius": "calc(var(--radius) + 6px)" };

  // The featured card is dark, so its button swaps to the page colors.
  protected readonly featuredButton = {
    "--bs-btn-color": "var(--foreground)",
    "--bs-btn-bg": "var(--background)",
    "--bs-btn-border-color": "var(--background)",
    "--bs-btn-hover-color": "var(--foreground)",
    "--bs-btn-hover-bg": "var(--background)",
    "--bs-btn-hover-border-color": "var(--background)",
  };
}
