import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  Injector,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from "@angular/core";
import {
  LucideChevronDown,
  LucideChevronLeft,
  LucideChevronRight,
  LucideChevronsLeft,
  LucideChevronsRight,
  LucideCircleCheck,
  LucideColumns2,
  LucideEllipsisVertical,
  LucideGripVertical,
  LucideLoader,
  LucidePlus,
  LucideTrendingUp,
} from "@lucide/angular";

import { AreaChart, type AreaChartSeries } from "@/components/area-chart";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCheckbox } from "@/components/ui/checkbox";
import { SbDrawerImports } from "@/components/ui/drawer";
import { SbDropdownMenuImports } from "@/components/ui/dropdown-menu";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbInput } from "@/components/ui/input";
import { SbLabel } from "@/components/ui/label";
import { SbSelectImports } from "@/components/ui/select";
import { SbSeparator } from "@/components/ui/separator";
import { SbSpinner } from "@/components/ui/spinner";
import { SbTableImports } from "@/components/ui/table";
import { SbTabsImports } from "@/components/ui/tabs";
import { SbToastImports } from "@/components/ui/toast";

// React builds this table with TanStack Table and sorts its rows with dnd-kit. Here plain signals
// do the same: row selection, column visibility, pagination, and reordering by dragging a row's
// handle (native drag events) or with the arrow keys on the focused handle.

// React validates this shape with a zod schema; here it is a plain type.
export type Item = {
  id: number;
  header: string;
  type: string;
  status: string;
  target: string;
  limit: string;
  reviewer: string;
};

/** True below 768px, like shadcn's useIsMobile(). False until rendered in the browser. */
function isMobileSignal() {
  const isMobile = signal(false);
  let query: MediaQueryList | undefined;
  const update = () => isMobile.set(query?.matches ?? false);
  afterNextRender(() => {
    query = window.matchMedia("(width < 768px)");
    update();
    query.addEventListener("change", update);
  });
  inject(DestroyRef).onDestroy(() => query?.removeEventListener("change", update));
  return isMobile.asReadonly();
}

const chartData = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
];

// Bottom of the stack first, as Recharts stacks the <Area>s.
const chartSeries: AreaChartSeries[] = [
  { key: "mobile", label: "Mobile", color: "var(--primary)", fillOpacity: 0.6 },
  { key: "desktop", label: "Desktop", color: "var(--primary)", fillOpacity: 0.4 },
];

