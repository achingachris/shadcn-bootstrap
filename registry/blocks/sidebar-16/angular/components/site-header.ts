import { ChangeDetectionStrategy, Component } from "@angular/core";

import { SearchForm } from "@/components/search-form";
import { SbBreadcrumbImports } from "@/components/ui/breadcrumb";
import { SbSeparator } from "@/components/ui/separator";
import { SbSidebarImports } from "@/components/ui/sidebar";

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-site-header",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SearchForm, SbBreadcrumbImports, SbSeparator, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <header class="position-sticky top-0 d-flex w-100 align-items-center border-bottom bg-body" style="z-index: 50">
      <div class="d-flex w-100 align-items-center gap-3 px-5" style="height: var(--header-height)">
        <!-- shadcn's ghost icon Button calling toggleSidebar(). <sb-sidebar-trigger> is that button from md
             up and also opens the drawer below md, which toggleSidebar() doesn't. -->
        <sb-sidebar-trigger />
        <sb-separator orientation="vertical" class="me-3 align-self-center" style="height: 1rem" />
        <nav sbBreadcrumb class="d-none sm:d-block">
          <ol sbBreadcrumbList>
            <li sbBreadcrumbItem>
              <a sbBreadcrumbLink href="#">Build Your Application</a>
            </li>
            <li sbBreadcrumbSeparator></li>
            <li sbBreadcrumbItem>
              <span sbBreadcrumbPage>Data Fetching</span>
            </li>
          </ol>
        </nav>
        <app-search-form class="search sm:ms-auto" />
      </div>
    </header>
  `,
  styles: `
    /* shadcn's w-full sm:w-auto on the search form (Bootstrap has no responsive width utilities).
       The <form> is SearchForm's markup, so the rule reaches it from here with ::ng-deep. */
    @layer custom {
      :host ::ng-deep form.search {
        width: 100%;
      }

      @media (width >= 576px) {
        :host ::ng-deep form.search {
          width: auto;
        }
      }

      /* React gives SidebarTrigger's buttons width and height 2rem. <sb-sidebar-trigger> takes no style
         for its buttons, and its host is display: contents, so the rule reaches them from here. */
      :host ::ng-deep .sidebar-trigger > .btn {
        width: 2rem;
        height: 2rem;
      }
    }
  `,
})
export class SiteHeader {}
