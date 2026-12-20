import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";
import { SbLabel } from "@/components/ui/label";
import { SbRadioGroupImports } from "@/components/ui/radio-group";

const methods = [
  { id: "card", title: "Card", detail: "Visa, Mastercard, Amex" },
  { id: "paypal", title: "PayPal", detail: "Pay with your PayPal balance" },
  { id: "mpesa", title: "M-Pesa", detail: "Mobile money in Kenya" },
] as const;

type PaymentMethod = (typeof methods)[number]["id"];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-payment-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbFieldImports, SbInput, SbLabel, SbRadioGroupImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 32rem">
      <header class="border-bottom pb-4">
        <p class="fg-3 small mb-1">Checkout</p>
        <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Payment</h1>
      </header>

      <div sbRadioGroup aria-label="Payment method" class="d-flex flex-column gap-2">
        @for (item of methods; track item.id) {
          <label
            [attr.for]="'pay-' + item.id"
            class="border p-3 d-flex align-items-start gap-3"
            [style.outline]="method() === item.id ? '2px solid var(--foreground)' : null"
            [style.outline-offset]="method() === item.id ? '-2px' : null"
          >
            <div class="radio-group-item pt-1">
              <input
                type="radio"
                sbRadioGroupItem
                name="payment-method"
                [id]="'pay-' + item.id"
                [value]="item.id"
                [checked]="method() === item.id"
                (change)="method.set(item.id)"
              />
            </div>
            <div>
              <label sbLabel [attr.for]="'pay-' + item.id" class="fw-medium">{{ item.title }}</label>
              <p class="fg-3 small mb-0">{{ item.detail }}</p>
            </div>
          </label>
        }
      </div>

      @if (method() === "card") {
        <sb-field-group>
          <sb-field>
            <label sbFieldLabel for="pay-card">Card number</label>
            <input sbInput id="pay-card" inputmode="numeric" autocomplete="cc-number" required />
          </sb-field>
          <div class="d-flex gap-3">
            <sb-field class="flex-grow-1">
              <label sbFieldLabel for="pay-exp">Expiry</label>
              <input sbInput id="pay-exp" autocomplete="cc-exp" required />
            </sb-field>
            <sb-field class="flex-grow-1">
              <label sbFieldLabel for="pay-cvc">CVC</label>
              <input sbInput id="pay-cvc" autocomplete="cc-csc" required />
            </sb-field>
          </div>
        </sb-field-group>
      }

      @if (method() === "paypal") {
        <p class="fg-3 mb-0">You will confirm the payment on PayPal after placing the order.</p>
      }

      @if (method() === "mpesa") {
        <sb-field>
          <label sbFieldLabel for="mpesa-phone">M-Pesa phone number</label>
          <input sbInput id="mpesa-phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="07xx xxx xxx" required />
          <sb-field-description>We send an STK push to this number.</sb-field-description>
        </sb-field>
      }

      <button sbButton type="button" class="align-self-start">Pay now</button>
    </main>
  `,
})
export class PaymentPage {
  protected readonly methods = methods;
  protected readonly method = signal<PaymentMethod>("card");
}
