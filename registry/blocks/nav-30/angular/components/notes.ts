import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideFileText, LucidePlus, LucideUserPlus } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbDropdownMenuImports } from "@/components/ui/dropdown-menu";

const starters = ["Ship the navbar", "Review the sidebar"];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-notes",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbDropdownMenuImports, LucideFileText, LucidePlus, LucideUserPlus],
  host: { class: "d-contents" },
  template: `
    <div class="d-flex min-vh-100 flex-column gap-4 p-7">
      <div>
        <h1 class="h3 mb-2">Notes</h1>
        <p class="fg-3 mb-0" style="max-width: 36rem">
          The button stays at the corner. It opens the things you can create from here.
        </p>
      </div>
      <ul class="list-unstyled d-grid gap-2 mb-0" style="max-width: 28rem">
        @for (note of notes(); track $index) {
          <li class="rounded-6 border px-4 py-3">{{ note }}</li>
        }
      </ul>
      <div class="position-fixed end-0 bottom-0 m-4 z-3">
        <sb-dropdown-menu>
          <button
            type="button"
            sbButton
            size="icon-lg"
            class="rounded-circle shadow-sm"
            sbDropdownMenuTrigger
            data-bs-placement="top-end"
            data-bs-offset="0,8"
            aria-label="Create"
          >
            <svg lucidePlus></svg>
          </button>
          <sb-dropdown-menu-content>
            <button type="button" sbDropdownMenuItem (click)="add('New note')">
              <svg lucideFileText></svg>
              New note
            </button>
            <button type="button" sbDropdownMenuItem (click)="add('Invite a teammate')">
              <svg lucideUserPlus></svg>
              Invite a teammate
            </button>
          </sb-dropdown-menu-content>
        </sb-dropdown-menu>
      </div>
    </div>
  `,
})
export class Notes {
  protected readonly notes = signal(starters);

  protected add(title: string) {
    this.notes.update((current) => [title, ...current]);
  }
}
