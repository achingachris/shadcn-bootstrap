import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideRefreshCw } from "@lucide/angular";
import { SbAlertImports } from "@/components/ui/alert";
import { SbButton } from "@/components/ui/button";
import { SbDialogImports } from "@/components/ui/dialog";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-update-banner-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideRefreshCw, SbAlertImports, SbButton, SbDialogImports],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-4" style="max-width: 42rem">
      <header>
        <p class="fg-3 small mb-1">Releases</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Update available</h1>
        <p class="fg-3 mb-0">Offer a reload path and a short list of what changed.</p>
      </header>

      @if (visible()) {
        <sb-alert>
          <sb-alert-title class="d-flex align-items-center gap-2">
            <svg lucideRefreshCw [size]="16" aria-hidden="true"></svg>
            Version 0.0.6 is ready
          </sb-alert-title>
          <sb-alert-description>
            Reload to pick up performance fixes and the new print styles. Unsaved drafts stay in local storage.
          </sb-alert-description>
          <div class="d-flex flex-wrap gap-2 mt-3">
            <button sbButton type="button" size="sm" (click)="reload()">Reload now</button>
            <sb-dialog>
              <button sbButton sbDialogTrigger type="button" size="sm" variant="outline">Release notes</button>
              <dialog sbDialogContent>
                <sb-dialog-header>
                  <h2 sbDialogTitle>0.0.6 release notes</h2>
                  <p sbDialogDescription>Shipped to all workspaces on this channel.</p>
                </sb-dialog-header>
                <ul class="mb-0 ps-4">
                  <li>Faster first paint on dashboard shells</li>
                  <li>Print styles for document views</li>
                  <li>Accessibility contrast presets</li>
                </ul>
                <sb-dialog-footer>
                  <button sbButton sbDialogClose type="button" variant="outline">Close</button>
                </sb-dialog-footer>
              </dialog>
            </sb-dialog>
            <button sbButton type="button" size="sm" variant="ghost" (click)="visible.set(false)">Later</button>
          </div>
        </sb-alert>
      }

      <section class="border rounded-4 p-4">
        <h2 class="h5 mb-2">Workspace</h2>
        <p class="fg-3 small mb-0" role="status">{{ status() }}</p>
        @if (!visible()) {
          <button sbButton type="button" class="mt-3" variant="outline" size="sm" (click)="visible.set(true)">
            Show banner again
          </button>
        }
      </section>
    </main>
  `,
})
export class UpdateBannerPage {
  protected readonly visible = signal(true);
  protected readonly reloaded = signal(false);

  protected readonly status = computed(() =>
    this.reloaded()
      ? "App reloaded onto 0.0.6."
      : this.visible()
        ? "You are still on the previous build."
        : "Update dismissed for this session.",
  );

  protected reload() {
    this.reloaded.set(true);
    this.visible.set(false);
  }
}
