import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideRotateCcw, LucideSearch } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbChipImports } from "@/components/ui/chip";
import { SbEmptyImports } from "@/components/ui/empty";

const sampleFilters = ["Status: Archived", "Owner: Mei Lin", 'Query: "quarterly"'];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-no-results-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideRotateCcw, LucideSearch, SbButton, SbChipImports, SbEmptyImports],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 d-flex align-items-center justify-content-center p-7">
      <div class="w-100 d-flex flex-column gap-4" style="max-width: 38rem">
        @if (filters().length > 0) {
          <div class="d-flex flex-wrap align-items-center gap-2">
            <span class="fg-3 small">Active filters:</span>
            @for (filter of filters(); track filter) {
              <span sbChip variant="outline">
                {{ filter }}
                <button sbChipRemove [aria-label]="'Remove ' + filter" (click)="remove(filter)"></button>
              </span>
            }
          </div>
        }

        <sb-empty class="border">
          <sb-empty-header>
            <sb-empty-media variant="icon">
              <svg lucideSearch [size]="20" aria-hidden="true"></svg>
            </sb-empty-media>
            <sb-empty-title>
              {{ filters().length === 0 ? "Filters cleared" : "No matching records" }}
            </sb-empty-title>
            <sb-empty-description>
              {{
                filters().length === 0
                  ? "All 42 project briefs are now visible again."
                  : "Try removing a filter or checking for typos in your search query."
              }}
            </sb-empty-description>
          </sb-empty-header>
          <sb-empty-content>
            @if (filters().length > 0) {
              <button sbButton type="button" variant="outline" (click)="filters.set([])">
                <svg lucideRotateCcw [size]="14" aria-hidden="true"></svg>
                Reset all filters
              </button>
            } @else {
              <button sbButton type="button" variant="outline" (click)="filters.set(sampleFilters.slice())">
                Restore sample filters
              </button>
            }
          </sb-empty-content>
        </sb-empty>
      </div>
    </main>
  `,
})
export class NoResultsPage {
  protected readonly sampleFilters = sampleFilters;
  protected readonly filters = signal<string[]>(sampleFilters.slice());

  protected remove(filter: string) {
    this.filters.update((current) => current.filter((item) => item !== filter));
  }
}
