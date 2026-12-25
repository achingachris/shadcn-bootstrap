import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { LucideCirclePlus, LucideDynamicIcon, LucideMail, type LucideIcon } from "@lucide/angular";

import { SbButton } from "@/components/ui/button";
import { SbSidebarImports } from "@/components/ui/sidebar";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-nav-main",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCirclePlus, LucideDynamicIcon, LucideMail, SbButton, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar-group>
      <sb-sidebar-group-content class="d-flex flex-column gap-3">
        <ul sbSidebarMenu>
          <li sbSidebarMenuItem class="d-flex align-items-center gap-3 create">
            <button sbSidebarMenuButton tooltip="Quick Create">
              <svg lucideCirclePlus></svg>
              <span>Quick Create</span>
            </button>
            <button sbButton size="icon" variant="outline" class="flex-shrink-0 sidebar-icon-hidden" style="width: 2rem; height: 2rem">
              <svg lucideMail></svg>
              <span class="visually-hidden">Inbox</span>
            </button>
          </li>
        </ul>
        <ul sbSidebarMenu>
          @for (item of items(); track item.title) {
            <li sbSidebarMenuItem>
              <button sbSidebarMenuButton [tooltip]="item.title">
                @if (item.icon) {
                  <svg [lucideIcon]="item.icon"></svg>
                }
                <span>{{ item.title }}</span>
              </button>
            </li>
          }
        </ul>
      </sb-sidebar-group-content>
    </sb-sidebar-group>
  `,
  styles: `
    /* shadcn's Quick Create button: the primary color instead of the sidebar's hover color. */
    @layer custom {
      .create > .sidebar-menu-button {
        min-width: 2rem;
        color: var(--primary-foreground);
        background-color: var(--primary);
        transition: background-color 0.2s linear;
      }

      .create > .sidebar-menu-button:hover,
      .create > .sidebar-menu-button:active {
        color: var(--primary-foreground);
        background-color: color-mix(in oklab, var(--primary) 90%, transparent);
      }
    }
  `,
})
export class NavMain {
  readonly items = input.required<
    {
      title: string;
      url: string;
      icon?: LucideIcon;
    }[]
  >();
}
