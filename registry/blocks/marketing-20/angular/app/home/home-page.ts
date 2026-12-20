import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideCheck } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheck, SbButton],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div class="d-flex flex-column lg:flex-row align-items-start justify-content-between gap-5 border-top border-bottom py-5">
        <div>
          <p class="fg-3 small mb-2">One plan</p>
          <p class="mb-1 fw-semibold" style="font-size: clamp(3rem, 6vw, 4.5rem); letter-spacing: -0.06em; line-height: 0.9">$12</p>
          <p class="fg-3 mb-4">per person, each month</p>
          <button sbButton>Start a team</button>
        </div>
        <ul class="d-flex flex-column gap-3 list-unstyled mb-0" style="min-width: min(100%, 22rem)">
          @for (item of items; track item) {
            <li class="d-flex align-items-center gap-2 border-bottom pb-3">
              <svg lucideCheck [size]="16" aria-hidden="true"></svg>
              {{ item }}
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class HomePage {
  protected readonly items = ["Unlimited projects", "Guests on a single project", "The Friday note", "SSO", "Weekday email"];
}
