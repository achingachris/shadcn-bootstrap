import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideChevronDown } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbDropdownMenuImports } from "@/components/ui/dropdown-menu";

// Angular's dropdown menu has no group element (Bootstrap's keyboard navigation needs the items
// directly in the menu), so the Document items sit straight under their label.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-dropdown-menu-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideChevronDown, SbButton, SbDropdownMenuImports],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-7 py-9">
      <div class="mx-auto" style="max-width: 44rem">
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-5">
          <div>
            <p class="fg-3 small mb-2">Docs · Spec</p>
            <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Checkout redesign</h1>
          </div>

          <sb-dropdown-menu>
            <button sbButton variant="outline" sbDropdownMenuTrigger data-bs-placement="bottom-end">
              File<svg lucideChevronDown [size]="15" aria-hidden="true"></svg>
            </button>
            <sb-dropdown-menu-content style="width: 14rem">
              <sb-dropdown-menu-label>Document</sb-dropdown-menu-label>
              <button type="button" sbDropdownMenuItem>New<sb-dropdown-menu-shortcut>⌘N</sb-dropdown-menu-shortcut></button>
              <button type="button" sbDropdownMenuItem>Open…<sb-dropdown-menu-shortcut>⌘O</sb-dropdown-menu-shortcut></button>
              <button type="button" sbDropdownMenuItem>Save<sb-dropdown-menu-shortcut>⌘S</sb-dropdown-menu-shortcut></button>
              <hr sbDropdownMenuSeparator />
              <sb-dropdown-menu-label>View</sb-dropdown-menu-label>
              <button sbDropdownMenuCheckboxItem [(checked)]="showPreview">Preview pane</button>
              <button sbDropdownMenuCheckboxItem [(checked)]="showComments">Comments</button>
              <hr sbDropdownMenuSeparator />
              <sb-dropdown-menu-sub>
                <button type="button" sbDropdownMenuSubTrigger>Share</button>
                <sb-dropdown-menu-sub-content>
                  <button type="button" sbDropdownMenuItem>Copy link</button>
                  <button type="button" sbDropdownMenuItem>Invite people</button>
                  <hr sbDropdownMenuSeparator />
                  <button type="button" sbDropdownMenuItem>Export PDF</button>
                </sb-dropdown-menu-sub-content>
              </sb-dropdown-menu-sub>
              <hr sbDropdownMenuSeparator />
              <button type="button" sbDropdownMenuItem variant="destructive">Move to trash</button>
            </sb-dropdown-menu-content>
          </sb-dropdown-menu>
        </div>

        <article class="border rounded-3 p-5">
          <p class="mb-3">Reduce friction between cart and paid plan without hiding tax or renewal terms.</p>
          <p class="fg-3 mb-0">
            Preview pane: {{ showPreview() ? "on" : "off" }} · Comments: {{ showComments() ? "on" : "off" }}
          </p>
        </article>
      </div>
    </main>
  `,
})
export class DropdownMenuPage {
  protected readonly showPreview = signal(true);
  protected readonly showComments = signal(true);
}
