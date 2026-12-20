import { ChangeDetectionStrategy, Component } from "@angular/core";

import { SbSidebarImports } from "@/components/ui/sidebar";

const sections: { title: string; href: string; active?: boolean }[] = [
  { title: "Overview", href: "#", active: true },
  { title: "Tasks", href: "#" },
  { title: "Files", href: "#" },
  { title: "Activity", href: "#" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-sidebar-right",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar side="right" collapsible="none" sidebarClass="d-none lg:d-flex">
      <sb-sidebar-header>
        <span class="px-2 fw-medium">Website redesign</span>
      </sb-sidebar-header>
      <sb-sidebar-content>
        <sb-sidebar-group>
          <div sbSidebarGroupLabel>In this project</div>
          <sb-sidebar-group-content>
            <ul sbSidebarMenu>
              @for (item of sections; track item.title) {
                <li sbSidebarMenuItem>
                  <a sbSidebarMenuButton [href]="item.href" [isActive]="item.active">
                    <span>{{ item.title }}</span>
                  </a>
                </li>
              }
            </ul>
          </sb-sidebar-group-content>
        </sb-sidebar-group>
      </sb-sidebar-content>
    </sb-sidebar>
  `,
})
export class SidebarRight {
  protected readonly sections = sections;
}
