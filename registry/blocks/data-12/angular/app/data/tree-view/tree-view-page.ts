import { NgTemplateOutlet } from "@angular/common";
import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideChevronDown, LucideChevronRight, LucideFileCode, LucideFolder, LucideFolderOpen } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";

interface TreeNode {
  id: string;
  name: string;
  children?: TreeNode[];
}

const tree: TreeNode[] = [
  {
    id: "packages",
    name: "packages",
    children: [
      {
        id: "css",
        name: "css",
        children: [
          { id: "bridge", name: "_bridge.scss" },
          { id: "layers", name: "_layers.scss" },
          { id: "themes", name: "themes.mjs" },
        ],
      },
    ],
  },
  {
    id: "registry",
    name: "registry",
    children: [
      { id: "catalog", name: "catalog.json" },
      { id: "schema", name: "schema.json" },
      {
        id: "blocks",
        name: "blocks",
        children: [
          { id: "app-shell", name: "app-shell-01/page.tsx" },
          { id: "dashboard", name: "dashboard-01/page.tsx" },
        ],
      },
    ],
  },
];

const allFolders = ["packages", "css", "registry", "blocks"];

// The tree renders itself for each open folder: #nodes is a template that outlets itself, as React's
// renderNodes calls itself.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-tree-view-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, LucideChevronDown, LucideChevronRight, LucideFileCode, LucideFolder, LucideFolderOpen, SbButton],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 44rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-2">
        <div>
          <p class="fg-3 small mb-1">Repository tree</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Tree view</h1>
        </div>
        <div class="d-flex gap-2">
          <button sbButton type="button" size="sm" variant="outline" (click)="openIds.set(allFolders)">Expand all</button>
          <button sbButton type="button" size="sm" variant="outline" (click)="openIds.set([])">Collapse all</button>
        </div>
      </header>

      <div class="border py-2" style="border-radius: var(--radius)">
        <ng-container [ngTemplateOutlet]="nodes" [ngTemplateOutletContext]="{ $implicit: tree, depth: 0 }" />
      </div>
    </main>

    <ng-template #nodes let-items let-depth="depth">
      <ul [attr.role]="depth === 0 ? 'tree' : 'group'" class="list-unstyled mb-0">
        @for (node of asNodes(items); track node.id) {
          @let isBranch = !!node.children?.length;
          @let isOpen = openIds().includes(node.id);
          @let isSelected = selected() === node.id;
          <li role="treeitem" [attr.aria-expanded]="isBranch ? isOpen : null" [attr.aria-selected]="isSelected">
            <button
              type="button"
              (click)="select(node.id, isBranch)"
              class="w-100 text-start border-0 d-flex align-items-center gap-2 py-2 px-3 small"
              [class.bg-1]="isSelected"
              [class.fw-semibold]="isSelected"
              [class.bg-transparent]="!isSelected"
              [style.padding-inline-start.rem]="depth * 1.25 + 0.75"
              style="cursor: pointer"
            >
              @if (isBranch) {
                @if (isOpen) {
                  <svg lucideChevronDown [size]="14" aria-hidden="true"></svg>
                  <svg lucideFolderOpen [size]="15" aria-hidden="true"></svg>
                } @else {
                  <svg lucideChevronRight [size]="14" aria-hidden="true"></svg>
                  <svg lucideFolder [size]="15" aria-hidden="true"></svg>
                }
              } @else {
                <span style="width: 14px"></span>
                <svg lucideFileCode [size]="15" class="fg-3" aria-hidden="true"></svg>
              }
              <span class="font-monospace">{{ node.name }}</span>
            </button>
            @if (isBranch && isOpen) {
              <ng-container [ngTemplateOutlet]="nodes" [ngTemplateOutletContext]="{ $implicit: node.children, depth: depth + 1 }" />
            }
          </li>
        }
      </ul>
    </ng-template>
  `,
})
export class TreeViewPage {
  protected readonly tree = tree;
  protected readonly allFolders = allFolders;
  protected readonly openIds = signal<string[]>(["packages", "css", "registry"]);
  protected readonly selected = signal("bridge");

  // The template's context is untyped; this gives the loop its type back.
  protected asNodes(items: TreeNode[]): TreeNode[] {
    return items;
  }

  protected select(id: string, isBranch: boolean) {
    this.selected.set(id);
    if (isBranch) this.openIds.update((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }
}
