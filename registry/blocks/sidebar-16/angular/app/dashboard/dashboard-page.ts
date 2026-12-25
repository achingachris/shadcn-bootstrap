import { ChangeDetectionStrategy, Component } from "@angular/core";
import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { SbSidebarImports } from "@/components/ui/sidebar";
import { SbCol, SbRow } from "@/components/ui/grid";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-dashboard-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AppSidebar, SiteHeader, SbSidebarImports, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <div style="--header-height: 3.5rem">
      <sb-sidebar-provider class="flex-column">
        <app-site-header />
        <div class="d-flex flex-grow-1">
          <app-app-sidebar />
          <main sbSidebarInset>
            <div class="d-flex flex-grow-1 flex-column gap-5 p-5">
              <div sbRow [cols]="{ base: 1, md: 3 }" [gutter]="5">
                <div sbCol>
                  <div class="bg-1 rounded-7" style="aspect-ratio: 16 / 9"></div>
                </div>
                <div sbCol>
                  <div class="bg-1 rounded-7" style="aspect-ratio: 16 / 9"></div>
                </div>
                <div sbCol>
                  <div class="bg-1 rounded-7" style="aspect-ratio: 16 / 9"></div>
                </div>
              </div>
              <div class="flex-grow-1 bg-1 rounded-7"></div>
            </div>
          </main>
        </div>
      </sb-sidebar-provider>
    </div>
  `,
})
export class DashboardPage {}
