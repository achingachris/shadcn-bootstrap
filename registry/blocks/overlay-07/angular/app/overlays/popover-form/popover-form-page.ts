import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideTag } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";
import { SbPopoverImports } from "@/components/ui/popover";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-popover-form-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideTag, SbButton, SbFieldImports, SbInput, SbPopoverImports],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-7 py-9">
      <div class="mx-auto" style="max-width: 28rem">
        <p class="fg-3 small mb-2">Board · Card</p>
        <article class="border rounded-3 p-5">
          <h1 class="h5 mb-2" style="letter-spacing: -0.02em">Export invoices as CSV</h1>
          <p class="fg-3 small mb-4">Assigned to Amina · Due Friday</p>

          <div class="d-flex flex-wrap align-items-center gap-2 mb-4">
            @for (label of labels(); track label) {
              <span class="border rounded-pill px-3 py-1 small">{{ label }}</span>
            }
            <sb-popover id="overlay-07-label">
              <button sbButton size="sm" variant="outline" sbPopoverTrigger>
                <svg lucideTag [size]="14" aria-hidden="true"></svg>
                Add label
              </button>
              <sb-popover-content side="bottom" align="start" style="width: 16rem">
                <sb-popover-header>
                  <sb-popover-title>New label</sb-popover-title>
                  <sb-popover-description>Shown on the card and in filters.</sb-popover-description>
                </sb-popover-header>
                <form class="d-flex flex-column gap-3" (submit)="addLabel($event)">
                  <sb-field>
                    <label sbFieldLabel for="label-name">Label name</label>
                    <input
                      sbInput
                      id="label-name"
                      [value]="value()"
                      (input)="value.set(valueOf($event))"
                      placeholder="Priority"
                      autocomplete="off"
                    />
                  </sb-field>
                  <button sbButton type="submit" size="sm" class="align-self-start">Add label</button>
                </form>
              </sb-popover-content>
            </sb-popover>
          </div>

          <p class="small mb-0 border-top pt-4">
            Description stays on the card. Use the popover when you only need a quick field.
          </p>
        </article>
      </div>
    </main>
  `,
})
export class PopoverFormPage {
  protected readonly labels = signal(["Billing", "Q1"]);
  protected readonly value = signal("");

  protected valueOf(event: Event) {
    return (event.target as HTMLInputElement).value;
  }

  protected addLabel(event: Event) {
    event.preventDefault();
    const next = this.value().trim();
    if (!next || this.labels().includes(next)) return;
    this.labels.update((current) => [...current, next]);
    this.value.set("");
    const popover = document.getElementById("overlay-07-label");
    if (popover && "hidePopover" in popover) popover.hidePopover();
  }
}
