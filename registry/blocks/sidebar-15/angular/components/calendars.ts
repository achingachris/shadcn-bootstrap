import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { LucideCheck, LucideChevronRight } from "@lucide/angular";

import { SbCollapsibleImports } from "@/components/ui/collapsible";
import { SbSidebarImports } from "@/components/ui/sidebar";

// Each calendar is a group followed by a separator, side by side in the sidebar content.
// [open] sets where each group starts, as React's defaultOpen does; Bootstrap's events keep it in step.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-calendars",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheck, LucideChevronRight, SbCollapsibleImports, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    @for (calendar of calendars(); track calendar.name; let index = $index) {
      <sb-sidebar-group class="py-0">
        <div sbCollapsible [open]="index === 0">
          <button sbSidebarGroupLabel sbCollapsibleTrigger class="label w-100 fs-sm">
            {{ calendar.name }} <svg lucideChevronRight class="collapsible-icon ms-auto" style="--sb-collapsible-icon-rotate: 90deg"></svg>
          </button>
          <div sbCollapsibleContent>
            <sb-sidebar-group-content>
              <ul sbSidebarMenu>
                @for (item of calendar.items; track item; let itemIndex = $index) {
                  <li sbSidebarMenuItem>
                    <button sbSidebarMenuButton>
                      <span
                        [attr.data-active]="itemIndex < 2"
                        class="d-flex flex-shrink-0 align-items-center justify-content-center rounded-1 border"
                        style="width: 1rem; height: 1rem; color: var(--sidebar-primary-foreground)"
                        [style.border-color]="itemIndex < 2 ? 'var(--sidebar-primary)' : 'var(--sidebar-border)'"
                        [style.background-color]="itemIndex < 2 ? 'var(--sidebar-primary)' : null"
                      >
                        @if (itemIndex < 2) {
                          <svg lucideCheck [size]="12"></svg>
                        }
                      </span>
                      {{ item }}
                    </button>
                  </li>
                }
              </ul>
            </sb-sidebar-group-content>
          </div>
        </div>
      </sb-sidebar-group>
      <hr sbSidebarSeparator class="mx-0" />
    }
  `,
  styles: `
    /* The group labels are collapsible triggers: full-color text and a hover background, like
       shadcn's text-sidebar-foreground hover:bg-sidebar-accent. */
    @layer custom {
      .sidebar-group-label.label {
        color: var(--sidebar-foreground);
      }

      .sidebar-group-label.label:hover {
        color: var(--sidebar-accent-foreground);
        background-color: var(--sidebar-accent);
      }
    }
  `,
})
export class Calendars {
  readonly calendars = input.required<
    {
      name: string;
      items: string[];
    }[]
  >();
}
