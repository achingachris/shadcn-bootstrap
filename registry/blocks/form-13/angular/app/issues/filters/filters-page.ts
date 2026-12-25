import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideBookmark, LucidePlus } from "@lucide/angular";

import { SbButton } from "@/components/ui/button";
import { SbChipImports } from "@/components/ui/chip";
import { SbSelectImports } from "@/components/ui/select";

type Filter = { id: string; label: string };

const views = [
  { id: "mine", label: "Assigned to me", filters: [{ id: "assignee", label: "Assignee: You" }] },
  {
    id: "bugs",
    label: "Open bugs",
    filters: [
      { id: "type", label: "Type: Bug" },
      { id: "status", label: "Status: Open" },
    ],
  },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-filters-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideBookmark, LucidePlus, SbButton, SbChipImports, SbSelectImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 48rem">
      <header>
        <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Issues</h1>
        <p class="fg-3 mb-0">Chip filters and saved views share the same bar.</p>
      </header>

      <div class="d-flex flex-wrap align-items-center gap-2">
        <sb-select (valueChange)="addFilter($event)">
          <button sbSelectTrigger aria-label="Add filter" class="w-auto">
            <svg lucidePlus [size]="14" aria-hidden="true"></svg>
            <span sbSelectValue placeholder="Add filter"></span>
          </button>
          <div sbSelectContent>
            <button sbSelectItem value="assignee">Assignee</button>
            <button sbSelectItem value="type">Type</button>
            <button sbSelectItem value="label">Label</button>
          </div>
        </sb-select>

        @for (filter of filters(); track filter.id) {
          <span sbChip variant="outline">
            {{ filter.label }}<button sbChipRemove [aria-label]="'Remove ' + filter.label" (click)="removeFilter(filter.id)"></button>
          </span>
        }

        @if (filters().length > 0) {
          <button sbButton type="button" size="sm" variant="ghost" (click)="clearFilters()">Clear</button>
        }
      </div>

      <section>
        <h2 class="h6 mb-2">Saved views</h2>
        <div class="d-flex flex-wrap gap-2">
          @for (view of views; track view.id) {
            <button
              sbButton
              type="button"
              size="sm"
              [variant]="activeView() === view.id ? 'default' : 'outline'"
              (click)="applyView(view)"
            >
              <svg lucideBookmark [size]="14" aria-hidden="true"></svg>
              {{ view.label }}
            </button>
          }
        </div>
      </section>

      <p class="small fg-3 mb-0" role="status">
        Showing issues matching {{ filters().length || "no" }} {{ filters().length === 1 ? "filter" : "filters" }}.
      </p>
    </main>
  `,
})
export class FiltersPage {
  protected readonly views = views;
  protected readonly filters = signal<Filter[]>([
    { id: "status", label: "Status: Open" },
    { id: "priority", label: "Priority: High" },
  ]);
  protected readonly activeView = signal<string | null>(null);

  protected addFilter(value: string | undefined) {
    const labels: Record<string, string> = {
      assignee: "Assignee: You",
      type: "Type: Bug",
      label: "Label: forms",
    };
    if (!value || this.filters().some((f) => f.id === value)) return;
    this.filters.update((prev) => [...prev, { id: value, label: labels[value] }]);
    this.activeView.set(null);
  }

  protected removeFilter(id: string) {
    this.filters.update((prev) => prev.filter((f) => f.id !== id));
    this.activeView.set(null);
  }

  protected clearFilters() {
    this.filters.set([]);
    this.activeView.set(null);
  }

  protected applyView(view: (typeof views)[number]) {
    this.activeView.set(view.id);
    this.filters.set(view.filters);
  }
}
