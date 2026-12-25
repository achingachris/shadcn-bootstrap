import { ChangeDetectionStrategy, Component } from "@angular/core";
import { AppSidebar } from "@/components/app-sidebar";
import { SbBreadcrumbImports } from "@/components/ui/breadcrumb";
import { SbSeparator } from "@/components/ui/separator";
import { SbSidebarImports } from "@/components/ui/sidebar";
import { SbCol, SbRow } from "@/components/ui/grid";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
// <sb-sidebar> sits here rather than in AppSidebar (React's AppSidebar renders it): the inset variant's CSS
// finds the sidebar as a child or grandchild of the wrapper, and inside <app-app-sidebar> it would be deeper.
// <sb-sidebar-trigger> has no input for its buttons' style and its host is display: contents, so the
// trigger's -0.25rem start margin sits on the host, shown as an inline-flex box for it.
@Component({
  selector: "app-dashboard-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AppSidebar, SbBreadcrumbImports, SbSeparator, SbSidebarImports, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar-provider>
      <sb-sidebar variant="inset">
        <app-app-sidebar />
      </sb-sidebar>
      <main sbSidebarInset>
        <header class="d-flex flex-shrink-0 align-items-center gap-3" style="height: 4rem">
          <div class="d-flex align-items-center gap-3 px-5">
            <sb-sidebar-trigger style="display: inline-flex; margin-inline-start: -0.25rem" />
            <sb-separator orientation="vertical" class="me-3 align-self-center" style="height: 1rem" />
            <nav sbBreadcrumb>
              <ol sbBreadcrumbList>
                <li sbBreadcrumbItem class="d-none md:d-block">
                  <a sbBreadcrumbLink href="#">Build Your Application</a>
                </li>
                <li sbBreadcrumbSeparator class="d-none md:d-block"></li>
                <li sbBreadcrumbItem>
                  <span sbBreadcrumbPage>Data Fetching</span>
                </li>
              </ol>
            </nav>
          </div>
        </header>
        <div class="d-flex flex-grow-1 flex-column gap-5 p-5 pt-0">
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
    </sb-sidebar-provider>
  `,
})
export class DashboardPage {}
