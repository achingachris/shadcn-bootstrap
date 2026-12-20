import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { LucideDynamicIcon, LucideEllipsis, LucideFolder, LucideShare, LucideTrash, type LucideIcon } from "@lucide/angular";

import { SbDropdownMenuImports } from "@/components/ui/dropdown-menu";
import { SbSidebarImports } from "@/components/ui/sidebar";

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-nav-documents",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideDynamicIcon, LucideEllipsis, LucideFolder, LucideShare, LucideTrash, SbDropdownMenuImports, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar-group class="sidebar-icon-hidden">
      <div sbSidebarGroupLabel>Documents</div>
      <ul sbSidebarMenu>
        @for (item of items(); track item.name) {
          <li sbSidebarMenuItem>
            <a sbSidebarMenuButton [href]="item.url">
              <svg [lucideIcon]="item.icon"></svg>
              <span>{{ item.name }}</span>
            </a>
            <sb-dropdown-menu>
              <!-- Below the button on phones, beside the sidebar from md up. "fixed" lets the menu
                   leave the sidebar's scroll area. -->
              <button
                sbSidebarMenuAction
                showOnHover
                sbDropdownMenuTrigger
                class="rounded-4"
                data-bs-placement="bottom-end md:end-start"
                data-bs-strategy="fixed"
              >
                <svg lucideEllipsis></svg>
                <span class="visually-hidden">More</span>
              </button>
              <sb-dropdown-menu-content class="rounded-6" style="min-width: 6rem">
                <button type="button" sbDropdownMenuItem>
                  <svg lucideFolder></svg>
                  <span>Open</span>
                </button>
                <button type="button" sbDropdownMenuItem>
                  <svg lucideShare></svg>
                  <span>Share</span>
                </button>
                <hr sbDropdownMenuSeparator />
                <button type="button" sbDropdownMenuItem variant="destructive">
                  <svg lucideTrash></svg>
                  <span>Delete</span>
                </button>
              </sb-dropdown-menu-content>
            </sb-dropdown-menu>
          </li>
        }
        <li sbSidebarMenuItem>
          <button sbSidebarMenuButton class="fg-3">
            <svg lucideEllipsis></svg>
            <span>More</span>
          </button>
        </li>
      </ul>
    </sb-sidebar-group>
  `,
})
export class NavDocuments {
  readonly items = input.required<
    {
      name: string;
      url: string;
      icon: LucideIcon;
    }[]
  >();
}