// The header cell: the row's title, which opens its details in a drawer.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-table-cell-viewer",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AreaChart, LucideTrendingUp, SbButton, SbCol, SbDrawerImports, SbInput, SbLabel, SbRow, SbSelectImports, SbSeparator],
  host: { class: "d-contents" },
  template: `
    <sb-drawer [direction]="isMobile() ? 'bottom' : 'right'">
      <button sbButton variant="link" sbDrawerTrigger class="px-0 text-start" style="color: var(--foreground)">
        {{ item().header }}
      </button>
      <dialog sbDrawerContent>
        <sb-drawer-header class="gap-1">
          <h2 sbDrawerTitle>{{ item().header }}</h2>
          <p sbDrawerDescription>Showing total visitors for the last 6 months</p>
        </sb-drawer-header>
        <div class="d-flex flex-column gap-5 overflow-y-auto px-5 fs-sm">
          @if (!isMobile()) {
            <app-area-chart
              [data]="chartPoints"
              [series]="chartSeries"
              [max]="600"
              label="Desktop and mobile visitors per month, January to June"
            />
            <sb-separator />
            <div class="d-grid gap-3">
              <div class="d-flex gap-3 fw-medium lh-1">
                Trending up by 5.2% this month <svg lucideTrendingUp [size]="16"></svg>
              </div>
              <div class="fg-3">
                Showing total visitors for the last 6 months. This is just some random text to test the layout. It spans
                multiple lines and should wrap around.
              </div>
            </div>
            <sb-separator />
          }
          <form class="d-flex flex-column gap-5">
            <div class="d-flex flex-column gap-4">
              <label sbLabel [attr.for]="id('header')">Header</label>
              <input sbInput [id]="id('header')" [value]="item().header" />
            </div>
            <div sbRow [cols]="2" [gutter]="5">
              <div sbCol>
                <div class="d-flex flex-column gap-4">
                  <label sbLabel [attr.for]="id('type')">Type</label>
                  <sb-select [value]="item().type">
                    <button sbSelectTrigger [id]="id('type')" class="w-100">
                      <span sbSelectValue placeholder="Select a type"></span>
                    </button>
                    <div sbSelectContent>
                      <button sbSelectItem value="Table of Contents">Table of Contents</button>
                      <button sbSelectItem value="Executive Summary">Executive Summary</button>
                      <button sbSelectItem value="Technical Approach">Technical Approach</button>
                      <button sbSelectItem value="Design">Design</button>
                      <button sbSelectItem value="Capabilities">Capabilities</button>
                      <button sbSelectItem value="Focus Documents">Focus Documents</button>
                      <button sbSelectItem value="Narrative">Narrative</button>
                      <button sbSelectItem value="Cover Page">Cover Page</button>
                    </div>
                  </sb-select>
                </div>
              </div>
              <div sbCol>
                <div class="d-flex flex-column gap-4">
                  <label sbLabel [attr.for]="id('status')">Status</label>
                  <sb-select [value]="item().status">
                    <button sbSelectTrigger [id]="id('status')" class="w-100">
                      <span sbSelectValue placeholder="Select a status"></span>
                    </button>
                    <div sbSelectContent>
                      <button sbSelectItem value="Done">Done</button>
                      <button sbSelectItem value="In Progress">In Progress</button>
                      <button sbSelectItem value="Not Started">Not Started</button>
                    </div>
                  </sb-select>
                </div>
              </div>
            </div>
            <div sbRow [cols]="2" [gutter]="5">
              <div sbCol>
                <div class="d-flex flex-column gap-4">
                  <label sbLabel [attr.for]="id('target')">Target</label>
                  <input sbInput [id]="id('target')" [value]="item().target" />
                </div>
              </div>
              <div sbCol>
                <div class="d-flex flex-column gap-4">
                  <label sbLabel [attr.for]="id('limit')">Limit</label>
                  <input sbInput [id]="id('limit')" [value]="item().limit" />
                </div>
              </div>
            </div>
            <div class="d-flex flex-column gap-4">
              <label sbLabel [attr.for]="id('reviewer')">Reviewer</label>
              <sb-select [value]="item().reviewer">
                <button sbSelectTrigger [id]="id('reviewer')" class="w-100">
                  <span sbSelectValue placeholder="Select a reviewer"></span>
                </button>
                <div sbSelectContent>
                  <button sbSelectItem value="Eddie Lake">Eddie Lake</button>
                  <button sbSelectItem value="Jamik Tashpulatov">Jamik Tashpulatov</button>
                  <button sbSelectItem value="Emily Whalen">Emily Whalen</button>
                </div>
              </sb-select>
            </div>
          </form>
        </div>
        <sb-drawer-footer>
          <button sbButton>Submit</button>
          <button sbButton variant="outline" sbDrawerClose>Done</button>
        </sb-drawer-footer>
      </dialog>
    </sb-drawer>
  `,
})
export class TableCellViewer {
  readonly item = input.required<Item>();
  protected readonly isMobile = isMobileSignal();
  protected readonly chartPoints = chartData.map((d) => ({ label: d.month, values: { desktop: d.desktop, mobile: d.mobile } }));
  protected readonly chartSeries = chartSeries;

  // Every row's drawer is in the page at once (Bootstrap opens a <dialog> that is already
  // there), so the form's ids carry the row's id.
  protected id(field: string) {
    return `${this.item().id}-drawer-${field}`;
  }
}

// The columns a user can hide, in order (TanStack's accessor columns that allow hiding).
const hideable = ["type", "status", "target", "limit", "reviewer"] as const;
type Hideable = (typeof hideable)[number];

