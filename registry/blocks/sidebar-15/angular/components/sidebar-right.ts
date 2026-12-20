import { ChangeDetectionStrategy, Component } from "@angular/core";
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

// side="right" (shadcn leaves it out): the sidebar CSS then makes the column sticky, one screen
// tall and bordered on its start side (shadcn's sticky top-0 h-svh border-l), so only the
// breakpoint is set here.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-sidebar-right",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucidePlus, Calendars, DatePicker, NavUser, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar side="right" collapsible="none" sidebarClass="d-none lg:d-flex">
      <sb-sidebar-header class="border-bottom" style="height: 4rem; border-color: var(--sidebar-border)">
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
    </sb-sidebar>
  `,
})
export class SidebarRight {
  protected readonly data = data;
}
