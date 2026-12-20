import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucidePlus, LucideShare } from "@lucide/angular";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucidePlus, LucideShare, SbBadge, SbButton],
  host: { class: "d-contents" },
  template: `
    <div class="d-flex min-vh-100 flex-column">
      <header class="d-flex flex-wrap align-items-start justify-content-between gap-3 border-bottom px-7 py-6">
        <div class="d-flex flex-column gap-2">
          <div class="d-flex align-items-center gap-2">
            <h1 class="h3 mb-0">Website redesign</h1>
            <span sbBadge variant="secondary">In progress</span>
          </div>
          <p class="fg-3 mb-0" style="max-width: 36rem">
            The title and the actions share one row. The description stays under the title, not under the buttons.
          </p>
        </div>
        <div class="d-flex flex-wrap gap-2">
          <button sbButton variant="outline" class="gap-2">
            <svg lucideShare></svg>
            Share
          </button>
          <button sbButton class="gap-2">
            <svg lucidePlus></svg>
            New task
          </button>
        </div>
      </header>
      <main class="d-flex flex-column gap-3 p-7 flex-grow-1">
        <div class="bg-1 rounded-7 flex-grow-1" style="min-height: 12rem"></div>
      </main>
    </div>
  `,
})
export class HomePage {}