type Notice = { id: number; header: string; done: boolean };

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-data-table",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucideChevronDown,
    LucideChevronLeft,
    LucideChevronRight,
    LucideChevronsLeft,
    LucideChevronsRight,
    LucideCircleCheck,
    LucideColumns2,
    LucideEllipsisVertical,
    LucideGripVertical,
    LucideLoader,
    LucidePlus,
    SbBadge,
    SbButton,
    SbCheckbox,
    SbDropdownMenuImports,
    SbInput,
    SbLabel,
    SbSelectImports,
    SbSpinner,
    SbTableImports,
    SbTabsImports,
    SbToastImports,
    TableCellViewer,
  ],
  host: { class: "d-contents" },
  template: `
    <sb-tabs value="outline" class="w-100 justify-content-start gap-7">
      <div class="d-flex align-items-center justify-content-between px-5 lg:px-7">
        <label sbLabel for="view-selector" class="visually-hidden">View</label>
        <sb-select value="outline" class="viewSelect">
          <button sbSelectTrigger size="sm" id="view-selector">
            <span sbSelectValue placeholder="Select a view"></span>
          </button>
          <div sbSelectContent>
            <button sbSelectItem value="outline">Outline</button>
            <button sbSelectItem value="past-performance">Past Performance</button>
            <button sbSelectItem value="key-personnel">Key Personnel</button>
            <button sbSelectItem value="focus-documents">Focus Documents</button>
          </div>
        </sb-select>
        <sb-tabs-list class="tabsList">
          <button sbTabsTrigger value="outline">Outline</button>
          <button sbTabsTrigger value="past-performance">Past Performance <span sbBadge variant="secondary">3</span></button>
          <button sbTabsTrigger value="key-personnel">Key Personnel <span sbBadge variant="secondary">2</span></button>
          <button sbTabsTrigger value="focus-documents">Focus Documents</button>
        </sb-tabs-list>
        <div class="d-flex align-items-center gap-3">
          <sb-dropdown-menu>
            <button sbButton variant="outline" size="sm" sbDropdownMenuTrigger data-bs-placement="bottom-end">
              <svg lucideColumns2></svg>
              <span class="d-none lg:d-inline">Customize Columns</span>
              <span class="lg:d-none">Columns</span>
              <svg lucideChevronDown></svg>
            </button>
            <sb-dropdown-menu-content style="min-width: 14rem">
              @for (column of hideable; track column) {
                <button
                  sbDropdownMenuCheckboxItem
                  class="text-capitalize"
                  [checked]="isVisible(column)"
                  (checkedChange)="setVisible(column, $event)"
                >
                  {{ column }}
                </button>
              }
            </sb-dropdown-menu-content>
          </sb-dropdown-menu>
          <button sbButton variant="outline" size="sm">
            <svg lucidePlus></svg>
            <span class="d-none lg:d-inline">Add Section</span>
          </button>
        </div>
      </div>
      <!-- A pane's own display is Bootstrap's (it hides the inactive ones), so each lays out an
           inner element instead. -->
      <sb-tabs-content value="outline" class="position-relative overflow-auto px-5 lg:px-7">
        <div class="d-flex flex-column gap-5">
          <div class="overflow-hidden rounded-6 border">
            <sb-table>
              <thead sbTableHeader class="head">
                <tr sbTableRow>
                  <th sbTableHead colspan="1"></th>
                  <th sbTableHead colspan="1">
                    <div class="d-flex align-items-center justify-content-center">
                      <input
                        type="checkbox"
                        sbCheckbox
                        [checked]="allPageRowsSelected()"
                        [indeterminate]="!allPageRowsSelected() && somePageRowsSelected()"
                        aria-label="Select all"
                        (change)="toggleAllPageRowsSelected($event)"
                      />
                    </div>
                  </th>
                  <th sbTableHead colspan="1">Header</th>
                  @if (isVisible("type")) {
                    <th sbTableHead colspan="1">Section Type</th>
                  }
                  @if (isVisible("status")) {
                    <th sbTableHead colspan="1">Status</th>
                  }
                  @if (isVisible("target")) {
                    <th sbTableHead colspan="1"><div class="w-100 text-end">Target</div></th>
                  }
                  @if (isVisible("limit")) {
                    <th sbTableHead colspan="1"><div class="w-100 text-end">Limit</div></th>
                  }
                  @if (isVisible("reviewer")) {
                    <th sbTableHead colspan="1">Reviewer</th>
                  }
                  <th sbTableHead colspan="1"></th>
                </tr>
              </thead>
              <tbody sbTableBody class="body">
                @for (row of pageRows(); track row.id) {
                  <tr
                    sbTableRow
                    class="row"
                    [attr.data-state]="isSelected(row.id) ? 'selected' : null"
                    [attr.data-dragging]="dragging() === row.id"
                    [attr.draggable]="armed() === row.id ? 'true' : null"
                    (dragstart)="onDragStart($event, row.id)"
                    (dragover)="onDragOver($event, row.id)"
                    (drop)="onDrop($event)"
                    (dragend)="onDragEnd()"
                  >
                    <td sbTableCell>
                      <button
                        sbButton
                        variant="ghost"
                        size="icon"
                        class="fg-3 handle"
                        aria-roledescription="sortable"
                        (pointerdown)="armed.set(row.id)"
                        (pointerup)="armed.set(undefined)"
                        (keydown)="onHandleKeydown($event, row.id)"
                      >
                        <svg lucideGripVertical [size]="12"></svg>
                        <span class="visually-hidden">Drag to reorder</span>
                      </button>
                    </td>
                    <td sbTableCell>
                      <div class="d-flex align-items-center justify-content-center">
                        <input
                          type="checkbox"
                          sbCheckbox
                          [checked]="isSelected(row.id)"
                          aria-label="Select row"
                          (change)="toggleSelected(row.id, $event)"
                        />
                      </div>
                    </td>
                    <td sbTableCell>
                      <app-table-cell-viewer [item]="row" />
                    </td>
                    @if (isVisible("type")) {
                      <td sbTableCell>
                        <div style="width: 8rem">
                          <span sbBadge variant="outline" class="px-2 fg-3">{{ row.type }}</span>
                        </div>
                      </td>
                    }
                    @if (isVisible("status")) {
                      <td sbTableCell>
                        <span sbBadge variant="outline" class="px-2 fg-3">
                          @if (row.status === "Done") {
                            <svg lucideCircleCheck class="done"></svg>
                          } @else {
                            <svg lucideLoader></svg>
                          }
                          {{ row.status }}
                        </span>
                      </td>
                    }
                    @if (isVisible("target")) {
                      <td sbTableCell>
                        <form (submit)="onSave($event, row.header)">
                          <label sbLabel [attr.for]="row.id + '-target'" class="visually-hidden">Target</label>
                          <input sbInput class="inline" [value]="row.target" [id]="row.id + '-target'" />
                        </form>
                      </td>
                    }
                    @if (isVisible("limit")) {
                      <td sbTableCell>
                        <form (submit)="onSave($event, row.header)">
                          <label sbLabel [attr.for]="row.id + '-limit'" class="visually-hidden">Limit</label>
                          <input sbInput class="inline" [value]="row.limit" [id]="row.id + '-limit'" />
                        </form>
                      </td>
                    }
                    @if (isVisible("reviewer")) {
                      <td sbTableCell>
                        @if (row.reviewer !== "Assign reviewer") {
                          {{ row.reviewer }}
                        } @else {
                          <label sbLabel [attr.for]="row.id + '-reviewer'" class="visually-hidden">Reviewer</label>
                          <sb-select>
                            <!-- "fixed" lets the list leave the table's scroll area; the list then sets its own minimum width. -->
                            <button
                              sbSelectTrigger
                              size="sm"
                              [id]="row.id + '-reviewer'"
                              data-bs-placement="bottom-end"
                              data-bs-strategy="fixed"
                              style="width: 9.5rem"
                            >
                              <span sbSelectValue placeholder="Assign reviewer"></span>
                            </button>
                            <div sbSelectContent style="--bs-menu-min-width: 9.5rem">
                              <button sbSelectItem value="Eddie Lake">Eddie Lake</button>
                              <button sbSelectItem value="Jamik Tashpulatov">Jamik Tashpulatov</button>
                            </div>
                          </sb-select>
                        }
                      </td>
                    }
                    <td sbTableCell>
                      <sb-dropdown-menu>
                        <button
                          sbButton
                          variant="ghost"
                          size="icon"
                          sbDropdownMenuTrigger
                          class="fg-3"
                          style="width: 2rem; height: 2rem"
                          data-bs-placement="bottom-end"
                          data-bs-strategy="fixed"
                        >
                          <svg lucideEllipsisVertical></svg>
                          <span class="visually-hidden">Open menu</span>
                        </button>
                        <sb-dropdown-menu-content style="min-width: 8rem">
                          <button type="button" sbDropdownMenuItem>Edit</button>
                          <button type="button" sbDropdownMenuItem>Make a copy</button>
                          <button type="button" sbDropdownMenuItem>Favorite</button>
                          <hr sbDropdownMenuSeparator />
                          <button type="button" sbDropdownMenuItem variant="destructive">Delete</button>
                        </sb-dropdown-menu-content>
                      </sb-dropdown-menu>
                    </td>
                  </tr>
                } @empty {
                  <tr sbTableRow>
                    <td sbTableCell [attr.colspan]="columnCount" class="text-center" style="height: 6rem">No results.</td>
                  </tr>
                }
              </tbody>
            </sb-table>
          </div>
          <div class="d-flex align-items-center justify-content-between px-5">
            <div class="d-none lg:d-flex flex-grow-1 fs-sm fg-3">
              {{ selectedCount() }} of {{ rows().length }} row(s) selected.
            </div>
            <div class="d-flex align-items-center gap-9 pager">
              <div class="d-none lg:d-flex align-items-center gap-3">
                <label sbLabel for="rows-per-page" class="fs-sm fw-medium">Rows per page</label>
                <sb-select [value]="'' + pagination().pageSize" (valueChange)="setPageSize($event)">
                  <button sbSelectTrigger size="sm" id="rows-per-page" data-bs-placement="top-start" style="width: 5rem">
                    <span sbSelectValue [placeholder]="'' + pagination().pageSize"></span>
                  </button>
                  <div sbSelectContent>
                    @for (pageSize of pageSizes; track pageSize) {
                      <button sbSelectItem [value]="'' + pageSize">{{ pageSize }}</button>
                    }
                  </div>
                </sb-select>
              </div>
              <div class="d-flex align-items-center justify-content-center fs-sm fw-medium">
                Page {{ pagination().pageIndex + 1 }} of {{ pageCount() }}
              </div>
              <div class="ms-auto lg:ms-0 d-flex align-items-center gap-3">
                <button
                  sbButton
                  variant="outline"
                  size="icon"
                  class="d-none lg:d-flex pageButton"
                  [disabled]="!canPreviousPage()"
                  (click)="setPageIndex(0)"
                >
                  <span class="visually-hidden">Go to first page</span>
                  <svg lucideChevronsLeft></svg>
                </button>
                <button
                  sbButton
                  variant="outline"
                  size="icon"
                  class="pageButton"
                  [disabled]="!canPreviousPage()"
                  (click)="setPageIndex(pagination().pageIndex - 1)"
                >
                  <span class="visually-hidden">Go to previous page</span>
                  <svg lucideChevronLeft></svg>
                </button>
                <button
                  sbButton
                  variant="outline"
                  size="icon"
                  class="pageButton"
                  [disabled]="!canNextPage()"
                  (click)="setPageIndex(pagination().pageIndex + 1)"
                >
                  <span class="visually-hidden">Go to next page</span>
                  <svg lucideChevronRight></svg>
                </button>
                <button
                  sbButton
                  variant="outline"
                  size="icon"
                  class="d-none lg:d-flex pageButton"
                  [disabled]="!canNextPage()"
                  (click)="setPageIndex(pageCount() - 1)"
                >
                  <span class="visually-hidden">Go to last page</span>
                  <svg lucideChevronsRight></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </sb-tabs-content>
      <sb-tabs-content value="past-performance" class="px-5 lg:px-7">
        <div class="placeholder"></div>
      </sb-tabs-content>
      <sb-tabs-content value="key-personnel" class="px-5 lg:px-7">
        <div class="placeholder"></div>
      </sb-tabs-content>
      <sb-tabs-content value="focus-documents" class="px-5 lg:px-7">
        <div class="placeholder"></div>
      </sb-tabs-content>
    </sb-tabs>
    <sb-toaster>
      @for (notice of notices(); track notice.id) {
        <sb-toast>
          @if (notice.done) {
            <svg lucideCircleCheck aria-hidden="true"></svg>
          } @else {
            <svg sbSpinner></svg>
          }
          <sb-toast-title>{{ notice.done ? "Done" : "Saving " + notice.header }}</sb-toast-title>
        </sb-toast>
      }
    </sb-toaster>
  `,
  styles: `
    /* What shadcn's data table does with Tailwind and Bootstrap has no utility for: container
       queries (@4xl/main), the borderless inline inputs, the sticky muted header and the drag state. */
    @layer custom {
      /* Tabs from 56rem of the main column's width, a select below. */
      .viewSelect {
        display: flex;
        width: fit-content;
      }

      .tabsList {
        display: none;
      }

      @container main (width >= 56rem) {
        .viewSelect {
          display: none;
        }

        .tabsList {
          display: flex;
        }
      }

      /* The count badges in the tabs. */
      .tabsList [data-slot="badge"] {
        justify-content: center;
        min-width: 1.25rem;
        height: 1.25rem;
        padding-inline: 0.25rem;
        background-color: color-mix(in oklab, var(--muted-foreground) 30%, transparent);
        border-radius: 999px;
      }

      .head {
        position: sticky;
        top: 0;
        z-index: 10;
        --bs-table-bg: var(--muted);
      }

      .body > tr > td:first-child {
        width: 2rem;
      }

      .row {
        position: relative;
        z-index: 0;
      }

      .row[data-dragging="true"] {
        z-index: 10;
        opacity: 0.8;
      }

      .handle.btn {
        width: 1.75rem;
        height: 1.75rem;
      }

      .handle.btn:hover {
        background-color: transparent;
      }

      /* Target and limit: a plain value until hovered or focused. */
      .inline.form-control {
        width: 4rem;
        height: 2rem;
        text-align: end;
        background-color: transparent;
        border-color: transparent;
        box-shadow: none;
      }

      .inline.form-control:hover {
        background-color: color-mix(in oklab, var(--input) 30%, transparent);
      }

      .inline.form-control:focus-visible {
        background-color: var(--background);
        border-color: var(--ring);
      }

      .done {
        color: var(--background);
        fill: light-dark(#22c55e, #4ade80);
      }

      .pageButton.btn {
        width: 2rem;
        height: 2rem;
      }

      .pager {
        width: 100%;
      }

      @media (width >= 1024px) {
        .pager {
          width: auto;
        }
      }

      .placeholder {
        width: 100%;
        aspect-ratio: 16 / 9;
        border: 1px dashed var(--border);
        border-radius: var(--bs-radius-6);
      }
    }
  `,
})
export class DataTable implements OnInit {
  readonly data = input.required<Item[]>();

