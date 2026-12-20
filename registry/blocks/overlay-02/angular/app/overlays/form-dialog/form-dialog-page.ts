import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucidePlus } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbDialogImports } from "@/components/ui/dialog";
import { SbFieldImports } from "@/components/ui/field";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbInput } from "@/components/ui/input";
import { SbTextarea } from "@/components/ui/textarea";

const tasks = [
  ["Ship invoice export", "Amina O.", "In review"],
  ["Fix timezone on reports", "Samir R.", "Todo"],
  ["Update onboarding copy", "Leila K.", "Done"],
];

function closeDialog(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  import("bootstrap").then(({ Dialog: BsDialog }) => {
    BsDialog.getOrCreateInstance(el).hide();
  });
}

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-form-dialog-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucidePlus, SbButton, SbDialogImports, SbFieldImports, SbRow, SbCol, SbInput, SbTextarea],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-7 py-9">
      <div class="mx-auto" style="max-width: 48rem">
        <div class="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-6">
          <div>
            <p class="fg-3 small mb-2">Board · Sprint 14</p>
            <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Tasks</h1>
          </div>

          <sb-dialog id="overlay-02-task">
            <button sbButton sbDialogTrigger>
              <svg lucidePlus [size]="15" aria-hidden="true"></svg>
              New task
            </button>
            <dialog sbDialogContent style="width: min(100%, 28rem)">
              <sb-dialog-header>
                <h2 sbDialogTitle>New task</h2>
                <p sbDialogDescription>Required fields must be filled before this dialog closes.</p>
              </sb-dialog-header>
              <form class="d-flex flex-column gap-4" (submit)="onSubmit($event)" novalidate>
                <sb-field-group>
                  <sb-field>
                    <label sbFieldLabel for="task-title">Title</label>
                    <input
                      sbInput
                      id="task-title"
                      [value]="title()"
                      (input)="title.set(valueOf($event))"
                      [attr.aria-invalid]="errors().title ? true : null"
                      placeholder="What needs doing"
                    />
                    @if (errors().title) {
                      <sb-field-error>{{ errors().title }}</sb-field-error>
                    }
                  </sb-field>
                  <sb-field>
                    <label sbFieldLabel for="task-owner">Owner</label>
                    <input
                      sbInput
                      id="task-owner"
                      [value]="owner()"
                      (input)="owner.set(valueOf($event))"
                      [attr.aria-invalid]="errors().owner ? true : null"
                      placeholder="Teammate name"
                    />
                    @if (errors().owner) {
                      <sb-field-error>{{ errors().owner }}</sb-field-error>
                    }
                  </sb-field>
                  <sb-field>
                    <label sbFieldLabel for="task-notes">Notes</label>
                    <textarea
                      sbTextarea
                      id="task-notes"
                      rows="3"
                      [value]="notes()"
                      (input)="notes.set(valueOf($event))"
                    ></textarea>
                  </sb-field>
                </sb-field-group>
                <sb-dialog-footer>
                  <button sbButton sbDialogClose type="button" variant="outline">Cancel</button>
                  <button sbButton type="submit">Create task</button>
                </sb-dialog-footer>
              </form>
            </dialog>
          </sb-dialog>
        </div>

        @if (created()) {
          <p class="small mb-4 border-start border-3 ps-3" style="border-color: var(--foreground)">
            Created <span class="fw-medium">{{ created() }}</span>. It appears at the top of the list after refresh.
          </p>
        }

        <ul class="list-unstyled mb-0 border-top">
          @for (task of tasks; track task[0]) {
            <li class="border-bottom py-4">
              <div sbRow class="align-items-center" [gutter]="3">
                <div sbCol [span]="12" [md]="6">
                  <p class="mb-0 fw-medium">{{ task[0] }}</p>
                </div>
                <div sbCol [span]="6" [md]="3">
                  <p class="fg-3 small mb-0">{{ task[1] }}</p>
                </div>
                <div sbCol [span]="6" [md]="3">
                  <p class="small mb-0 md:text-end">{{ task[2] }}</p>
                </div>
              </div>
            </li>
          }
        </ul>
      </div>
    </main>
  `,
})
export class FormDialogPage {
  protected readonly tasks = tasks;
  protected readonly title = signal("");
  protected readonly owner = signal("");
  protected readonly notes = signal("");
  protected readonly errors = signal<{ title?: string; owner?: string }>({});
  protected readonly created = signal<string | null>(null);

  protected valueOf(event: Event) {
    return (event.target as HTMLInputElement | HTMLTextAreaElement).value;
  }

  private validate() {
    const next: { title?: string; owner?: string } = {};
    if (!this.title().trim()) next.title = "Add a task title.";
    if (!this.owner().trim()) next.owner = "Name an owner.";
    this.errors.set(next);
    return Object.keys(next).length === 0;
  }

  protected onSubmit(event: Event) {
    event.preventDefault();
    if (!this.validate()) return;
    this.created.set(this.title().trim());
    this.title.set("");
    this.owner.set("");
    this.notes.set("");
    this.errors.set({});
    closeDialog("overlay-02-task");
  }
}
