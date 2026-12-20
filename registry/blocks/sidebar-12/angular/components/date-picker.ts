import { ChangeDetectionStrategy, Component } from "@angular/core";

import { SbCalendarImports } from "@/components/ui/calendar";
import { SbSidebarImports } from "@/components/ui/sidebar";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
// Bootstrap draws the calendar's grid at runtime, outside this template, so ::ng-deep reaches it.
@Component({
  selector: "app-date-picker",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbCalendarImports, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar-group class="px-0">
      <sb-sidebar-group-content>
        <sb-calendar class="picker" />
      </sb-sidebar-group-content>
    </sb-sidebar-group>
  `,
  styles: `
    /* The calendar fills the sidebar's width (shadcn's 33px cells) without the bordered panel it has
       on its own, and today takes the sidebar's primary color. Its minimum widths (16.5rem, and a
       240px column) are more than the 16rem sidebar holds. */
    @layer custom {
      .picker.calendar ::ng-deep [data-vc="calendar"] {
        --bs-datepicker-day-today-bg: var(--sidebar-primary);
        --bs-datepicker-day-today-color: var(--sidebar-primary-foreground);

        width: 100%;
        min-width: 0;
        border: 0;
        border-radius: 0;
      }

      .picker ::ng-deep [data-vc="column"] {
        min-width: 0;
      }
    }
  `,
})
export class DatePicker {}
