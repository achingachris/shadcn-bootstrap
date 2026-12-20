import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbSeparator } from "@/components/ui/separator";

const sections = [
  {
    id: "acceptance",
    number: "1",
    title: "Acceptance of terms",
    body: "By using Acme you agree to these terms. If you use the product on behalf of a company, you confirm you can bind that company.",
  },
  {
    id: "accounts",
    number: "2",
    title: "Accounts",
    body: "You are responsible for the activity under your login. Keep credentials private. Notify us if you suspect misuse.",
  },
  {
    id: "content",
    number: "3",
    title: "Your content",
    body: "You keep ownership of the material you upload. You grant Acme a license to host and display it so the product can function.",
  },
  {
    id: "prohibited",
    number: "4",
    title: "Prohibited use",
    body: "Do not probe the service for vulnerabilities outside a disclosed program, scrape personal data, or use the product to send spam.",
  },
  {
    id: "termination",
    number: "5",
    title: "Termination",
    body: "Either party may end the agreement. We may suspend access when these terms are broken. You may export your data while the account is open.",
  },
  {
    id: "contact",
    number: "6",
    title: "Contact",
    body: "Questions about these terms go to legal@acme.com. We answer on business days.",
  },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-terms-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbRow, SbCol, SbSeparator],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div class="mx-auto" style="max-width: 64rem">
        <header class="mb-7" style="max-width: 40rem">
          <p class="fg-3 small mb-2">Effective May 1, 2026</p>
          <h1 class="h2 mb-3" style="letter-spacing: -0.03em">Terms of service</h1>
          <p class="mb-0">
            A short set of rules for using Acme. Numbered sections keep citations stable when counsel quotes a
            clause.
          </p>
        </header>

        <div sbRow [gutter]="6">
          <div sbCol [span]="12" [lg]="4">
            <nav aria-label="Contents" class="border p-4 lg:sticky-top" style="top: 1.5rem">
              <p class="small fw-semibold text-uppercase fg-3 mb-3" style="letter-spacing: 0.06em">Contents</p>
              <ol class="list-unstyled d-flex flex-column gap-2 mb-0">
                @for (section of sections; track section.id) {
                  <li>
                    <a [href]="'#' + section.id" class="d-flex gap-2 text-decoration-none">
                      <span class="fg-3 font-tabular-nums">{{ section.number }}.</span>
                      <span>{{ section.title }}</span>
                    </a>
                  </li>
                }
              </ol>
            </nav>
          </div>
          <div sbCol [span]="12" [lg]="8">
            <div class="d-flex flex-column gap-5">
              @for (section of sections; track section.id; let last = $last) {
                <section [id]="section.id">
                  <h2 class="h4 mb-3"><span class="fg-3 me-2">{{ section.number }}.</span>{{ section.title }}</h2>
                  <p class="mb-0" style="max-width: 40rem">{{ section.body }}</p>
                  @if (!last) {
                    <sb-separator class="mt-5" />
                  }
                </section>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class TermsPage {
  protected readonly sections = sections;
}
