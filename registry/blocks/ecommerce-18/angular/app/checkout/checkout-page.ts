import { ChangeDetectionStrategy, Component, signal } from "@angular/core";

import { SbButton } from "@/components/ui/button";
import { SbCheckbox } from "@/components/ui/checkbox";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";
import { SbLabel } from "@/components/ui/label";
import { SbNativeSelectImports } from "@/components/ui/native-select";
import { SbSeparator } from "@/components/ui/separator";

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

const subtotal = 170;
const shipping = 12;
const tax = 13.6;
const total = subtotal + shipping + tax;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-checkout-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbCheckbox, SbRow, SbCol, SbFieldImports, SbInput, SbLabel, SbNativeSelectImports, SbSeparator],
  host: { class: "d-contents" },
  template: `
    @if (placed()) {
      <main class="p-4 md:p-7 mx-auto" style="max-width: 32rem">
        <div class="border-top pt-4 d-flex flex-column gap-3">
          <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Order placed</h1>
          <p class="fg-3 mb-0">A confirmation is on its way to your email.</p>
          <button sbButton type="button" variant="outline" class="align-self-start" (click)="placed.set(false)">
            Edit checkout
          </button>
        </div>
      </main>
    } @else {
      <main class="p-4 md:p-7 mx-auto" style="max-width: 72rem">
        <header class="border-bottom pb-4 mb-5">
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Checkout</h1>
        </header>

        <div sbRow [gutter]="6">
          <div sbCol [span]="12" [lg]="7">
            <form class="d-flex flex-column gap-5" (submit)="$event.preventDefault(); placed.set(true)">
              <section class="d-flex flex-column gap-3">
                <h2 class="h5 mb-0">Contact</h2>
                <sb-field>
                  <label sbFieldLabel for="email">Email</label>
                  <input sbInput id="email" type="email" required autocomplete="email" />
                </sb-field>
              </section>

              <section class="d-flex flex-column gap-3">
                <h2 class="h5 mb-0">Shipping</h2>
                <sb-field-group>
                  <div sbRow [cols]="{ base: 1, md: 2 }" [gutter]="3">
                    <div sbCol>
                      <sb-field>
                        <label sbFieldLabel for="first">First name</label>
                        <input sbInput id="first" required autocomplete="given-name" />
                      </sb-field>
                    </div>
                    <div sbCol>
                      <sb-field>
                        <label sbFieldLabel for="last">Last name</label>
                        <input sbInput id="last" required autocomplete="family-name" />
                      </sb-field>
                    </div>
                  </div>
                  <sb-field>
                    <label sbFieldLabel for="address">Address</label>
                    <input sbInput id="address" required autocomplete="street-address" />
                  </sb-field>
                  <div sbRow [cols]="{ base: 1, md: 3 }" [gutter]="3">
                    <div sbCol>
                      <sb-field>
                        <label sbFieldLabel for="city">City</label>
                        <input sbInput id="city" required autocomplete="address-level2" />
                      </sb-field>
                    </div>
                    <div sbCol>
                      <sb-field>
                        <label sbFieldLabel for="region">State</label>
                        <!-- Uncontrolled, like React's defaultValue="CA": the selected option sets the starting value. -->
                        <select sbNativeSelect id="region" required autocomplete="address-level1">
                          <option sbNativeSelectOption value="CA" selected>California</option>
                          <option sbNativeSelectOption value="NY">New York</option>
                          <option sbNativeSelectOption value="TX">Texas</option>
                        </select>
                      </sb-field>
                    </div>
                    <div sbCol>
                      <sb-field>
                        <label sbFieldLabel for="postal">ZIP</label>
                        <input sbInput id="postal" required autocomplete="postal-code" />
                      </sb-field>
                    </div>
                  </div>
                </sb-field-group>
              </section>

              <section class="d-flex flex-column gap-3">
                <h2 class="h5 mb-0">Payment</h2>
                <sb-field-group>
                  <sb-field>
                    <label sbFieldLabel for="card">Card number</label>
                    <input
                      sbInput
                      id="card"
                      inputmode="numeric"
                      autocomplete="cc-number"
                      required
                      placeholder="4242 4242 4242 4242"
                    />
                  </sb-field>
                  <div sbRow [cols]="2" [gutter]="3">
                    <div sbCol>
                      <sb-field>
                        <label sbFieldLabel for="exp">Expiry</label>
                        <input sbInput id="exp" autocomplete="cc-exp" required placeholder="MM/YY" />
                      </sb-field>
                    </div>
                    <div sbCol>
                      <sb-field>
                        <label sbFieldLabel for="cvc">CVC</label>
                        <input sbInput id="cvc" autocomplete="cc-csc" required placeholder="123" />
                      </sb-field>
                    </div>
                  </div>
                </sb-field-group>
                <div class="d-flex align-items-center gap-2">
                  <input
                    type="checkbox"
                    sbCheckbox
                    id="billing-same"
                    [checked]="sameAsShipping()"
                    (change)="sameAsShipping.set(checkedOf($event))"
                  />
                  <label sbLabel for="billing-same">Billing address matches shipping</label>
                </div>
              </section>

              <button sbButton type="submit" class="align-self-start">Pay {{ formatPrice(total) }}</button>
            </form>
          </div>
          <div sbCol [span]="12" [lg]="5">
            <aside class="border p-4 d-flex flex-column gap-3 lg:sticky-top" style="top: 1.5rem">
              <h2 class="h6 mb-0">Summary</h2>
              <div class="d-flex justify-content-between" style="font-variant-numeric: tabular-nums">
                <span class="fg-3">Subtotal</span>
                <span>{{ formatPrice(subtotal) }}</span>
              </div>
              <div class="d-flex justify-content-between" style="font-variant-numeric: tabular-nums">
                <span class="fg-3">Shipping</span>
                <span>{{ formatPrice(shipping) }}</span>
              </div>
              <div class="d-flex justify-content-between" style="font-variant-numeric: tabular-nums">
                <span class="fg-3">Tax</span>
                <span>{{ formatPrice(tax) }}</span>
              </div>
              <sb-separator />
              <div class="d-flex justify-content-between fw-medium" style="font-variant-numeric: tabular-nums">
                <span>Total</span>
                <span>{{ formatPrice(total) }}</span>
              </div>
            </aside>
          </div>
        </div>
      </main>
    }
  `,
})
export class CheckoutPage {
  protected readonly placed = signal(false);
  protected readonly sameAsShipping = signal(true);
  protected readonly subtotal = subtotal;
  protected readonly shipping = shipping;
  protected readonly tax = tax;
  protected readonly total = total;
  protected readonly formatPrice = formatPrice;

  protected checkedOf(event: Event) {
    return (event.target as HTMLInputElement).checked;
  }
}
