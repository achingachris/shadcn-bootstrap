import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideShieldCheck } from "@lucide/angular";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideShieldCheck],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <h2 class="mb-2" style="letter-spacing: -0.03em">The reviews we keep current</h2>
      <p class="fg-3 mb-4" style="max-width: 32rem">
        Each mark is a practice, not a sticker. The line under the name is the part a buyer can use.
      </p>
      <ul class="d-flex flex-wrap gap-4 md:gap-5 list-unstyled mb-0">
        @for (mark of marks; track mark[0]) {
          <li class="d-flex align-items-start gap-2" style="min-width: 12rem">
            <svg lucideShieldCheck [size]="18" class="mt-1 flex-shrink-0" aria-hidden="true"></svg>
            <span>
              <span class="d-block fw-medium">{{ mark[0] }}</span>
              <span class="d-block fg-3 small">{{ mark[1] }}</span>
            </span>
          </li>
        }
      </ul>
    </section>
  `,
})
export class HomePage {
  protected readonly marks = [
    ["SOC 2 Type II", "Reviewed every year"],
    ["ISO 27001", "The security program"],
    ["GDPR", "You pick the region"],
    ["SSO", "SAML and OIDC"],
  ] as const;
}