  protected readonly hideable = hideable;
  protected readonly pageSizes = [10, 20, 30, 40, 50];
  // Drag, select, header, the five hideable columns and actions.
  protected readonly columnCount = 9;
  private readonly injector = inject(Injector);

  protected readonly rows = signal<Item[]>([]);
  protected readonly rowSelection = signal<Record<number, boolean>>({});
  protected readonly columnVisibility = signal<Partial<Record<Hideable, boolean>>>({});
  protected readonly pagination = signal({ pageIndex: 0, pageSize: 10 });
  protected readonly notices = signal<Notice[]>([]);
  private lastNotice = 0;

  // A row becomes draggable while its handle is pressed, so text in its inputs stays selectable.
  protected readonly armed = signal<number | undefined>(undefined);
  protected readonly dragging = signal<number | undefined>(undefined);

  protected readonly pageCount = computed(() => Math.ceil(this.rows().length / this.pagination().pageSize));
  protected readonly pageRows = computed(() => {
    const { pageIndex, pageSize } = this.pagination();
    return this.rows().slice(pageIndex * pageSize, (pageIndex + 1) * pageSize);
  });
  protected readonly canPreviousPage = computed(() => this.pagination().pageIndex > 0);
  protected readonly canNextPage = computed(() => this.pagination().pageIndex + 1 < this.pageCount());
  protected readonly allPageRowsSelected = computed(
    () => this.pageRows().length > 0 && this.pageRows().every((row) => this.isSelected(row.id)),
  );
  protected readonly somePageRowsSelected = computed(() => this.pageRows().some((row) => this.isSelected(row.id)));
  protected readonly selectedCount = computed(() => this.rows().filter((row) => this.isSelected(row.id)).length);

