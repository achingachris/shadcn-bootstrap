import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideSearch } from "@lucide/angular";
import { SbLabel } from "@/components/ui/label";
import { SbSidebarImports } from "@/components/ui/sidebar";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-search-form",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideSearch, SbLabel, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <form>
      <sb-sidebar-group class="py-0">
        <sb-sidebar-group-content class="position-relative">
          <label sbLabel for="search" class="visually-hidden">Search</label>
          <input sbSidebarInput id="search" placeholder="Search the docs..." class="ps-9" />
          <svg
            lucideSearch
            [size]="16"
            class="pe-none position-absolute top-50 translate-middle-y opacity-50 user-select-none"
            style="inset-inline-start: 0.5rem"
          ></svg>
        </sb-sidebar-group-content>
      </sb-sidebar-group>
    </form>
  `,
})
export class SearchForm {}
