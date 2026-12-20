import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideMapPin } from "@lucide/angular";

import { SbButton } from "@/components/ui/button";
import { SbCardImports } from "@/components/ui/card";
import { SbFieldImports } from "@/components/ui/field";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbInput } from "@/components/ui/input";
import { SbRadioGroupImports } from "@/components/ui/radio-group";
import { SbSelectImports } from "@/components/ui/select";

const saved = [
  {
    id: "home",
    label: "Home",
    line: "14 Moi Avenue, Mombasa 80100, Kenya",
  },
  {
    id: "office",
    label: "Office",
    line: "2nd Floor, Westlands Square, Nairobi 00100, Kenya",
  },
];

// The radios are native, so they share a name and follow the mode signal through [checked] and (change).
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-address-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideMapPin, SbButton, SbCardImports, SbFieldImports, SbRow, SbCol, SbInput, SbRadioGroupImports, SbSelectImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 40rem">
      <header>
        <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Shipping address</h1>
        <p class="fg-3 mb-0">Use a saved address or enter a new one.</p>
      </header>

      <div sbRadioGroup class="d-flex flex-column gap-2">
        <label class="d-flex align-items-start gap-3 border p-3 mb-0" style="border-radius: var(--radius); cursor: pointer">
          <input
            type="radio"
            sbRadioGroupItem
            name="addr-mode"
            value="saved"
            id="addr-saved"
            class="mt-1"
            [checked]="mode() === 'saved'"
            (change)="mode.set('saved')"
          />
          <span>
            <span class="d-block fw-medium">Saved addresses</span>
            <span class="small fg-3">Pick one you have used before.</span>
          </span>
        </label>
        <label class="d-flex align-items-start gap-3 border p-3 mb-0" style="border-radius: var(--radius); cursor: pointer">
          <input
            type="radio"
            sbRadioGroupItem
            name="addr-mode"
            value="new"
            id="addr-new"
            class="mt-1"
            [checked]="mode() === 'new'"
            (change)="mode.set('new')"
          />
          <span>
            <span class="d-block fw-medium">New address</span>
            <span class="small fg-3">Fields adjust to the country you pick.</span>
          </span>
        </label>
      </div>

      @if (mode() === "saved") {
        <div class="d-flex flex-column gap-2">
          @for (address of saved; track address.id) {
            <button
              type="button"
              class="text-start border p-3 bg-transparent"
              [class.border-2]="selected() === address.id"
              style="border-radius: var(--radius); cursor: pointer"
              [attr.aria-pressed]="selected() === address.id"
              (click)="selected.set(address.id)"
            >
              <span class="d-flex align-items-center gap-2 fw-medium mb-1">
                <svg lucideMapPin [size]="14" aria-hidden="true"></svg>
                {{ address.label }}
              </span>
              <span class="small fg-3">{{ address.line }}</span>
            </button>
          }
          <button sbButton type="button" class="align-self-start">Deliver here</button>
        </div>
      } @else {
        <sb-card>
          <sb-card-header>
            <sb-card-title>New address</sb-card-title>
            <sb-card-description>State and postal labels follow the country.</sb-card-description>
          </sb-card-header>
          <sb-card-content>
            <form class="d-flex flex-column gap-4" (submit)="$event.preventDefault()">
              <sb-field-group>
                <sb-field>
                  <label sbFieldLabel for="full-name">Full name</label>
                  <input sbInput id="full-name" autocomplete="name" required />
                </sb-field>
                <sb-field>
                  <label sbFieldLabel>Country</label>
                  <sb-select [(value)]="country">
                    <button sbSelectTrigger aria-label="Country"><span sbSelectValue placeholder="Select country"></span></button>
                    <div sbSelectContent>
                      <button sbSelectItem value="KE">Kenya</button>
                      <button sbSelectItem value="US">United States</button>
                      <button sbSelectItem value="GB">United Kingdom</button>
                      <button sbSelectItem value="CA">Canada</button>
                    </div>
                  </sb-select>
                </sb-field>
                <sb-field>
                  <label sbFieldLabel for="line1">Address line 1</label>
                  <input sbInput id="line1" autocomplete="address-line1" required />
                </sb-field>
                <sb-field>
                  <label sbFieldLabel for="line2">Address line 2</label>
                  <input sbInput id="line2" autocomplete="address-line2" placeholder="Apartment, suite, floor" />
                </sb-field>
                <div sbRow [gutter]="3">
                  <div sbCol [span]="12" [md]="showState() ? 4 : 6">
                    <sb-field>
                      <label sbFieldLabel for="city">City</label>
                      <input sbInput id="city" autocomplete="address-level2" required />
                    </sb-field>
                  </div>
                  @if (showState()) {
                    <div sbCol [span]="12" [md]="4">
                      <sb-field>
                        <label sbFieldLabel for="state">State</label>
                        <input sbInput id="state" autocomplete="address-level1" required />
                      </sb-field>
                    </div>
                  }
                  <div sbCol [span]="12" [md]="showState() ? 4 : 6">
                    <sb-field>
                      <label sbFieldLabel for="postal">{{ postalLabel() }}</label>
                      <input sbInput id="postal" autocomplete="postal-code" required />
                    </sb-field>
                  </div>
                </div>
              </sb-field-group>
              <button sbButton type="submit" class="align-self-start">Save and continue</button>
            </form>
          </sb-card-content>
        </sb-card>
      }
    </main>
  `,
})
export class AddressPage {
  protected readonly saved = saved;
  protected readonly mode = signal<"saved" | "new">("saved");
  protected readonly selected = signal("home");
  protected readonly country = signal<string | undefined>("KE");

  protected readonly showState = computed(() => this.country() === "US" || this.country() === "CA");
  protected readonly postalLabel = computed(() =>
    this.country() === "US" ? "ZIP code" : this.country() === "GB" ? "Postcode" : "Postal code",
  );
}
