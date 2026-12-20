import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { LucideDynamicIcon, LucideEllipsis, LucideFolder, LucideForward, LucideTrash, type LucideIcon } from "@lucide/angular";

import { SbDropdownMenuImports } from "@/components/ui/dropdown-menu";
import { SbSidebarImports } from "@/components/ui/sidebar";

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-nav-projects",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideDynamicIcon, LucideEllipsis, LucideFolder, LucideForward, LucideTrash, SbDropdownMenuImports, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar-group class="sidebar-icon-hidden">
      <div sbSidebarGroupLabel>Projects</div>
      <ul sbSidebarMenu>
        @for (item of projects(); track item.name) {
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
                data-bs-placement="bottom-end md:end-start"
                data-bs-strategy="fixed"
              >
                <svg lucideEllipsis></svg>
                <span class="visually-hidden">More</span>
              </button>
              <sb-dropdown-menu-content class="rounded-6" style="width: 12rem">
                <button type="button" sbDropdownMenuItem>
                  <svg lucideFolder class="fg-3"></svg>
                  <span>View Project</span>
                </button>
                <button type="button" sbDropdownMenuItem>
                  <svg lucideForward class="fg-3"></svg>
                  <span>Share Project</span>
                </button>
                <hr sbDropdownMenuSeparator />
                <button type="button" sbDropdownMenuItem>
                  <svg lucideTrash class="fg-3"></svg>
                  <span>Delete Project</span>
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
export class NavProjects {
  readonly projects = input.required<
    {
      name: string;
      url: string;
      icon: LucideIcon;
    }[]
  >();
}