  ngOnInit() {
    // Like React's useState(() => initialData): the table keeps its own copy, which drag and drop reorders.
    this.rows.set([...this.data()]);
  }

  protected isVisible(column: Hideable) {
    return this.columnVisibility()[column] !== false;
  }

  protected setVisible(column: Hideable, value: boolean) {
    this.columnVisibility.update((all) => ({ ...all, [column]: value }));
  }

  protected setPageIndex(pageIndex: number) {
    this.pagination.update((p) => ({ ...p, pageIndex: Math.max(0, Math.min(pageIndex, this.pageCount() - 1)) }));
  }

  // As TanStack does: keep the first row of the current page in view.
  protected setPageSize(value: string | undefined) {
    const pageSize = Math.max(1, Number(value) || 10);
    this.pagination.update(({ pageIndex, pageSize: old }) => ({ pageIndex: Math.floor((old * pageIndex) / pageSize), pageSize }));
  }

  protected isSelected(id: number) {
    return !!this.rowSelection()[id];
  }

  protected toggleSelected(id: number, event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    this.rowSelection.update((all) => ({ ...all, [id]: checked }));
  }

  protected toggleAllPageRowsSelected(event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    this.rowSelection.update((all) => {
      const next = { ...all };
      for (const row of this.pageRows()) next[row.id] = checked;
      return next;
    });
  }

