import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbSeparator } from "@/components/ui/separator";
import { SbSidebarImports } from "@/components/ui/sidebar";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
// <sb-sidebar-trigger> has no input for its buttons' style and its host is display: contents, so the
// trigger's -0.25rem start margin sits on the host, shown as an inline-flex box for it.
@Component({
  selector: "app-site-header",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbSeparator, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <header class="d-flex flex-shrink-0 align-items-center gap-3 border-bottom" style="height: var(--header-height)">
      <div class="d-flex w-100 align-items-center gap-1 px-5 lg:gap-3 lg:px-7">
        <sb-sidebar-trigger style="display: inline-flex; margin-inline-start: -0.25rem" />
        <sb-separator orientation="vertical" class="mx-3 align-self-center" style="height: 1rem" />
        <h1 class="m-0 fs-md fw-medium">Documents</h1>
        <div class="ms-auto d-flex align-items-center gap-3">
          <a
            sbButton
            variant="ghost"
            size="sm"
            class="d-none sm:d-flex"
            href="https://github.com/achingachris/shadcn-bootstrap"
            rel="noopener noreferrer"
            target="_blank"
          >
            GitHub
          </a>
        </div>
      </div>
    </header>
  `,
})
export class SiteHeader {}
