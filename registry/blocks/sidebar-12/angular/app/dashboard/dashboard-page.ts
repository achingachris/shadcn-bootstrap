import { ChangeDetectionStrategy, Component } from "@angular/core";
import { AppSidebar } from "@/components/app-sidebar";
import { SbBreadcrumbImports } from "@/components/ui/breadcrumb";
import { SbSeparator } from "@/components/ui/separator";
import { SbSidebarImports } from "@/components/ui/sidebar";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-dashboard-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AppSidebar, SbBreadcrumbImports, SbSeparator, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar-provider>
      <app-app-sidebar />
      <main sbSidebarInset>
        <header
          class="position-sticky top-0 d-flex flex-shrink-0 align-items-center gap-3 border-bottom bg-body px-5"
          style="height: 4rem"
        >
          <sb-sidebar-trigger />
          <sb-separator orientation="vertical" class="me-3 align-self-center" style="height: 1rem" />
          <nav sbBreadcrumb>
            <ol sbBreadcrumbList>
              <li sbBreadcrumbItem>
                <span sbBreadcrumbPage>October 2024</span>
              </li>
            </ol>
          </nav>
        </header>
        <div class="d-flex flex-grow-1 flex-column gap-5 p-5">
          <div class="d-grid gap-5 grid">
            @for (i of cells; track i) {
              <div class="bg-1 rounded-7" style="aspect-ratio: 1 / 1"></div>
            }
          </div>
        </div>
      </main>
    </sb-sidebar-provider>
  `,
  styles: `
    /* shadcn's md:grid-cols-5: Bootstrap has no five-column grid utility. */
    @layer custom {
      @media (width >= 768px) {
        .grid {
          grid-template-columns: repeat(5, 1fr);
        }
      }
    }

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
export class DashboardPage {
  protected readonly cells = Array.from({ length: 20 }, (_, i) => i);
}
