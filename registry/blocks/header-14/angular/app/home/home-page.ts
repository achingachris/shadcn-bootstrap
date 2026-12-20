import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideDownload } from "@lucide/angular";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";

const stats = [
  { label: "Requests", value: "1.2M", delta: "+8.4%" },
  { label: "Active teams", value: "248", delta: "+12" },
  { label: "Uptime", value: "99.98%", delta: "30 days" },
  { label: "Deploys", value: "36", delta: "This week" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideDownload, SbBadge, SbButton, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <div class="d-flex min-vh-100 flex-column">
      <header class="d-flex flex-column gap-5 border-bottom px-7 py-6">
        <div class="d-flex flex-wrap align-items-start justify-content-between gap-3">
          <div>
            <h1 class="h3 mb-1">Acme Cloud</h1>
            <p class="fg-3 mb-0">Usage for the workspace this month.</p>
          </div>
          <button sbButton variant="outline" class="gap-2">
            <svg lucideDownload></svg>
            Export
          </button>
        </div>
        <div sbRow [gutter]="4">
          @for (stat of stats; track stat.label) {
            <div sbCol [span]="6" [lg]="3">
              <p class="fg-3 small mb-1">{{ stat.label }}</p>
              <p class="h3 mb-2">{{ stat.value }}</p>
              <span sbBadge variant="outline">{{ stat.delta }}</span>
            </div>
          }
        </div>
      </header>
      <main class="p-7 flex-grow-1">
        <div class="bg-1 rounded-7 h-100" style="min-height: 12rem"></div>
      </main>
    </div>
  `,
})
export class HomePage {
  protected readonly stats = stats;
}
