import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideRefreshCw, LucideWifiOff } from "@lucide/angular";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-offline-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideRefreshCw, LucideWifiOff, SbBadge, SbButton],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 d-flex align-items-center justify-content-center p-7">
      <section class="w-100 d-flex flex-column gap-4" style="max-width: 38rem">
        <div class="d-flex align-items-center justify-content-between border-bottom pb-3">
          <span class="d-inline-flex align-items-center gap-2 small fw-medium">
            <svg lucideWifiOff [size]="15" aria-hidden="true"></svg>
            Offline mode
          </span>
          <span sbBadge variant="outline">2 edits queued</span>
        </div>

        <div>
          <h1 class="h2 mb-2" style="letter-spacing: -0.04em">You are offline.</h1>
          <p class="fg-3 mb-0">
            Changes you make are saved in this browser and will sync automatically when your connection returns.
          </p>
        </div>

        <div>
          <button sbButton type="button" (click)="checking.set(!checking())">
            <svg lucideRefreshCw [size]="14" aria-hidden="true"></svg>
            {{ checking() ? "Still offline, check again" : "Retry connection" }}
          </button>
        </div>

        <div class="border-top pt-4">
          <p class="fg-3 small fw-medium mb-3">Available offline</p>
          <ul class="list-unstyled mb-0">
            @for (item of cached; track item[0]) {
              <li class="border-top py-3 d-flex flex-wrap justify-content-between gap-2 small">
                <span class="fw-medium">{{ item[0] }}</span>
                <span class="fg-3">{{ item[1] }}</span>
              </li>
            }
          </ul>
        </div>
      </section>
    </main>
  `,
})
export class OfflinePage {
  protected readonly cached = [
    ["Q3 Launch Brief", "Synced 4m ago · 2 unsaved edits queued"],
    ["Friday Summary #19", "Synced 18m ago · Read-only"],
    ["API Rate Policy", "Synced 1h ago · Read-only"],
  ] as const;

  protected readonly checking = signal(false);
}
