import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideFileText, LucideFolder } from "@lucide/angular";
import { SbContextMenuImports } from "@/components/ui/context-menu";

const files = [
  { name: "Q1 forecast.xlsx", kind: "file" as const, meta: "128 KB · Today" },
  { name: "Brand assets", kind: "folder" as const, meta: "12 items · Mon" },
  { name: "Launch checklist.md", kind: "file" as const, meta: "8 KB · Sun" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-context-menu-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideFileText, LucideFolder, SbContextMenuImports],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-7 py-9">
      <div class="mx-auto" style="max-width: 40rem">
        <p class="fg-3 small mb-2">Files · Shared</p>
        <h1 class="h3 mb-2" style="letter-spacing: -0.03em">Workspace drive</h1>
        <p class="fg-3 small mb-5">{{ lastAction() }}</p>

        <ul class="list-unstyled border-top mb-0">
          @for (file of files; track file.name) {
            <li>
              <sb-context-menu>
                <div
                  sbContextMenuTrigger
                  class="d-flex align-items-center gap-3 border-bottom py-3 px-2"
                  style="cursor: context-menu"
                >
                  @if (file.kind === "folder") {
                    <svg lucideFolder [size]="18" aria-hidden="true"></svg>
                  } @else {
                    <svg lucideFileText [size]="18" aria-hidden="true"></svg>
                  }
                  <div class="flex-grow-1 min-w-0">
                    <p class="mb-0 text-truncate fw-medium">{{ file.name }}</p>
                    <p class="fg-3 small mb-0">{{ file.meta }}</p>
                  </div>
                </div>
                <sb-context-menu-content style="width: 12rem">
                  <button type="button" sbContextMenuItem (click)="lastAction.set('Opened ' + file.name)">Open<sb-context-menu-shortcut>↵</sb-context-menu-shortcut></button>
                  <button type="button" sbContextMenuItem (click)="lastAction.set('Renamed ' + file.name)">Rename</button>
                  <sb-context-menu-sub>
                    <button type="button" sbContextMenuSubTrigger>Move to</button>
                    <sb-context-menu-sub-content>
                      <button type="button" sbContextMenuItem (click)="lastAction.set('Moved ' + file.name + ' to Archive')">
                        Archive
                      </button>
                      <button type="button" sbContextMenuItem (click)="lastAction.set('Moved ' + file.name + ' to Shared')">
                        Shared
                      </button>
                    </sb-context-menu-sub-content>
                  </sb-context-menu-sub>
                  <hr sbContextMenuSeparator />
                  <button
                    type="button"
                    sbContextMenuItem
                    variant="destructive"
                    (click)="lastAction.set('Deleted ' + file.name)"
                  >
                    Delete
                  </button>
                </sb-context-menu-content>
              </sb-context-menu>
            </li>
          }
        </ul>
      </div>
    </main>
  `,
})
export class ContextMenuPage {
  protected readonly files = files;
  protected readonly lastAction = signal("Right-click a row to open actions.");
}
