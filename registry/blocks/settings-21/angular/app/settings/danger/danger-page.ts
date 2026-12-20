import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { SbAlertImports } from "@/components/ui/alert";
import { SbButton } from "@/components/ui/button";
import { SbDialogImports } from "@/components/ui/dialog";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-danger-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbAlertImports, SbButton, SbDialogImports, SbFieldImports, SbInput],
  host: { class: "d-contents" },
  template: `
    @if (deleted()) {
      <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex align-items-center" style="max-width: 32rem">
        <sb-alert variant="destructive" class="w-100">
          <sb-alert-title>Workspace scheduled for deletion</sb-alert-title>
          <sb-alert-description>
            Northwind will be permanently removed in 14 days. Contact support if this was a mistake.
          </sb-alert-description>
        </sb-alert>
      </main>
    } @else {
      <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 42rem">
        <header class="border-bottom pb-4">
          <p class="fg-3 small mb-1">Settings</p>
          <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Danger zone</h1>
          <p class="fg-3 mb-0">Transfer ownership or permanently delete this workspace.</p>
        </header>

        @if (transferred()) {
          <sb-alert>
            <sb-alert-title>Transfer initiated</sb-alert-title>
            <sb-alert-description>
              An ownership invite was sent to {{ transferEmail() }}. You remain owner until they accept.
            </sb-alert-description>
          </sb-alert>
        }

        <section class="border p-4 d-flex flex-column gap-3" style="border-radius: var(--radius)">
          <div>
            <h2 class="h5 mb-1">Transfer ownership</h2>
            <p class="fg-3 small mb-0">
              Move the Owner role to another active admin. You will become an Admin afterward.
            </p>
          </div>
          <sb-dialog>
            <button sbButton sbDialogTrigger type="button" variant="outline" class="align-self-start">
              Transfer workspace
            </button>
            <dialog sbDialogContent>
              <sb-dialog-header>
                <h2 sbDialogTitle>Transfer Northwind</h2>
                <p sbDialogDescription>Enter the email of an existing Admin who should become Owner.</p>
              </sb-dialog-header>
              <sb-field>
                <label sbFieldLabel for="transfer-email">New owner email</label>
                <input
                  sbInput
                  id="transfer-email"
                  type="email"
                  [value]="transferEmail()"
                  (input)="transferEmail.set(valueOf($event))"
                  placeholder="admin@northwind.com"
                  autocomplete="email"
                />
              </sb-field>
              <sb-dialog-footer>
                <button sbButton sbDialogClose type="button" variant="outline">Cancel</button>
                <button
                  sbButton
                  sbDialogClose
                  type="button"
                  [disabled]="!transferEmail().includes('@')"
                  (click)="transferred.set(true)"
                >
                  Send transfer invite
                </button>
              </sb-dialog-footer>
            </dialog>
          </sb-dialog>
        </section>

        <section class="border border-danger p-4 d-flex flex-column gap-3" style="border-radius: var(--radius)">
          <div>
            <h2 class="h5 mb-1">Delete workspace</h2>
            <p class="fg-3 small mb-0">
              Deletes projects, members, invoices, and audit history after a 14-day grace period. This cannot be undone
              after that window.
            </p>
          </div>
          <sb-dialog>
            <button sbButton sbDialogTrigger type="button" variant="destructive" class="align-self-start">
              Delete workspace
            </button>
            <dialog sbDialogContent>
              <sb-dialog-header>
                <h2 sbDialogTitle>Delete Northwind?</h2>
                <p sbDialogDescription>
                  Type the workspace name to confirm. Billing stops at the end of the current period.
                </p>
              </sb-dialog-header>
              <sb-field>
                <label sbFieldLabel for="confirm-name">Workspace name</label>
                <input
                  sbInput
                  id="confirm-name"
                  [value]="confirmName()"
                  (input)="confirmName.set(valueOf($event))"
                  placeholder="Northwind"
                  autocomplete="off"
                />
                <sb-field-description>Enter Northwind exactly.</sb-field-description>
              </sb-field>
              <sb-dialog-footer>
                <button sbButton sbDialogClose type="button" variant="outline">Keep workspace</button>
                <button
                  sbButton
                  sbDialogClose
                  type="button"
                  variant="destructive"
                  [disabled]="confirmName() !== 'Northwind'"
                  (click)="deleted.set(true)"
                >
                  Delete permanently
                </button>
              </sb-dialog-footer>
            </dialog>
          </sb-dialog>
        </section>
      </main>
    }
  `,
})
export class DangerPage {
  protected readonly transferEmail = signal("");
  protected readonly confirmName = signal("");
  protected readonly transferred = signal(false);
  protected readonly deleted = signal(false);

  protected valueOf(event: Event) {
    return (event.target as HTMLInputElement).value;
  }
}
