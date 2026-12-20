import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideArchive } from "@lucide/angular";
import { SbAlertDialogImports } from "@/components/ui/alert-dialog";
import { SbButton } from "@/components/ui/button";
import { SbCardImports } from "@/components/ui/card";
import { SbCol, SbRow } from "@/components/ui/grid";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-confirm-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideArchive, SbAlertDialogImports, SbButton, SbCardImports, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-7 py-9" style="background: var(--background)">
      <div class="mx-auto" style="max-width: 42rem">
        <p class="fg-3 small mb-2">Projects · Northwind</p>
        <h1 class="h3 mb-2" style="letter-spacing: -0.03em">Archive project</h1>
        <p class="fg-3 mb-6">
          Archiving hides the project from active lists. Members keep read access until you restore it.
        </p>

        <sb-card>
          <sb-card-header>
            <sb-card-title>Northwind billing</sb-card-title>
            <sb-card-description>12 members · last activity 2 hours ago</sb-card-description>
          </sb-card-header>
          <sb-card-content class="d-flex flex-column gap-4">
            <div sbRow [gutter]="4" class="small">
              <div sbCol [span]="6">
                <p class="fg-3 mb-1">Plan</p>
                <p class="mb-0 fw-medium">Team</p>
              </div>
              <div sbCol [span]="6">
                <p class="fg-3 mb-1">Storage</p>
                <p class="mb-0 fw-medium">4.2 GB of 50 GB</p>
              </div>
            </div>

            <sb-alert-dialog id="overlay-01-confirm">
              <button sbButton variant="outline" sbAlertDialogTrigger class="align-self-start">
                <svg lucideArchive [size]="15" aria-hidden="true"></svg>
                Archive project
              </button>
              <dialog sbAlertDialogContent size="sm">
                <sb-alert-dialog-header>
                  <h2 sbAlertDialogTitle>Archive Northwind billing?</h2>
                  <p sbAlertDialogDescription>
                    The project leaves active lists. You can restore it any time from Archived projects.
                  </p>
                </sb-alert-dialog-header>
                <sb-alert-dialog-footer>
                  <button sbAlertDialogCancel>Cancel</button>
                  <button sbAlertDialogAction>Archive project</button>
                </sb-alert-dialog-footer>
              </dialog>
            </sb-alert-dialog>
          </sb-card-content>
        </sb-card>
      </div>
    </main>
  `,
})
export class ConfirmPage {}
