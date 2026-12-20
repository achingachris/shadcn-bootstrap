import { ChangeDetectionStrategy, Component, effect, signal } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbCardImports } from "@/components/ui/card";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbSpinner } from "@/components/ui/spinner";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-spinners-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbCardImports, SbRow, SbCol, SbSpinner],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-7 py-9 position-relative">
      <div class="mx-auto" style="max-width: 48rem">
        <p class="fg-3 small mb-2">Reports · Export</p>
        <h1 class="h3 mb-5" style="letter-spacing: -0.03em">Usage export</h1>

        <div sbRow [gutter]="4">
          <div sbCol [span]="12" [md]="5">
            <sb-card>
              <sb-card-header>
                <sb-card-title>Queue export</sb-card-title>
                <sb-card-description>Button spinner while the job is accepted.</sb-card-description>
              </sb-card-header>
              <sb-card-content class="d-flex flex-column gap-3">
                <button sbButton [disabled]="saving()" (click)="startExport()">
                  @if (saving()) {
                    <svg sbSpinner class="me-1"></svg>
                  }
                  {{ saving() ? "Queuing…" : "Start export" }}
                </button>
                <button sbButton variant="outline" (click)="sectionLoading.set(true)">Reload section</button>
                <button sbButton variant="ghost" (click)="pageLoading.set(true)">Full-page refresh</button>
              </sb-card-content>
            </sb-card>
          </div>
          <div sbCol [span]="12" [md]="7">
            <div class="border rounded-3 p-4 sectionLoading">
              @if (sectionLoading()) {
                <div class="sectionSpinner" role="status" aria-live="polite">
                  <div class="d-flex flex-column align-items-center gap-2">
                    <svg sbSpinner></svg>
                    <span class="small fg-3">Loading chart…</span>
                  </div>
                </div>
              } @else {
                <p class="small fw-medium mb-2">Last 7 days</p>
                <p class="h2 mb-1" style="letter-spacing: -0.04em">12,480</p>
                <p class="fg-3 small mb-0">API calls · ready to export</p>
              }
            </div>
          </div>
        </div>
      </div>

      @if (pageLoading()) {
        <div class="pageOverlay" role="alert" aria-live="assertive">
          <div class="d-flex flex-column align-items-center gap-3 border rounded-3 bg-body p-5">
            <svg sbSpinner></svg>
            <p class="mb-0 small">Refreshing report…</p>
          </div>
        </div>
      }
    </main>
  `,
  styles: `
    @layer custom {
      .sectionLoading {
        position: relative;
        min-height: 10rem;
      }

      .sectionSpinner {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        background: color-mix(in oklch, var(--background) 72%, transparent);
      }

      .pageOverlay {
        position: fixed;
        inset: 0;
        z-index: 1040;
        display: grid;
        place-items: center;
        background: color-mix(in oklch, var(--background) 70%, transparent);
      }

      @media (prefers-reduced-motion: reduce) {
        .pageOverlay .spinner-rotate,
        .sectionSpinner .spinner-rotate {
          animation: none;
        }
      }
    }
  `,
})
export class SpinnersPage {
  protected readonly saving = signal(false);
  protected readonly sectionLoading = signal(true);
  protected readonly pageLoading = signal(false);

  constructor() {
    // Each loading state clears itself after a moment; the effect's cleanup cancels a pending timer.
    effect((onCleanup) => {
      if (!this.sectionLoading()) return;
      const timer = setTimeout(() => this.sectionLoading.set(false), 1800);
      onCleanup(() => clearTimeout(timer));
    });
    effect((onCleanup) => {
      if (!this.pageLoading()) return;
      const timer = setTimeout(() => this.pageLoading.set(false), 1600);
      onCleanup(() => clearTimeout(timer));
    });
  }

  protected startExport() {
    this.saving.set(true);
    setTimeout(() => this.saving.set(false), 1400);
  }
}
