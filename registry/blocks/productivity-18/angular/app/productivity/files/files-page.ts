import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideFileText, LucideFolder, LucideTrash2 } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbBreadcrumbImports } from "@/components/ui/breadcrumb";
import { SbButton } from "@/components/ui/button";
import { SbCheckbox } from "@/components/ui/checkbox";
import { SbTableImports } from "@/components/ui/table";

interface Entry {
  id: string;
  name: string;
  kind: "folder" | "file";
  size: string;
  updated: string;
  parent: string;
}

const entries: Entry[] = [
  { id: "f1", name: "Blocks", kind: "folder", size: "—", updated: "Today", parent: "root" },
  { id: "f2", name: "Themes", kind: "folder", size: "—", updated: "Yesterday", parent: "root" },
  { id: "f3", name: "README.md", kind: "file", size: "12 KB", updated: "Today", parent: "root" },
  { id: "f4", name: "AGENTS.md", kind: "file", size: "48 KB", updated: "Today", parent: "root" },
  { id: "f5", name: "productivity-01", kind: "folder", size: "—", updated: "Today", parent: "f1" },
  { id: "f6", name: "productivity-01.json", kind: "file", size: "1 KB", updated: "Today", parent: "f1" },
  { id: "f7", name: "page.tsx", kind: "file", size: "6 KB", updated: "Today", parent: "f5" },
  { id: "f8", name: "themes.mjs", kind: "file", size: "22 KB", updated: "Mon", parent: "f2" },
];

const labels: Record<string, string> = {
  root: "Workspace",
  f1: "Blocks",
  f2: "Themes",
  f5: "productivity-01",
};

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-files-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideFileText, LucideFolder, LucideTrash2, SbBadge, SbBreadcrumbImports, SbButton, SbCheckbox, SbTableImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 72rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">Storage</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Files</h1>
        </div>
        <div class="d-flex align-items-center gap-2">
          <span sbBadge variant="outline">{{ selected().length }} selected</span>
          <button sbButton type="button" size="sm" variant="outline" [disabled]="selected().length === 0">
            <svg lucideTrash2 [size]="14" aria-hidden="true"></svg>
            Delete
          </button>
        </div>
      </header>

      <nav sbBreadcrumb>
        <ol sbBreadcrumbList>
          @for (crumb of crumbs(); track crumb; let last = $last) {
            <li sbBreadcrumbItem>
              @if (!last) {
                <a sbBreadcrumbLink href="#" (click)="onCrumbClick($event, crumb)">{{ labels[crumb] }}</a>
              } @else {
                <span sbBreadcrumbPage>{{ labels[crumb] }}</span>
              }
            </li>
            @if (!last) {
              <li sbBreadcrumbSeparator></li>
            }
          }
        </ol>
      </nav>

      <div class="border overflow-x-auto" style="border-radius: var(--radius)">
        <sb-table>
          <thead sbTableHeader>
            <tr sbTableRow>
              <th sbTableHead style="width: 2.5rem">
                <input
                  type="checkbox"
                  sbCheckbox
                  [checked]="allSelected()"
                  [indeterminate]="selected().length > 0 && !allSelected()"
                  (change)="toggleAll($event)"
                  aria-label="Select all in folder"
                />
              </th>
              <th sbTableHead>Name</th>
              <th sbTableHead>Size</th>
              <th sbTableHead>Updated</th>
            </tr>
          </thead>
          <tbody sbTableBody>
            @for (entry of visible(); track entry.id) {
              <tr sbTableRow>
                <td sbTableCell>
                  <input
                    type="checkbox"
                    sbCheckbox
                    [checked]="selected().includes(entry.id)"
                    (change)="toggle(entry.id, $event)"
                    [attr.aria-label]="'Select ' + entry.name"
                  />
                </td>
                <td sbTableCell>
                  @if (entry.kind === "folder") {
                    <button
                      type="button"
                      class="border-0 bg-transparent p-0 d-inline-flex align-items-center gap-2 small fw-medium"
                      style="cursor: pointer"
                      (click)="openFolder(entry.id)"
                    >
                      <svg lucideFolder [size]="14" aria-hidden="true"></svg>
                      {{ entry.name }}
                    </button>
                  } @else {
                    <span class="d-inline-flex align-items-center gap-2 small">
                      <svg lucideFileText [size]="14" aria-hidden="true"></svg>
                      {{ entry.name }}
                    </span>
                  }
                </td>
                <td sbTableCell class="fg-3 small">{{ entry.size }}</td>
                <td sbTableCell class="fg-3 small">{{ entry.updated }}</td>
              </tr>
            } @empty {
              <tr sbTableRow>
                <td sbTableCell colspan="4" class="fg-3 small text-center py-5">This folder is empty.</td>
              </tr>
            }
          </tbody>
        </sb-table>
      </div>
    </main>
  `,
})
export class FilesPage {
  protected readonly labels = labels;
  protected readonly folderId = signal("root");
  protected readonly selected = signal<string[]>([]);

  protected readonly visible = computed(() => entries.filter((entry) => entry.parent === this.folderId()));

  protected readonly crumbs = computed(() => {
    const folderId = this.folderId();
    const path = ["root"];
    if (folderId === "f5") path.push("f1", "f5");
    else if (folderId !== "root") path.push(folderId);
    return path;
  });

  protected readonly allSelected = computed(() => {
    const visible = this.visible();
    const selected = this.selected();
    return visible.length > 0 && visible.every((entry) => selected.includes(entry.id));
  });

  protected openFolder(id: string) {
    this.folderId.set(id);
    this.selected.set([]);
  }

  protected onCrumbClick(event: Event, id: string) {
    event.preventDefault();
    this.openFolder(id);
  }

  protected toggle(id: string, event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    this.selected.update((prev) => (checked ? [...prev, id] : prev.filter((item) => item !== id)));
  }

  protected toggleAll(event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    this.selected.set(checked ? this.visible().map((entry) => entry.id) : []);
  }
}
