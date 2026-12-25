import { ChangeDetectionStrategy, Component, signal } from "@angular/core";

import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";
import { SbTextarea } from "@/components/ui/textarea";

const amounts = [50, 100, 150, 200] as const;

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-gift-card-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbRow, SbCol, SbFieldImports, SbInput, SbTextarea],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto" style="max-width: 64rem">
      <header class="border-bottom pb-4 mb-5">
        <p class="fg-3 small mb-1">Gifts</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Gift card</h1>
      </header>

      <div sbRow [gutter]="6">
        <div sbCol [span]="12" [lg]="6">
          <form class="d-flex flex-column gap-4" (submit)="$event.preventDefault()">
            <sb-field>
              <label sbFieldLabel id="amount-label">Amount</label>
              <div class="d-flex flex-wrap gap-2" role="radiogroup" aria-labelledby="amount-label">
                @for (value of amounts; track value) {
                  <button
                    type="button"
                    role="radio"
                    [attr.aria-checked]="amount() === value"
                    class="btn"
                    [class.btn-solid]="amount() === value"
                    [class.btn-outline]="amount() !== value"
                    (click)="amount.set(value)"
                  >
                    {{ formatPrice(value) }}
                  </button>
                }
              </div>
            </sb-field>

            <sb-field-group>
              <sb-field>
                <label sbFieldLabel for="gift-to">To</label>
                <input sbInput id="gift-to" [value]="to()" (input)="to.set(valueOf($event))" required autocomplete="off" />
              </sb-field>
              <sb-field>
                <label sbFieldLabel for="gift-from">From</label>
                <input
                  sbInput
                  id="gift-from"
                  [value]="from()"
                  (input)="from.set(valueOf($event))"
                  required
                  autocomplete="nickname"
                />
              </sb-field>
              <sb-field>
                <label sbFieldLabel for="gift-message">Message</label>
                <textarea
                  sbTextarea
                  id="gift-message"
                  rows="4"
                  [value]="message()"
                  (input)="message.set(valueOf($event))"
                  maxlength="160"
                ></textarea>
              </sb-field>
            </sb-field-group>

            <button sbButton type="submit" class="align-self-start">Purchase gift card</button>
          </form>
        </div>
        <div sbCol [span]="12" [lg]="6">
          <div
            class="border p-5 d-flex flex-column justify-content-between gap-4 h-100"
            style="background: var(--foreground); color: var(--background); min-block-size: 16rem"
            aria-live="polite"
          >
            <div>
              <p class="small mb-1 text-uppercase" style="letter-spacing: 0.08em; color: inherit; opacity: 0.7">
                Acme gift card
              </p>
              <p class="fs-3xl mb-0" style="letter-spacing: -0.04em; color: inherit; font-variant-numeric: tabular-nums">
                {{ formatPrice(amount()) }}
              </p>
            </div>
            <div class="d-flex flex-column gap-2">
              <p class="mb-0" style="color: inherit">To {{ to() || "Friend" }}</p>
              <p class="mb-0" style="color: inherit; opacity: 0.85">
                {{ message() || "Your message appears here." }}
              </p>
              <p class="small mb-0" style="color: inherit; opacity: 0.7">From {{ from() || "You" }}</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  `,
})
export class GiftCardPage {
  protected readonly amounts = amounts;
  protected readonly amount = signal<(typeof amounts)[number]>(100);
  protected readonly to = signal("Jordan");
  protected readonly from = signal("Alex");
  protected readonly message = signal("Happy birthday. Pick something you love.");
  protected readonly formatPrice = formatPrice;

  protected valueOf(event: Event) {
    return (event.target as HTMLInputElement | HTMLTextAreaElement).value;
  }
}
