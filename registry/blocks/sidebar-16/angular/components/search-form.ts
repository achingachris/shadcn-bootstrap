import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { LucideSearch } from "@lucide/angular";

import { SbLabel } from "@/components/ui/label";
import { SbSidebarImports } from "@/components/ui/sidebar";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
// A class given to <app-search-form> goes on the <form> too, as React's className does.
@Component({
  selector: "app-search-form",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideSearch, SbLabel, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <form [class]="className()">
      <div class="position-relative">
        <label sbLabel for="search" class="visually-hidden">Search</label>
        <input sbSidebarInput id="search" placeholder="Type to search..." class="ps-8" style="height: 2rem" />
        <svg
          lucideSearch
          [size]="16"
          class="pe-none position-absolute top-50 translate-middle-y opacity-50 user-select-none"
          style="inset-inline-start: 0.5rem"
        ></svg>
      </div>
    </form>
  `,
})
export class SearchForm {
  readonly className = input("", { alias: "class" });
}
