import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbCheckbox } from "@/components/ui/checkbox";
import { SbFieldImports } from "@/components/ui/field";
import { SbLabel } from "@/components/ui/label";
import { SbNativeSelectImports } from "@/components/ui/native-select";
import { SbRadioGroupImports } from "@/components/ui/radio-group";
import { SbTextarea } from "@/components/ui/textarea";

const items = [
  { id: "1", name: "Linen overshirt", meta: "Sand · M" },
  { id: "2", name: "Canvas tote", meta: "Natural" },
];

// The radios are native, so they share a name and follow the method signal through [checked] and (change).
// Route it as { path: "account/orders/:id/return", component: ReturnPage } (Next.js's app/account/orders/[id]/return).
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-return-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbCheckbox, SbFieldImports, SbLabel, SbNativeSelectImports, SbRadioGroupImports, SbTextarea],
  host: { class: "d-contents" },
  template: `
    @if (submitted()) {
      <main class="p-4 md:p-7 mx-auto" style="max-width: 32rem">
        <div class="border-top pt-4 d-flex flex-column gap-3">
          <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Return requested</h1>
          <p class="fg-3 mb-0">Print the label in your email and drop the parcel at any DHL point.</p>
          <button sbButton type="button" variant="outline" class="align-self-start" (click)="submitted.set(false)">
            Edit request
          </button>
        </div>
      </main>
    } @else {
      <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 32rem">
        <header class="border-bottom pb-4">
          <p class="fg-3 small mb-1">Order ACM-48291</p>
          <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Return or refund</h1>
        </header>

        <form class="d-flex flex-column gap-4" (submit)="onSubmit($event)">
          <fieldset class="border-0 p-0 m-0 d-flex flex-column gap-2">
            <legend class="h6 mb-2">Items to return</legend>
            @for (item of items; track item.id) {
              <div class="d-flex align-items-center gap-2 border p-3">
                <input
                  type="checkbox"
                  sbCheckbox
                  [id]="'return-' + item.id"
                  [checked]="selected().includes(item.id)"
                  (change)="toggle(item.id)"
                />
                <label sbLabel [attr.for]="'return-' + item.id" class="flex-grow-1">
                  <span class="d-block fw-medium">{{ item.name }}</span>
                  <span class="fg-3 small">{{ item.meta }}</span>
                </label>
              </div>
            }
            @if (selected().length === 0) {
              <sb-field-description class="fg-danger">Select at least one item.</sb-field-description>
            }
          </fieldset>

          <sb-field>
            <label sbFieldLabel for="return-reason">Reason</label>
            <select sbNativeSelect id="return-reason" required>
              <option sbNativeSelectOption value="fit" selected>Does not fit</option>
              <option sbNativeSelectOption value="quality">Quality issue</option>
              <option sbNativeSelectOption value="wrong">Wrong item sent</option>
              <option sbNativeSelectOption value="other">Other</option>
            </select>
          </sb-field>

          <sb-field>
            <label sbFieldLabel for="return-notes">Notes</label>
            <textarea sbTextarea id="return-notes" rows="3" placeholder="Optional details for the warehouse team"></textarea>
          </sb-field>

          <div>
            <p class="h6 mb-2">Resolution</p>
            <div sbRadioGroup class="d-flex flex-column gap-2">
              @for (option of methods; track option.value) {
                <div class="radio-group-item">
                  <input
                    type="radio"
                    sbRadioGroupItem
                    name="resolution"
                    [value]="option.value"
                    [id]="'method-' + option.value"
                    [checked]="method() === option.value"
                    (change)="method.set(option.value)"
                  />
                  <label sbLabel [attr.for]="'method-' + option.value">{{ option.label }}</label>
                </div>
              }
            </div>
          </div>

          <button sbButton type="submit" [disabled]="selected().length === 0" class="align-self-start">Submit return</button>
        </form>
      </main>
    }
  `,
})
export class ReturnPage {
  protected readonly items = items;
  protected readonly methods = [
    { value: "refund", label: "Refund to original payment" },
    { value: "exchange", label: "Exchange for another size" },
    { value: "store", label: "Store credit" },
  ];
  protected readonly selected = signal<string[]>(["1"]);
  protected readonly method = signal("refund");
  protected readonly submitted = signal(false);

  protected toggle(id: string) {
    this.selected.update((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  protected onSubmit(event: Event) {
    event.preventDefault();
    if (this.selected().length === 0) return;
    this.submitted.set(true);
  }
}
