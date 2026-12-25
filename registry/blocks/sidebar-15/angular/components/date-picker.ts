import { ChangeDetectionStrategy, Component } from "@angular/core";

import { SbCalendar } from "@/components/ui/calendar";
import { SbSidebarImports } from "@/components/ui/sidebar";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-date-picker",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbCalendar, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar-group class="px-0">
      <sb-sidebar-group-content>
        <sb-calendar class="calendar" />
      </sb-sidebar-group-content>
    </sb-sidebar-group>
  `,
  styles: `
    /* The calendar fills the sidebar's width (Bootstrap's inline calendar is only as wide as its
       min width), without our Calendar's card border, and today's date takes the sidebar's primary
       colors, like shadcn's [&_[role=gridcell]]:w-[33px] [&_[role=gridcell].bg-accent]:bg-sidebar-primary.
       ::ng-deep reaches the calendar Bootstrap draws inside <sb-calendar>. */
    @layer custom {
      .calendar[data-vc="calendar"],
      .calendar ::ng-deep [data-vc="calendar"] {
        --bs-datepicker-min-width: 0;
        --bs-datepicker-border-width: 0;
        --bs-datepicker-border-radius: 0;
        --bs-datepicker-day-today-bg: var(--sidebar-primary);
        --bs-datepicker-day-today-color: var(--sidebar-primary-foreground);

        width: 100%;
      }
    }
  `,
})
export class DatePicker {}
