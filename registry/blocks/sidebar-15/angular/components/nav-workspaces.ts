import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { LucideChevronRight, LucideEllipsis, LucidePlus } from "@lucide/angular";

import { SbCollapsibleImports } from "@/components/ui/collapsible";
import { SbSidebarImports } from "@/components/ui/sidebar";

// The Collapsible sits inside the menu item (a <div> can't be a child of the menu's <ul>), so it
// holds only the chevron that opens it and the pages; the plus action stays a direct child of the item.
// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-nav-workspaces",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideChevronRight, LucideEllipsis, LucidePlus, SbCollapsibleImports, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar-group>
      <div sbSidebarGroupLabel>Workspaces</div>
      <sb-sidebar-group-content>
        <ul sbSidebarMenu>
          @for (workspace of workspaces(); track workspace.name) {
            <li sbSidebarMenuItem>
              <a sbSidebarMenuButton href="#">
                <span>{{ workspace.emoji }}</span>
                <span>{{ workspace.name }}</span>
              </a>
              <button sbSidebarMenuAction showOnHover>
                <svg lucidePlus></svg>
                <span class="visually-hidden">Add page</span>
              </button>
              <div sbCollapsible>
                <button
                  sbSidebarMenuAction
                  showOnHover
                  sbCollapsibleTrigger
                  style="inset-inline-start: 0.5rem; color: var(--sidebar-accent-foreground); background-color: var(--sidebar-accent)"
                >
                  <svg lucideChevronRight class="collapsible-icon" style="--sb-collapsible-icon-rotate: 90deg"></svg>
                  <span class="visually-hidden">Toggle</span>
                </button>
                <div sbCollapsibleContent>
                  <ul sbSidebarMenuSub>
                    @for (page of workspace.pages; track page.name) {
                      <li sbSidebarMenuSubItem>
                        <a sbSidebarMenuSubButton href="#">
                          <span>{{ page.emoji }}</span>
                          <span>{{ page.name }}</span>
                        </a>
                      </li>
                    }
                  </ul>
                </div>
              </div>
            </li>
          }
          <li sbSidebarMenuItem>
            <button sbSidebarMenuButton class="fg-3">
              <svg lucideEllipsis></svg>
              <span>More</span>
            </button>
          </li>
        </ul>
      </sb-sidebar-group-content>
    </sb-sidebar-group>
  `,
})
export class NavWorkspaces {
  readonly workspaces = input.required<
    {
      name: string;
      emoji: string;
      pages: {
        name: string;
        emoji: string;
      }[];
    }[]
  >();
}
