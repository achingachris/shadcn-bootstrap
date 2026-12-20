import { ChangeDetectionStrategy, Component, signal, type WritableSignal } from "@angular/core";
import { LucideGlobe2 } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbNativeSelectImports } from "@/components/ui/native-select";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-locale-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideGlobe2, SbButton, SbFieldImports, SbNativeSelectImports],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto" style="max-width: 36rem">
      <header class="mb-5 border-bottom pb-4">
        <p class="fg-3 small mb-1 d-inline-flex align-items-center gap-2">
          <svg lucideGlobe2 [size]="14" aria-hidden="true"></svg>
          Locale
        </p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Region, language, currency</h1>
        <p class="fg-3 mb-0">Prices, formats, and copy follow these three choices.</p>
      </header>

      <form class="d-flex flex-column gap-4" (submit)="save($event)">
        <sb-field-group>
          <sb-field>
            <label sbFieldLabel for="locale-region">Region</label>
            <select sbNativeSelect id="locale-region" [value]="region()" (change)="pick(region, $event)">
              <option sbNativeSelectOption value="ke">Kenya</option>
              <option sbNativeSelectOption value="ng">Nigeria</option>
              <option sbNativeSelectOption value="za">South Africa</option>
              <option sbNativeSelectOption value="gb">United Kingdom</option>
              <option sbNativeSelectOption value="us">United States</option>
            </select>
            <sb-field-description>Controls tax rules and shipping defaults.</sb-field-description>
          </sb-field>
          <sb-field>
            <label sbFieldLabel for="locale-language">Language</label>
            <select sbNativeSelect id="locale-language" [value]="language()" (change)="pick(language, $event)">
              <option sbNativeSelectOption value="en">English</option>
              <option sbNativeSelectOption value="sw">Swahili</option>
              <option sbNativeSelectOption value="fr">French</option>
              <option sbNativeSelectOption value="pt">Portuguese</option>
            </select>
          </sb-field>
          <sb-field>
            <label sbFieldLabel for="locale-currency">Currency</label>
            <select sbNativeSelect id="locale-currency" [value]="currency()" (change)="pick(currency, $event)">
              <option sbNativeSelectOption value="kes">KES · Kenyan shilling</option>
              <option sbNativeSelectOption value="ngn">NGN · Nigerian naira</option>
              <option sbNativeSelectOption value="zar">ZAR · South African rand</option>
              <option sbNativeSelectOption value="gbp">GBP · Pound sterling</option>
              <option sbNativeSelectOption value="usd">USD · US dollar</option>
            </select>
          </sb-field>
        </sb-field-group>

        <div class="d-flex align-items-center gap-3">
          <button sbButton type="submit">Save preferences</button>
          @if (saved()) {
            <span class="fg-3 small" role="status">
              Saved · {{ region().toUpperCase() }} / {{ language() }} / {{ currency().toUpperCase() }}
            </span>
          }
        </div>
      </form>
    </main>
  `,
})
export class LocalePage {
  protected readonly region = signal("ke");
  protected readonly language = signal("en");
  protected readonly currency = signal("kes");
  protected readonly saved = signal(false);

  protected pick(field: WritableSignal<string>, event: Event) {
    field.set((event.target as HTMLSelectElement).value);
    this.saved.set(false);
  }

  protected save(event: Event) {
    event.preventDefault();
    this.saved.set(true);
  }
}
