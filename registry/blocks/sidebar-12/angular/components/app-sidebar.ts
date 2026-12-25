import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { LucidePlus } from "@lucide/angular";

import { Calendars } from "@/components/calendars";
import { DatePicker } from "@/components/date-picker";
import { NavUser } from "@/components/nav-user";
import { SbSidebarImports } from "@/components/ui/sidebar";

// This is sample data.
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/placeholder.svg",
  },
  calendars: [
    {
      name: "My Calendars",
      items: ["Personal", "Work", "Family"],
    },
    {
      name: "Favorites",
      items: ["Holidays", "Birthdays"],
    },
    {
      name: "Other",
      items: ["Travel", "Reminders", "Deadlines"],
    },
  ],
};

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
// side, variant and collapsible go to <sb-sidebar>, as React's AppSidebar passes its props to Sidebar.
@Component({
  selector: "app-app-sidebar",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucidePlus, Calendars, DatePicker, NavUser, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar [side]="side()" [variant]="variant()" [collapsible]="collapsible()">
      <sb-sidebar-header style="height: 4rem; border-block-end: 1px solid var(--sidebar-border)">
        <app-nav-user [user]="data.user" />
      </sb-sidebar-header>
      <sb-sidebar-content>
        <app-date-picker />
        <hr sbSidebarSeparator class="mx-0" />
        <app-calendars [calendars]="data.calendars" />
      </sb-sidebar-content>
      <sb-sidebar-footer>
        <ul sbSidebarMenu>
          <li sbSidebarMenuItem>
            <button sbSidebarMenuButton>
              <svg lucidePlus></svg>
              <span>New Calendar</span>
            </button>
          </li>
        </ul>
      </sb-sidebar-footer>
      <button sbSidebarRail></button>
    </sb-sidebar>
  `,
})
export class AppSidebar {
  readonly side = input<"left" | "right">("left");
  readonly variant = input<"sidebar" | "floating" | "inset">("sidebar");
  readonly collapsible = input<"offcanvas" | "icon" | "none">("offcanvas");
  protected readonly data = data;
}
