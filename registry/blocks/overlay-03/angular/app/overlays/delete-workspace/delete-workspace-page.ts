import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideTrash2 } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbCardImports } from "@/components/ui/card";
import { SbDialogImports } from "@/components/ui/dialog";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";

const WORKSPACE = "acme-prod";

function closeDialog(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  import("bootstrap").then(({ Dialog: BsDialog }) => {
    BsDialog.getOrCreateInstance(el).hide();
  });
}

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-delete-workspace-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideTrash2, SbButton, SbCardImports, SbDialogImports, SbFieldImports, SbInput],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-7 py-9">
      <div class="mx-auto" style="max-width: 40rem">
        <p class="fg-3 small mb-2">Settings · Danger zone</p>
        <h1 class="h3 mb-2" style="letter-spacing: -0.03em">Delete workspace</h1>
        <p class="fg-3 mb-6">This removes every project, member invite, and audit log for this workspace.</p>

        <sb-card class="border-danger">
          <sb-card-header>
            <sb-card-title>acme-prod</sb-card-title>
            <sb-card-description>14 projects · 38 members · created Jan 2024</sb-card-description>
          </sb-card-header>
          <sb-card-content>
            <sb-dialog id="overlay-03-delete">
              <button sbButton variant="destructive" sbDialogTrigger>
                <svg lucideTrash2 [size]="15" aria-hidden="true"></svg>
                Delete workspace
              </button>
              <dialog sbDialogContent style="width: min(100%, 26rem)">
                <sb-dialog-header>
                  <h2 sbDialogTitle>Type the workspace name</h2>
                  <p sbDialogDescription>
                    Deleting <span class="fw-medium">{{ workspace }}</span> cannot be undone. Type the name to enable
                    Delete.
                  </p>
                </sb-dialog-header>
                <sb-field>
                  <label sbFieldLabel for="confirm-name">Workspace name</label>
                  <input
                    sbInput
                    id="confirm-name"
                    [value]="confirm()"
                    (input)="confirm.set(valueOf($event))"
                    autocomplete="off"
                    spellcheck="false"
                    [placeholder]="workspace"
                  />
                  <sb-field-description>Must match exactly, including hyphens.</sb-field-description>
                </sb-field>
                <sb-dialog-footer>
                  <button sbButton sbDialogClose type="button" variant="outline" (click)="confirm.set('')">Cancel</button>
                  <button sbButton type="button" variant="destructive" [disabled]="!matches()" (click)="onDelete()">
                    Delete forever
                  </button>
                </sb-dialog-footer>
              </dialog>
            </sb-dialog>
          </sb-card-content>
        </sb-card>
      </div>
    </main>
  `,
})
export class DeleteWorkspacePage {
  protected readonly workspace = WORKSPACE;
  protected readonly confirm = signal("");
  protected readonly matches = computed(() => this.confirm() === WORKSPACE);

  protected valueOf(event: Event) {
    return (event.target as HTMLInputElement).value;
  }

  protected onDelete() {
    if (!this.matches()) return;
    this.confirm.set("");
    closeDialog("overlay-03-delete");
  }
}
