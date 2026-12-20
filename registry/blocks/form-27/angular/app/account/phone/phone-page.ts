import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";

import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";
import { SbInputGroupImports } from "@/components/ui/input-group";
import { SbSelectImports } from "@/components/ui/select";

const countries = [
  { id: "KE", dial: "+254", mask: "xxx xxx xxx", example: "712 345 678" },
  { id: "US", dial: "+1", mask: "(xxx) xxx-xxxx", example: "(415) 555-0132" },
  { id: "GB", dial: "+44", mask: "xxxx xxx xxx", example: "7911 123 456" },
  { id: "NG", dial: "+234", mask: "xxx xxx xxxx", example: "803 123 4567" },
];

function formatNational(digits: string, mask: string) {
  let index = 0;
  let out = "";
  for (const char of mask) {
    if (char === "x") {
      if (index >= digits.length) break;
      out += digits[index++];
    } else if (index < digits.length) {
      out += char;
    }
  }
  return out;
}

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-phone-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbFieldImports, SbInput, SbInputGroupImports, SbSelectImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 28rem">
      <header>
        <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Phone number</h1>
        <p class="fg-3 mb-0">Country code first, then a formatted national number.</p>
      </header>

      <form class="d-flex flex-column gap-4" (submit)="save($event)">
        <sb-field>
          <label sbFieldLabel for="phone">Mobile</label>
          <sb-input-group>
            <sb-input-group-addon class="p-0 border-0">
              <sb-select [value]="countryId()" (valueChange)="setCountry($event)">
                <button sbSelectTrigger aria-label="Country code" class="border-0 rounded-0">
                  <span sbSelectValue></span>
                </button>
                <div sbSelectContent>
                  @for (item of countries; track item.id) {
                    <button sbSelectItem [value]="item.id">{{ item.id }} {{ item.dial }}</button>
                  }
                </div>
              </sb-select>
            </sb-input-group-addon>
            <input
              sbInput
              id="phone"
              inputmode="tel"
              autocomplete="tel-national"
              [placeholder]="country().example"
              [value]="display()"
              (input)="setPhone($event)"
              required
            />
          </sb-input-group>
          <sb-field-description>Stored as E.164: {{ e164() || "not set yet" }}</sb-field-description>
        </sb-field>

        <button sbButton type="submit" class="align-self-start" [disabled]="digits().length < 7">Save phone</button>
      </form>

      @if (saved()) {
        <p class="small mb-0" role="status">Saved {{ e164() }}.</p>
      }
    </main>
  `,
})
export class PhonePage {
  protected readonly countries = countries;
  protected readonly countryId = signal("KE");
  protected readonly digits = signal("");
  protected readonly saved = signal(false);

  protected readonly country = computed(() => countries.find((item) => item.id === this.countryId()) ?? countries[0]);
  protected readonly display = computed(() => formatNational(this.digits(), this.country().mask));
  protected readonly e164 = computed(() => (this.digits() ? `${this.country().dial}${this.digits()}` : ""));

  protected setCountry(value: string | undefined) {
    if (value === undefined) return;
    this.countryId.set(value);
    this.digits.set("");
    this.saved.set(false);
  }

  protected setPhone(event: Event) {
    const el = event.target as HTMLInputElement;
    this.digits.set(el.value.replace(/\D/g, "").slice(0, this.country().mask.split("x").length - 1));
    this.saved.set(false);
    // The field is controlled, as in React: it always shows the formatted number. When a keystroke
    // leaves the digits as they were (a letter, say), the binding doesn't change, so put the text back here.
    if (el.value !== this.display()) el.value = this.display();
  }

  protected save(event: Event) {
    event.preventDefault();
    if (this.digits().length >= 7) this.saved.set(true);
  }
}
