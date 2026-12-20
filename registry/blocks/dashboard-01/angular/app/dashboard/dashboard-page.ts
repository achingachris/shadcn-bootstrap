import { ChangeDetectionStrategy, Component } from "@angular/core";
import { AppSidebar } from "@/components/app-sidebar";
import { ChartAreaInteractive } from "@/components/chart-area-interactive";
import { DataTable } from "@/components/data-table";
import { SectionCards } from "@/components/section-cards";
import { SiteHeader } from "@/components/site-header";
import { SbSidebarImports } from "@/components/ui/sidebar";

import data from "./data";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
// <sb-sidebar> sits here rather than in AppSidebar (React's AppSidebar renders it): the inset variant's CSS
// finds the sidebar as a child or grandchild of the wrapper, and inside <app-app-sidebar> it would be deeper.
@Component({
  selector: "app-dashboard-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AppSidebar, ChartAreaInteractive, DataTable, SectionCards, SiteHeader, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar-provider style="--sb-sidebar-width: 18rem; --header-height: 3rem">
      <sb-sidebar collapsible="offcanvas" variant="inset">
        <app-app-sidebar />
      </sb-sidebar>
      <main sbSidebarInset>
        <app-site-header />
        <div class="d-flex flex-grow-1 flex-column">
          <!-- The cards, chart and table lay out by this column's width (a container named
               "main"), not the window's, so they also fit beside the sidebar. -->
          <div class="d-flex flex-grow-1 flex-column gap-3 main">
            <div class="d-flex flex-column gap-5 py-5 md:gap-7 md:py-7">
              <app-section-cards />
              <div class="px-5 lg:px-7">
                <app-chart-area-interactive />
              </div>
              <app-data-table [data]="data" />
            </div>
          </div>
        </div>
      </main>
    </sb-sidebar-provider>
  `,
  styles: `
    /* shadcn's @container/main: the cards, chart and table query this column's width. */
    @layer custom {
      .main {
        container: main / inline-size;
      }
    }
  `,
})
export class DashboardPage {
  protected readonly data = data;
}
