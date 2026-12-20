import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Injector,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from "@angular/core";
import { LucidePlus, LucideUserRound } from "@lucide/angular";

import { SbAvatarImports } from "@/components/ui/avatar";
import { SbButton } from "@/components/ui/button";
import { SbComboboxImports } from "@/components/ui/combobox";
import { SbFieldImports } from "@/components/ui/field";

const people = {
  Engineering: [
    { id: "ada", name: "Ada Okello", initials: "AO" },
    { id: "ben", name: "Ben Mwangi", initials: "BM" },
  ],
  Design: [
    { id: "cira", name: "Cira Wanjiru", initials: "CW" },
    { id: "dev", name: "Dev Patel", initials: "DP" },
  ],
};

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-assign-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucidePlus,
    LucideUserRound,
    SbAvatarImports,
    SbButton,
    SbComboboxImports,
    SbFieldImports,
  ],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 28rem">
      <header>
        <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Assign owner</h1>
        <p class="fg-3 mb-0">Search people by team, or create a guest.</p>
      </header>

      <sb-field>
        <label sbFieldLabel>Owner</label>
        <sb-combobox [(value)]="value">
          <button sbComboboxTrigger class="w-100 justify-content-between">
            <span sbSelectValue placeholder="Select a person"></span>
          </button>
          <div sbComboboxContent>
            <sb-combobox-input placeholder="Search people" />
            <div sbComboboxEmpty>No people found.</div>
            <div sbComboboxList>
              @for (entry of groups; track entry[0]) {
                <div sbSelectGroup>
                  <div sbSelectLabel>{{ entry[0] }}</div>
                  @for (person of entry[1]; track person.id) {
                    <button sbSelectItem [value]="person.id">
                      <span class="d-inline-flex align-items-center gap-2">
                        <sb-avatar style="width: 1.5rem; height: 1.5rem">
                          <img sbAvatarImage src="/placeholder.svg" alt="" />
                          <sb-avatar-fallback class="small">{{ person.initials }}</sb-avatar-fallback>
                        </sb-avatar>
                        {{ person.name }}
                      </span>
                    </button>
                  }
                </div>
              }
              @if (created(); as guest) {
                <div sbSelectGroup>
                  <div sbSelectLabel>Guests</div>
                  <button sbSelectItem value="guest">
                    <span class="d-inline-flex align-items-center gap-2">
                      <svg lucideUserRound [size]="14" aria-hidden="true"></svg>
                      {{ guest }}
                    </span>
                  </button>
                </div>
              }
            </div>
          </div>
        </sb-combobox>
      </sb-field>

      @if (creating()) {
        <form class="d-flex flex-wrap gap-2" (submit)="addGuest($event)">
          <input
            #guestInput
            class="form-control"
            aria-label="Guest name"
            placeholder="Guest name"
            [value]="guestName()"
            (input)="guestName.set(guestInput.value)"
          />
          <button sbButton type="submit">Add</button>
          <button sbButton type="button" variant="outline" (click)="creating.set(false)">Cancel</button>
        </form>
      } @else {
        <button sbButton type="button" variant="outline" class="align-self-start" (click)="startCreating()">
          <svg lucidePlus [size]="14" aria-hidden="true"></svg>
          Create guest
        </button>
      }

      <p class="small fg-3 mb-0" role="status">
        Selected value: <span class="fw-medium">{{ value() }}</span>
      </p>
    </main>
  `,
})
export class AssignPage {
  protected readonly groups = Object.entries(people);
  protected readonly value = signal<string | undefined>("cira");
  protected readonly created = signal<string | null>(null);
  protected readonly creating = signal(false);
  protected readonly guestName = signal("");

  private readonly injector = inject(Injector);
  private readonly guestInput = viewChild<ElementRef<HTMLInputElement>>("guestInput");

  protected startCreating() {
    this.creating.set(true);
    // Focus the guest field once it has rendered, like React's autoFocus.
    afterNextRender(() => this.guestInput()?.nativeElement.focus(), { injector: this.injector });
  }

  protected addGuest(event: Event) {
    event.preventDefault();
    const name = this.guestName().trim();
    if (!name) return;
    this.created.set(name);
    this.value.set("guest");
    this.creating.set(false);
    this.guestName.set("");
  }
}
