import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideArrowRight, LucideSearch } from "@lucide/angular";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCardImports } from "@/components/ui/card";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbInput } from "@/components/ui/input";

const topics = [
  { id: "t1", title: "Invite teammates", blurb: "Roles, seats, and domain joins.", tag: "Account" },
  { id: "t2", title: "Billing and invoices", blurb: "Plans, receipts, and tax IDs.", tag: "Billing" },
  { id: "t3", title: "SSO and security", blurb: "SAML, SCIM, and session policies.", tag: "Security" },
  { id: "t4", title: "Export workspace data", blurb: "CSV, PDF, and audit logs.", tag: "Data" },
  { id: "t5", title: "Keyboard shortcuts", blurb: "Navigation and editing keys.", tag: "Product" },
  { id: "t6", title: "Dark mode and themes", blurb: "Color schemes and brand tokens.", tag: "Product" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-help-center-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideArrowRight, LucideSearch, SbBadge, SbButton, SbCardImports, SbRow, SbCol, SbInput],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto" style="max-width: 56rem">
      <header class="mb-5 text-center mx-auto" style="max-width: 36rem">
        <p class="fg-3 small mb-1">Help center</p>
        <h1 class="h2 mb-3" style="letter-spacing: -0.04em">How can we help?</h1>
        <label class="visually-hidden" for="help-search">Search help articles</label>
        <div class="position-relative">
          <svg
            lucideSearch
            [size]="16"
            aria-hidden="true"
            class="position-absolute top-50 translate-middle-y ms-3 fg-3"
          ></svg>
          <input
            sbInput
            id="help-search"
            [value]="query()"
            (input)="query.set(valueOf($event))"
            placeholder="Search articles"
            style="padding-inline-start: 2.25rem"
          />
        </div>
      </header>

      <div class="d-flex align-items-center justify-content-between gap-2 mb-3">
        <h2 class="h5 mb-0">{{ query().trim() ? "Results" : "Popular topics" }}</h2>
        <span sbBadge variant="secondary">{{ results().length }}</span>
      </div>

      @if (results().length === 0) {
        <p class="fg-3">No articles match "{{ query() }}".</p>
      } @else {
        <div sbRow [gutter]="4">
          @for (topic of results(); track topic.id) {
            <div sbCol [span]="12" [md]="6">
              <sb-card class="h-100">
                <sb-card-header>
                  <span sbBadge variant="outline" class="align-self-start mb-2">{{ topic.tag }}</span>
                  <sb-card-title>{{ topic.title }}</sb-card-title>
                  <sb-card-description>{{ topic.blurb }}</sb-card-description>
                  <button sbButton type="button" variant="link" class="align-self-start px-0 mt-2">
                    Read article
                    <svg lucideArrowRight [size]="14" aria-hidden="true"></svg>
                  </button>
                </sb-card-header>
              </sb-card>
            </div>
          }
        </div>
      }
    </main>
  `,
})
export class HelpCenterPage {
  protected readonly query = signal("");

  protected readonly results = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return topics;
    return topics.filter(
      (topic) =>
        topic.title.toLowerCase().includes(q) ||
        topic.blurb.toLowerCase().includes(q) ||
        topic.tag.toLowerCase().includes(q),
    );
  });

  protected valueOf(event: Event) {
    return (event.target as HTMLInputElement).value;
  }
}
