import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideExternalLink, LucideSearch } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbInput } from "@/components/ui/input";
import { SbSeparator } from "@/components/ui/separator";

const corpus = [
  {
    id: "s1",
    title: "Cascade layers in Bootstrap 6",
    url: "blog.getbootstrap.com/layers",
    snippet: "Custom sits above components. Keep product CSS in the custom layer.",
  },
  {
    id: "s2",
    title: "Bridge tokens after Bootstrap",
    url: "docs/customize/tokens",
    snippet: "Unlayered :root mapping beats layered Bootstrap defaults.",
  },
  {
    id: "s3",
    title: "Form control renames",
    url: "docs/forms/overview",
    snippet: ".form-check becomes .check and .radio. Switches use .switch.",
  },
  {
    id: "s4",
    title: "Responsive utility prefix",
    url: "docs/utilities",
    snippet: "Use md:d-flex instead of d-md-flex.",
  },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-search-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideExternalLink, LucideSearch, SbBadge, SbButton, SbInput, SbSeparator],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto" style="max-width: 48rem">
      <header class="mb-5">
        <p class="small fg-3 mb-1">Search</p>
        <h1 class="h2 mb-3" style="letter-spacing: -0.04em">AI search</h1>
        <form class="d-flex gap-2" (submit)="onSubmit($event)">
          <label for="ai-15-q" class="visually-hidden">Search query</label>
          <div class="position-relative flex-grow-1">
            <svg
              lucideSearch
              [size]="16"
              aria-hidden="true"
              class="fg-3 position-absolute"
              style="inset-inline-start: 0.85rem; top: 50%; transform: translateY(-50%)"
            ></svg>
            <input
              sbInput
              id="ai-15-q"
              [value]="query()"
              (input)="onQueryInput($event)"
              placeholder="Ask or search the docs..."
              class="ps-7"
            />
          </div>
          <button sbButton type="submit">Search</button>
        </form>
      </header>

      <section class="border p-4 mb-5" style="border-radius: var(--radius)" aria-live="polite">
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
          <h2 class="h5 mb-0">Answer</h2>
          <span sbBadge variant="outline">AI generated</span>
        </div>
        <p class="mb-0" style="line-height: 1.7">{{ answer() }}</p>
      </section>

      <section>
        <div class="d-flex align-items-center justify-content-between gap-2 mb-3">
          <h2 class="h6 mb-0">Sources</h2>
          <span class="small fg-3" style="font-variant-numeric: tabular-nums">
            {{ results().length }} result{{ results().length === 1 ? "" : "s" }}
          </span>
        </div>
        <sb-separator class="mb-3" />
        @if (results().length === 0) {
          <p class="fg-3 mb-0" role="status">No sources for "{{ committed() }}".</p>
        } @else {
          <ol class="list-unstyled d-flex flex-column gap-3 mb-0">
            @for (item of results(); track item.id; let index = $index, last = $last) {
              <li class="d-flex flex-column gap-1">
                <div class="d-flex align-items-start justify-content-between gap-3">
                  <div>
                    <p class="mb-1 fw-medium">
                      <span class="fg-3 me-2" style="font-variant-numeric: tabular-nums">{{ index + 1 }}.</span>{{ item.title }}
                    </p>
                    <p class="small fg-3 mb-1">{{ item.url }}</p>
                    <p class="mb-0">{{ item.snippet }}</p>
                  </div>
                  <a
                    sbButton
                    type="button"
                    size="icon-sm"
                    variant="ghost"
                    [href]="'https://' + item.url"
                    [attr.aria-label]="'Open ' + item.title"
                  >
                    <svg lucideExternalLink [size]="14" aria-hidden="true"></svg>
                  </a>
                </div>
                @if (!last) {
                  <sb-separator class="mt-3" />
                }
              </li>
            }
          </ol>
        }
      </section>
    </main>
  `,
})
export class SearchPage {
  protected readonly query = signal("bootstrap 6 tokens bridge");
  protected readonly committed = signal("bootstrap 6 tokens bridge");

  protected readonly results = computed(() => {
    const terms = this.committed().toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return corpus;
    return corpus.filter((item) =>
      terms.some(
        (term) =>
          item.title.toLowerCase().includes(term) ||
          item.snippet.toLowerCase().includes(term) ||
          item.url.toLowerCase().includes(term),
      ),
    );
  });

  protected readonly answer = computed(() => {
    const results = this.results();
    return results.length === 0
      ? "No sources matched. Try a shorter query."
      : `Bootstrap 6 keeps product styles in @layer custom. Map shadcn colors onto --bs-* in an unlayered bridge loaded after Bootstrap, then verify light and dark. Related hits: ${results
          .slice(0, 3)
          .map((item) => item.title)
          .join("; ")}.`;
  });

  protected onQueryInput(event: Event) {
    this.query.set((event.target as HTMLInputElement).value);
  }

  protected onSubmit(event: Event) {
    event.preventDefault();
    this.committed.set(this.query().trim());
  }
}
