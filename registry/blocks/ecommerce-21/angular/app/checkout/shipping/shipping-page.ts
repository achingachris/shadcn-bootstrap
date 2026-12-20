import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbLabel } from "@/components/ui/label";
import { SbRadioGroupImports } from "@/components/ui/radio-group";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-shipping-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbLabel, SbRadioGroupImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 32rem">
      <header class="border-bottom pb-4">
        <p class="fg-3 small mb-1">Checkout</p>
        <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Shipping method</h1>
      </header>

      <div sbRadioGroup aria-label="Shipping method" class="d-flex flex-column gap-2">
        @for (item of methods; track item.id) {
          <label
            [attr.for]="'ship-' + item.id"
            class="border p-3 d-flex align-items-start gap-3"
            [style.outline]="method() === item.id ? '2px solid var(--foreground)' : null"
            [style.outline-offset]="method() === item.id ? '-2px' : null"
          >
            <div class="radio-group-item pt-1">
              <input
                type="radio"
                sbRadioGroupItem
                name="shipping-method"
                [id]="'ship-' + item.id"
                [value]="item.id"
                [checked]="method() === item.id"
                (change)="method.set(item.id)"
              />
            </div>
            <div class="flex-grow-1 min-w-0">
              <label sbLabel [attr.for]="'ship-' + item.id" class="fw-medium">{{ item.title }}</label>
              <p class="fg-3 small mb-0">{{ item.eta }}</p>
            </div>
            <span class="fw-medium" style="font-variant-numeric: tabular-nums">{{ item.price }}</span>
          </label>
        }
      </div>

      <button sbButton type="button" class="align-self-start">Continue to payment</button>
    </main>
  `,
})
export class ShippingPage {
  protected readonly methods = [
    { id: "standard", title: "Standard", eta: "Arrives Mar 18 to Mar 21", price: "$12" },
    { id: "express", title: "Express", eta: "Arrives Mar 14", price: "$24" },
    { id: "overnight", title: "Overnight", eta: "Arrives Mar 12 by 8pm", price: "$42" },
  ];

  protected readonly method = signal("standard");
}
