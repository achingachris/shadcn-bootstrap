import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCheckbox } from "@/components/ui/checkbox";
import { SbFieldImports } from "@/components/ui/field";
import { SbCol, SbRow } from "@/components/ui/grid";

type Item = {
  id: string;
  title: string;
  category: string;
  status: string;
};

const items: Item[] = [
  { id: "1", title: "Button", category: "Actions", status: "Stable" },
  { id: "2", title: "Combobox", category: "Forms", status: "Stable" },
  { id: "3", title: "Date picker", category: "Forms", status: "Beta" },
  { id: "4", title: "Chart area", category: "Charts", status: "Stable" },
  { id: "5", title: "Stepper", category: "Navigation", status: "Beta" },
  { id: "6", title: "Drawer", category: "Overlays", status: "Stable" },
  { id: "7", title: "Password strength", category: "Forms", status: "Stable" },
  { id: "8", title: "Radar chart", category: "Charts", status: "Beta" },
];

function counts(list: Item[], key: keyof Item) {
  return list.reduce<Record<string, number>>((acc, item) => {
    const value = item[key];
    acc[value] = (acc[value] ?? 0) + 1;
    return acc;
  }, {});
}

const toggle = (list: string[], value: string) =>
  list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-catalog-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbBadge, SbButton, SbCheckbox, SbFieldImports, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto" style="max-width: 56rem">
      <header class="mb-4 d-flex flex-wrap align-items-end justify-content-between gap-2">
        <div>
          <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Component catalog</h1>
          <p class="fg-3 mb-0">{{ filtered().length }} results</p>
        </div>
        <button
          sbButton
          type="button"
          size="sm"
          variant="outline"
          [disabled]="!categories().length && !statuses().length"
          (click)="clearFilters()"
        >
          Clear filters
        </button>
      </header>

      <div sbRow [gutter]="5">
        <div sbCol [span]="12" [md]="4" [lg]="3">
          <aside class="d-flex flex-column gap-4">
            <section>
              <h2 class="h6 mb-3">Category</h2>
              <div class="d-flex flex-column gap-2">
                @for (entry of categoryCounts; track entry[0]) {
                  <sb-field orientation="horizontal" class="align-items-center justify-content-between gap-2">
                    <div class="d-flex align-items-center gap-2">
                      <input
                        type="checkbox"
                        sbCheckbox
                        [id]="'cat-' + entry[0]"
                        [checked]="categories().includes(entry[0])"
                        (change)="categories.set(toggle(categories(), entry[0]))"
                      />
                      <label sbFieldLabel [attr.for]="'cat-' + entry[0]" class="mb-0">{{ entry[0] }}</label>
                    </div>
                    <span sbBadge variant="secondary">{{ entry[1] }}</span>
                  </sb-field>
                }
              </div>
            </section>
            <section>
              <h2 class="h6 mb-3">Status</h2>
              <div class="d-flex flex-column gap-2">
                @for (entry of statusCounts; track entry[0]) {
                  <sb-field orientation="horizontal" class="align-items-center justify-content-between gap-2">
                    <div class="d-flex align-items-center gap-2">
                      <input
                        type="checkbox"
                        sbCheckbox
                        [id]="'status-' + entry[0]"
                        [checked]="statuses().includes(entry[0])"
                        (change)="statuses.set(toggle(statuses(), entry[0]))"
                      />
                      <label sbFieldLabel [attr.for]="'status-' + entry[0]" class="mb-0">{{ entry[0] }}</label>
                    </div>
                    <span sbBadge variant="secondary">{{ entry[1] }}</span>
                  </sb-field>
                }
              </div>
            </section>
          </aside>
        </div>
        <div sbCol [span]="12" [md]="8" [lg]="9">
          <ul class="list-unstyled mb-0 d-flex flex-column">
            @for (item of filtered(); track item.id) {
              <li class="border-bottom py-3 d-flex flex-wrap align-items-center justify-content-between gap-2">
                <div>
                  <p class="mb-1 fw-medium">{{ item.title }}</p>
                  <p class="small fg-3 mb-0">{{ item.category }}</p>
                </div>
                <span sbBadge variant="outline">{{ item.status }}</span>
              </li>
            }
            @if (filtered().length === 0) {
              <li class="py-5 text-center fg-3">No components match these filters.</li>
            }
          </ul>
        </div>
      </div>
    </main>
  `,
})
export class CatalogPage {
  protected readonly categories = signal<string[]>([]);
  protected readonly statuses = signal<string[]>([]);

  protected readonly categoryCounts = Object.entries(counts(items, "category"));
  protected readonly statusCounts = Object.entries(counts(items, "status"));
  protected readonly toggle = toggle;

  protected readonly filtered = computed(() =>
    items.filter((item) => {
      const catOk = this.categories().length === 0 || this.categories().includes(item.category);
      const statusOk = this.statuses().length === 0 || this.statuses().includes(item.status);
      return catOk && statusOk;
    }),
  );

  protected clearFilters() {
    this.categories.set([]);
    this.statuses.set([]);
  }
}