  /** Moves a row to where another one is, like dnd-kit's arrayMove(). */
  private moveRow(id: number, overId: number) {
    const rows = this.rows();
    const from = rows.findIndex((row) => row.id === id);
    const to = rows.findIndex((row) => row.id === overId);
    if (from < 0 || to < 0 || from === to) return;
    const next = [...rows];
    next.splice(to, 0, ...next.splice(from, 1));
    this.rows.set(next);
  }

  protected onDragStart(event: DragEvent, id: number) {
    if (this.armed() !== id) return;
    this.dragging.set(id);
    if (event.dataTransfer) {
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", String(id));
    }
  }

  // Rows move as the dragged one passes over them, as dnd-kit's sortable list does.
  protected onDragOver(event: DragEvent, id: number) {
    const dragging = this.dragging();
    if (dragging === undefined) return;
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = "move";
    this.moveRow(dragging, id);
  }

  protected onDrop(event: DragEvent) {
    if (this.dragging() !== undefined) event.preventDefault();
  }

  protected onDragEnd() {
    this.dragging.set(undefined);
    this.armed.set(undefined);
  }

  // dnd-kit's keyboard sensor: the arrow keys move the row within the page, and focus stays on its handle.
  protected onHandleKeydown(event: KeyboardEvent, id: number) {
    const step = event.key === "ArrowUp" ? -1 : event.key === "ArrowDown" ? 1 : 0;
    if (!step) return;
    event.preventDefault();
    const rows = this.pageRows();
    const over = rows[rows.findIndex((row) => row.id === id) + step];
    if (!over) return;
    const handle = event.currentTarget as HTMLElement;
    this.moveRow(id, over.id);
    afterNextRender(() => handle.focus(), { injector: this.injector });
  }

  // sonner's toast.promise(): "Saving …" with a spinner, "Done" a second later, then gone.
  protected onSave(event: Event, header: string) {
    event.preventDefault();
    const id = ++this.lastNotice;
    this.notices.update((all) => [...all, { id, header, done: false }]);
    window.setTimeout(() => this.notices.update((all) => all.map((n) => (n.id === id ? { ...n, done: true } : n))), 1000);
    window.setTimeout(() => this.notices.update((all) => all.filter((n) => n.id !== id)), 5000);
  }
}
