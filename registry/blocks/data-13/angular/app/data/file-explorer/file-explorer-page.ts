import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideFileText, LucideFolder, LucideLayoutGrid, LucideList } from "@lucide/angular";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";

interface Entry {
  id: string;
  name: string;
  folder: string;
  kind: "folder" | "file";
  size: string;
  updated: string;
  owner: string;
}

const files: Entry[] = [
  { id: "d1", name: "brand-assets", folder: "root", kind: "folder", size: "12 items", updated: "Today", owner: "Noah Kim" },
  { id: "d2", name: "contracts", folder: "root", kind: "folder", size: "6 items", updated: "Yesterday", owner: "Priya Nair" },
  { id: "f1", name: "q2-board-deck.pdf", folder: "root", kind: "file", size: "4.8 MB", updated: "2h ago", owner: "Amara Osei" },
  { id: "f2", name: "token-audit.csv", folder: "root", kind: "file", size: "184 KB", updated: "4h ago", owner: "Claire Dubois" },
  { id: "f3", name: "logo-mark.svg", folder: "brand-assets", kind: "file", size: "12 KB", updated: "Today", owner: "Noah Kim" },
  { id: "f4", name: "og-card.png", folder: "brand-assets", kind: "file", size: "410 KB", updated: "Yesterday", owner: "Noah Kim" },
  { id: "f5", name: "msa-northwind-2026.pdf", folder: "contracts", kind: "file", size: "1.2 MB", updated: "3d ago", owner: "Priya Nair" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-file-explorer-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideFileText, LucideFolder, LucideLayoutGrid, LucideList, SbBadge, SbButton, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 74rem">
      <header class="d-flex flex-wrap align-items-center justify-content-between gap-3 border-bottom pb-3">
        <nav aria-label="Breadcrumb" class="d-flex align-items-center gap-2 small">
          <button type="button" class="btn btn-sm btn-text p-0 fw-medium" (click)="cwd.set('root')">Workspace files</button>
          @if (cwd() !== "root") {
            <span class="fg-3">/</span>
            <span class="font-monospace">{{ cwd() }}</span>
          }
        </nav>

        <div class="d-inline-flex border p-1 gap-1" style="border-radius: var(--radius)">
          <button sbButton type="button" size="icon-sm" [variant]="view() === 'list' ? 'secondary' : 'ghost'" (click)="view.set('list')" aria-label="List view">
            <svg lucideList [size]="14" aria-hidden="true"></svg>
          </button>
          <button sbButton type="button" size="icon-sm" [variant]="view() === 'grid' ? 'secondary' : 'ghost'" (click)="view.set('grid')" aria-label="Grid view">
            <svg lucideLayoutGrid [size]="14" aria-hidden="true"></svg>
          </button>
        </div>
      </header>

      <div sbRow class="g-4">
        <div sbCol [lg]="8">
          @if (view() === "list") {
            <ul class="list-unstyled mb-0 border" style="border-radius: var(--radius)">
              @for (entry of entries(); track entry.id; let first = $first) {
                <li [class.border-top]="!first">
                  <button
                    type="button"
                    (click)="open(entry)"
                    class="w-100 text-start border-0 px-3 py-3 d-flex align-items-center justify-content-between gap-3 small"
                    [class.bg-1]="selected()?.id === entry.id"
                    [class.bg-transparent]="selected()?.id !== entry.id"
                    style="cursor: pointer"
                  >
                    <span class="d-inline-flex align-items-center gap-2 fw-medium">
                      @if (entry.kind === "folder") {
                        <svg lucideFolder [size]="15" aria-hidden="true"></svg>
                      } @else {
                        <svg lucideFileText [size]="15" class="fg-3" aria-hidden="true"></svg>
                      }
                      <span class="font-monospace">{{ entry.name }}</span>
                    </span>
                    <span class="fg-3 font-monospace">{{ entry.size }}</span>
                  </button>
                </li>
              }
            </ul>
          } @else {
            <div sbRow class="g-3">
              @for (entry of entries(); track entry.id) {
                <div sbCol [span]="6" [sm]="4">
                  <button
                    type="button"
                    (click)="open(entry)"
                    class="w-100 text-start border p-3 d-flex flex-column gap-3"
                    [class.bg-1]="selected()?.id === entry.id"
                    [class.bg-body]="selected()?.id !== entry.id"
                    style="border-radius: var(--radius); cursor: pointer"
                  >
                    @if (entry.kind === "folder") {
                      <svg lucideFolder [size]="18" aria-hidden="true"></svg>
                    } @else {
                      <svg lucideFileText [size]="18" class="fg-3" aria-hidden="true"></svg>
                    }
                    <div>
                      <span class="font-monospace small fw-medium d-block text-truncate">{{ entry.name }}</span>
                      <span class="fg-3" style="font-size: 0.75rem">{{ entry.size }}</span>
                    </div>
                  </button>
                </div>
              }
            </div>
          }
        </div>

        <div sbCol [lg]="4">
          @if (selected(); as selected) {
            <aside class="border p-4 d-flex flex-column gap-3" style="border-radius: var(--radius)">
              <div class="d-flex align-items-center justify-content-between">
                <span sbBadge variant="outline">{{ selected.kind }}</span>
                <span class="fg-3 small">{{ selected.updated }}</span>
              </div>
              <h2 class="h6 font-monospace mb-0 text-break">{{ selected.name }}</h2>
              <dl class="mb-0 small border-top pt-3 d-flex flex-column gap-2">
                <div class="d-flex justify-content-between">
                  <dt class="fg-3 fw-normal">Size</dt>
                  <dd class="mb-0 font-monospace">{{ selected.size }}</dd>
                </div>
                <div class="d-flex justify-content-between">
                  <dt class="fg-3 fw-normal">Owner</dt>
                  <dd class="mb-0">{{ selected.owner }}</dd>
                </div>
              </dl>
            </aside>
          }
        </div>
      </div>
    </main>
  `,
})
export class FileExplorerPage {
  protected readonly cwd = signal("root");
  protected readonly view = signal<"list" | "grid">("list");
  protected readonly selectedId = signal("f1");

  protected readonly entries = computed(() => files.filter((f) => f.folder === this.cwd()));
  protected readonly selected = computed<Entry | undefined>(() => files.find((f) => f.id === this.selectedId()) ?? this.entries()[0]);

  protected open(entry: Entry) {
    if (entry.kind === "folder") this.cwd.set(entry.name);
    else this.selectedId.set(entry.id);
  }
}
