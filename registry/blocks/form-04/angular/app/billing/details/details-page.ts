import { ChangeDetectionStrategy, Component, signal } from "@angular/core";

import { SbButton } from "@/components/ui/button";
import { SbCardImports } from "@/components/ui/card";
import { SbFieldImports } from "@/components/ui/field";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbInput } from "@/components/ui/input";
import { SbSelectImports } from "@/components/ui/select";
import { SbSwitch } from "@/components/ui/switch";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-details-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbCardImports, SbFieldImports, SbRow, SbCol, SbInput, SbSelectImports, SbSwitch],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto" style="max-width: 36rem">
      <sb-card>
        <sb-card-header>
          <sb-card-title>Billing details</sb-card-title>
          <sb-card-description>Shown on invoices and tax receipts.</sb-card-description>
        </sb-card-header>
        <sb-card-content>
          @if (saved()) {
            <p class="mb-0" role="status">Billing details saved.</p>
          } @else {
            <form class="d-flex flex-column gap-4" (submit)="submit($event)">
              <sb-field orientation="horizontal" class="align-items-center justify-content-between">
                <div>
                  <label sbFieldLabel for="is-company" class="mb-0">Company purchase</label>
                  <sb-field-description class="mb-0">Adds tax ID and company name.</sb-field-description>
                </div>
                <sb-switch inputId="is-company" [(checked)]="company" />
              </sb-field>

              <sb-field-group>
                @if (company()) {
                  <sb-field>
                    <label sbFieldLabel for="company-name">Company name</label>
                    <input sbInput id="company-name" autocomplete="organization" required />
                  </sb-field>
                  <div sbRow [gutter]="3">
                    <div sbCol [span]="12" [md]="6">
                      <sb-field>
                        <label sbFieldLabel>Tax region</label>
                        <sb-select value="ke">
                          <button sbSelectTrigger aria-label="Tax region"><span sbSelectValue placeholder="Region"></span></button>
                          <div sbSelectContent>
                            <button sbSelectItem value="ke">Kenya (VAT)</button>
                            <button sbSelectItem value="eu">European Union (VAT)</button>
                            <button sbSelectItem value="us">United States</button>
                          </div>
                        </sb-select>
                      </sb-field>
                    </div>
                    <div sbCol [span]="12" [md]="6">
                      <sb-field>
                        <label sbFieldLabel for="tax-id">Tax ID / VAT</label>
                        <input sbInput id="tax-id" placeholder="P051234567A" />
                      </sb-field>
                    </div>
                  </div>
                }
                <sb-field>
                  <label sbFieldLabel for="billing-name">Billing name</label>
                  <input sbInput id="billing-name" autocomplete="name" required />
                </sb-field>
                <sb-field>
                  <label sbFieldLabel for="invoice-email">Invoice email</label>
                  <input sbInput id="invoice-email" type="email" autocomplete="email" required />
                  <sb-field-description>PDF invoices go here each month.</sb-field-description>
                </sb-field>
                <sb-field>
                  <label sbFieldLabel for="billing-address">Billing address</label>
                  <input sbInput id="billing-address" autocomplete="street-address" required />
                </sb-field>
              </sb-field-group>

              <button sbButton type="submit" class="align-self-start">Save details</button>
            </form>
          }
        </sb-card-content>
      </sb-card>
    </main>
  `,
})
export class DetailsPage {
  protected readonly company = signal(true);
  protected readonly saved = signal(false);

  protected submit(event: Event) {
    event.preventDefault();
    this.saved.set(true);
  }
}
