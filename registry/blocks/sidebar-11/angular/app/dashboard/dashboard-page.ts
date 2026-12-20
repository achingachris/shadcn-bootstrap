import { ChangeDetectionStrategy, Component } from "@angular/core";
import { AppSidebar } from "@/components/app-sidebar";
import { SbBreadcrumbImports } from "@/components/ui/breadcrumb";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbSeparator } from "@/components/ui/separator";
import { SbSidebarImports } from "@/components/ui/sidebar";

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-dashboard-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AppSidebar, SbBreadcrumbImports, SbRow, SbCol, SbSeparator, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar-provider>
      <app-app-sidebar />
      <main sbSidebarInset>
        <header class="d-flex flex-shrink-0 align-items-center gap-3 border-bottom px-5" style="height: 4rem">
          <sb-sidebar-trigger />
          <sb-separator orientation="vertical" class="me-3 align-self-center" style="height: 1rem" />
          <nav sbBreadcrumb>
            <ol sbBreadcrumbList>
              <li sbBreadcrumbItem class="d-none md:d-block">
                <a sbBreadcrumbLink href="#">components</a>
              </li>
              <li sbBreadcrumbSeparator class="d-none md:d-block"></li>
              <li sbBreadcrumbItem class="d-none md:d-block">
                <a sbBreadcrumbLink href="#">ui</a>
              </li>
              <li sbBreadcrumbSeparator class="d-none md:d-block"></li>
              <li sbBreadcrumbItem>
                <span sbBreadcrumbPage>button.tsx</span>
              </li>
            </ol>
          </nav>
        </header>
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
    </sb-sidebar-provider>
  `,
  styles: `
    /* React gives SidebarTrigger's buttons margin-inline-start: -0.25rem. <sb-sidebar-trigger> takes no
       style for its buttons, and its host is display: contents (a margin on it does nothing), so the
       rule reaches them from here. */
    @layer custom {
      :host ::ng-deep .sidebar-trigger > .btn {
        margin-inline-start: -0.25rem;
      }
    }
  `,
})
export class DashboardPage {}
