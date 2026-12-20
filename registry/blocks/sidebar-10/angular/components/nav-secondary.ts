import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { LucideDynamicIcon, type LucideIcon } from "@lucide/angular";

import { SbSidebarImports } from "@/components/ui/sidebar";

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
// A class given to <app-nav-secondary> (class="mt-auto") goes on the sidebar group too, as React's className does.
@Component({
  selector: "app-nav-secondary",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideDynamicIcon, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar-group [class]="className()">
      <sb-sidebar-group-content>
        <ul sbSidebarMenu>
          @for (item of items(); track item.title) {
            <li sbSidebarMenuItem>
              <a sbSidebarMenuButton [href]="item.url">
                <svg [lucideIcon]="item.icon"></svg>
                <span>{{ item.title }}</span>
              </a>
              @if (item.badge) {
                <sb-sidebar-menu-badge>{{ item.badge }}</sb-sidebar-menu-badge>
              }
            </li>
          }
        </ul>
      </sb-sidebar-group-content>
    </sb-sidebar-group>
  `,
})
export class NavSecondary {
  readonly items = input.required<
    {
      title: string;
      url: string;
      icon: LucideIcon;
      badge?: string | number;
    }[]
  >();
  readonly className = input("", { alias: "class" });
}
