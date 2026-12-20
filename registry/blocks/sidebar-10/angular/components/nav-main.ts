import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { LucideDynamicIcon, type LucideIcon } from "@lucide/angular";

import { SbSidebarImports } from "@/components/ui/sidebar";

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-nav-main",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideDynamicIcon, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <ul sbSidebarMenu>
      @for (item of items(); track item.title) {
        <li sbSidebarMenuItem>
          <a sbSidebarMenuButton [href]="item.url" [isActive]="item.isActive">
            <svg [lucideIcon]="item.icon"></svg>
            <span>{{ item.title }}</span>
          </a>
        </li>
      }
    </ul>
  `,
})
export class NavMain {
  readonly items = input.required<
    {
      title: string;
      url: string;
      icon: LucideIcon;
      isActive?: boolean;
    }[]
  >();
}
