import { ChangeDetectionStrategy, Component } from "@angular/core";
import { AppSidebar } from "@/components/app-sidebar";
import { SbSidebarImports } from "@/components/ui/sidebar";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AppSidebar, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar-provider>
      <app-app-sidebar />
      <main sbSidebarInset>
        <header class="d-flex flex-shrink-0 align-items-center gap-3 border-bottom px-4" style="height: 3.5rem">
          <sb-sidebar-trigger />
          <span class="fw-medium">Roadmap</span>
        </header>
        <div class="d-flex flex-grow-1 flex-column gap-3 p-5">
          <h1 class="h4 mb-0">Roadmap</h1>
          <p class="fg-3 mb-0" style="max-width: 36rem">
            Each section keeps its own links underneath it. The current page is marked in the list.
          </p>
          <div class="bg-1 rounded-7 flex-grow-1" style="min-height: 16rem"></div>
        </div>
      </main>
    </sb-sidebar-provider>
  `,
})
export class HomePage {}
