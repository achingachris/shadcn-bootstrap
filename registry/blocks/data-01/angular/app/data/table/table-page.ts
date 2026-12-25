import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import {
  LucideArrowUpDown,
  LucideChevronLeft,
  LucideChevronRight,
  LucideColumns3,
  LucideSearch,
  LucideTrash,
} from "@lucide/angular";

import { SbBadge, type BadgeVariant } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCheckbox } from "@/components/ui/checkbox";
import { SbChip } from "@/components/ui/chip";
import { SbInput } from "@/components/ui/input";
import { SbInputGroupImports } from "@/components/ui/input-group";
import { SbTableImports } from "@/components/ui/table";

interface RowData {
  id: string;
  name: string;
  owner: string;
  status: "Active" | "Paused" | "Review";
  region: string;
  mrr: number;
}

type StatusFilter = "All" | RowData["status"];

const seed: RowData[] = [
  { id: "ACC-101", name: "Northwind Health", owner: "Amara Osei", status: "Active", region: "us-east", mrr: 4800 },
  { id: "ACC-102", name: "Kestrel Labs", owner: "Noah Kim", status: "Active", region: "eu-west", mrr: 2100 },
  { id: "ACC-103", name: "Solstice Freight", owner: "Priya Nair", status: "Review", region: "us-west", mrr: 3400 },
  { id: "ACC-104", name: "Veridian Media", owner: "Claire Dubois", status: "Paused", region: "eu-west", mrr: 950 },
  { id: "ACC-105", name: "Alder & Pine", owner: "Tomasz Kowalski", status: "Active", region: "ap-south", mrr: 6200 },
  { id: "ACC-106", name: "Mariner Robotics", owner: "Amara Osei", status: "Review", region: "us-east", mrr: 5100 },
  { id: "ACC-107", name: "Harbor Grid", owner: "Priya Nair", status: "Active", region: "eu-west", mrr: 2900 },
  { id: "ACC-108", name: "Cinder Analytics", owner: "Noah Kim", status: "Paused", region: "us-west", mrr: 1400 },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-table-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucideArrowUpDown,
    LucideChevronLeft,
    LucideChevronRight,
    LucideColumns3,
    LucideSearch,
    LucideTrash,
    SbBadge,
    SbButton,
    SbCheckbox,
    SbChip,
    SbInput,
    SbInputGroupImports,
    SbTableImports,
  ],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 74rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">Accounts</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Data table</h1>
        </div>
        <div class="d-flex flex-wrap align-items-center gap-2">
          <button sbButton type="button" size="sm" [variant]="showOwner() ? 'secondary' : 'outline'" (click)="showOwner.set(!showOwner())">
            <svg lucideColumns3 [size]="14" aria-hidden="true"></svg>
            Owner
          </button>
          <button sbButton type="button" size="sm" [variant]="showRegion() ? 'secondary' : 'outline'" (click)="showRegion.set(!showRegion())">
            <svg lucideColumns3 [size]="14" aria-hidden="true"></svg>
            Region
          </button>
        </div>
      </header>

      <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
        <sb-input-group style="max-width: 18rem">
          <sb-input-group-addon>
            <svg lucideSearch [size]="14" aria-hidden="true"></svg>
          </sb-input-group-addon>
          <input
            #searchField
            sbInput
            type="search"
            [value]="query()"
            (input)="onSearch(searchField.value)"
            placeholder="Search accounts..."
            aria-label="Search accounts"
          />
        </sb-input-group>

        <div class="d-flex flex-wrap gap-2" role="group" aria-label="Filter by status">
          @for (s of statusFilters; track s) {
            <button sbChip variant="outline" [pressed]="status() === s" (pressedChange)="setStatus(s)">
              {{ s }}
            </button>
          }
        </div>
      </div>

      @if (selected().length > 0) {
        <div
          class="bg-1 border px-3 py-2 d-flex flex-wrap align-items-center justify-content-between gap-2 small"
          style="border-radius: var(--radius)"
        >
          <span class="fw-medium">{{ selected().length }} selected</span>
          <div class="d-flex gap-2">
            <button sbButton type="button" size="sm" variant="outline" (click)="selected.set([])">Clear selection</button>
            <button sbButton type="button" size="sm" variant="destructive" (click)="archiveSelected()">
              <svg lucideTrash [size]="14" aria-hidden="true"></svg>
              Remove selected
            </button>
          </div>
        </div>
      }

      <div class="border" style="border-radius: var(--radius)">
        <sb-table>
          <thead sbTableHeader>
            <tr sbTableRow>
              <th sbTableHead style="width: 2.5rem">
                <input
                  #allField
                  type="checkbox"
                  sbCheckbox
                  [checked]="allPageSelected()"
                  (change)="toggleAll(allField.checked)"
                  aria-label="Select visible rows"
                />
              </th>
              <th sbTableHead>ID</th>
              <th sbTableHead>
                <button
                  type="button"
                  (click)="toggleSort('name')"
                  class="btn btn-sm btn-text p-0 d-inline-flex align-items-center gap-1 fw-medium"
                >
                  Account
                  <svg lucideArrowUpDown [size]="13" aria-hidden="true"></svg>
                </button>
              </th>
              @if (showOwner()) {
                <th sbTableHead>Owner</th>
              }
              @if (showRegion()) {
                <th sbTableHead>Region</th>
              }
              <th sbTableHead>Status</th>
              <th sbTableHead class="text-end">
                <button
                  type="button"
                  (click)="toggleSort('mrr')"
                  class="btn btn-sm btn-text p-0 d-inline-flex align-items-center gap-1 fw-medium"
                >
                  MRR
                  <svg lucideArrowUpDown [size]="13" aria-hidden="true"></svg>
                </button>
              </th>
            </tr>
          </thead>
          <tbody sbTableBody>
            @for (row of pageRows(); track row.id) {
              <tr sbTableRow>
                <td sbTableCell>
                  <input
                    #rowField
                    type="checkbox"
                    sbCheckbox
                    [checked]="selected().includes(row.id)"
                    (change)="toggleRow(row.id, rowField.checked)"
                    [attr.aria-label]="'Select ' + row.name"
                  />
                </td>
                <td sbTableCell class="font-monospace small fg-3">{{ row.id }}</td>
                <td sbTableCell class="fw-medium">{{ row.name }}</td>
                @if (showOwner()) {
                  <td sbTableCell class="small">{{ row.owner }}</td>
                }
                @if (showRegion()) {
                  <td sbTableCell class="font-monospace small fg-3">{{ row.region }}</td>
                }
                <td sbTableCell>
                  <span sbBadge [variant]="badgeVariant(row.status)">{{ row.status }}</span>
                </td>
                <td sbTableCell class="text-end font-monospace">\${{ row.mrr.toLocaleString() }}</td>
              </tr>
            }
          </tbody>
        </sb-table>
      </div>

      <footer class="d-flex flex-wrap align-items-center justify-content-between gap-2 small fg-3">
        <span>
          Showing {{ pageRows().length }} of {{ filtered().length }} accounts · Page {{ currentPage() }} of {{ totalPages() }}
        </span>
        <div class="d-flex gap-2">
          <button sbButton type="button" size="sm" variant="outline" [disabled]="currentPage() <= 1" (click)="page.set(page() - 1)">
            <svg lucideChevronLeft [size]="14" aria-hidden="true"></svg>
            Previous
          </button>
          <button
            sbButton
            type="button"
            size="sm"
            variant="outline"
            [disabled]="currentPage() >= totalPages()"
            (click)="page.set(page() + 1)"
          >
            Next
            <svg lucideChevronRight [size]="14" aria-hidden="true"></svg>
          </button>
        </div>
      </footer>
    </main>
  `,
})
export class TablePage {
  protected readonly statusFilters: StatusFilter[] = ["All", "Active", "Review", "Paused"];
  private readonly pageSize = 5;

  protected readonly rows = signal<RowData[]>(seed);
  protected readonly query = signal("");
  protected readonly status = signal<StatusFilter>("All");
  protected readonly sortBy = signal<"name" | "mrr">("mrr");
  protected readonly sortDir = signal<"asc" | "desc">("desc");
  protected readonly selected = signal<string[]>([]);
  protected readonly showRegion = signal(true);
  protected readonly showOwner = signal(true);
  protected readonly page = signal(1);

  protected readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    const status = this.status();
    const sortBy = this.sortBy();
    const sortDir = this.sortDir();
    return this.rows()
      .filter((r) => (status === "All" || r.status === status) && (!q || r.name.toLowerCase().includes(q) || r.id.toLowerCase().includes(q)))
      .sort((a, b) => {
        const cmp = sortBy === "mrr" ? a.mrr - b.mrr : a.name.localeCompare(b.name);
        return sortDir === "asc" ? cmp : -cmp;
      });
  });

  protected readonly totalPages = computed(() => Math.max(1, Math.ceil(this.filtered().length / this.pageSize)));
  protected readonly currentPage = computed(() => Math.min(this.page(), this.totalPages()));
  protected readonly pageRows = computed(() =>
    this.filtered().slice((this.currentPage() - 1) * this.pageSize, this.currentPage() * this.pageSize),
  );
  protected readonly allPageSelected = computed(
    () => this.pageRows().length > 0 && this.pageRows().every((r) => this.selected().includes(r.id)),
  );

  protected toggleSort(col: "name" | "mrr") {
    if (this.sortBy() === col) this.sortDir.update((d) => (d === "asc" ? "desc" : "asc"));
    else {
      this.sortBy.set(col);
      this.sortDir.set("asc");
    }
  }

  protected toggleAll(checked: boolean) {
    const ids = this.pageRows().map((r) => r.id);
    this.selected.update((prev) => (checked ? Array.from(new Set([...prev, ...ids])) : prev.filter((id) => !ids.includes(id))));
  }

  protected toggleRow(id: string, checked: boolean) {
    this.selected.update((prev) => (checked ? [...prev, id] : prev.filter((x) => x !== id)));
  }

  protected archiveSelected() {
    const selected = this.selected();
    this.rows.update((prev) => prev.filter((r) => !selected.includes(r.id)));
    this.selected.set([]);
  }

  protected onSearch(value: string) {
    this.query.set(value);
    this.page.set(1);
  }

  protected setStatus(s: StatusFilter) {
    this.status.set(s);
    this.page.set(1);
  }

  protected badgeVariant(s: RowData["status"]): BadgeVariant {
    return s === "Active" ? "secondary" : s === "Review" ? "default" : "outline";
  }
}
