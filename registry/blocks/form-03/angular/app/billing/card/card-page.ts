import { ChangeDetectionStrategy, Component, computed, signal, type WritableSignal } from "@angular/core";

import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbInput } from "@/components/ui/input";

function formatCard(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
}

function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

const formatCvc = (value: string) => value.replace(/\D/g, "").slice(0, 4);

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-card-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbFieldImports, SbRow, SbCol, SbInput],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 36rem">
      <header>
        <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Add a card</h1>
        <p class="fg-3 mb-0">Numbers update the preview as you type.</p>
      </header>

      <div class="preview" aria-hidden="true">
        <p class="small" style="opacity: 0.7">Acme Card</p>
        <p class="number">{{ displayNumber() }}</p>
        <div class="d-flex justify-content-between gap-3">
          <div>
            <p class="small mb-1" style="opacity: 0.65">Cardholder</p>
            <h2 class="h6 text-uppercase mb-0">{{ name() || "Your name" }}</h2>
          </div>
          <div>
            <p class="small mb-1" style="opacity: 0.65">Expires</p>
            <h2 class="h6 mb-0">{{ expiry() || "MM/YY" }}</h2>
          </div>
        </div>
      </div>

      <form class="d-flex flex-column gap-4" (submit)="$event.preventDefault()">
        <sb-field-group>
          <sb-field>
            <label sbFieldLabel for="card-number">Card number</label>
            <input
              sbInput
              id="card-number"
              inputmode="numeric"
              autocomplete="cc-number"
              placeholder="ACCT-000035"
              required
              [value]="number()"
              (input)="update($event, number, formatCard)"
            />
          </sb-field>
          <sb-field>
            <label sbFieldLabel for="card-name">Name on card</label>
            <input sbInput id="card-name" autocomplete="cc-name" required [value]="name()" (input)="update($event, name)" />
          </sb-field>
          <div sbRow [gutter]="3">
            <div sbCol [span]="6">
              <sb-field>
                <label sbFieldLabel for="card-expiry">Expiry</label>
                <input
                  sbInput
                  id="card-expiry"
                  inputmode="numeric"
                  autocomplete="cc-exp"
                  placeholder="MM/YY"
                  required
                  [value]="expiry()"
                  (input)="update($event, expiry, formatExpiry)"
                />
              </sb-field>
            </div>
            <div sbCol [span]="6">
              <sb-field>
                <label sbFieldLabel for="card-cvc">CVC</label>
                <input
                  sbInput
                  id="card-cvc"
                  inputmode="numeric"
                  autocomplete="cc-csc"
                  placeholder="123"
                  maxlength="4"
                  required
                  [value]="cvc()"
                  (input)="update($event, cvc, formatCvc)"
                />
              </sb-field>
            </div>
          </div>
        </sb-field-group>
        <button sbButton type="submit" class="align-self-start">Save card</button>
      </form>
    </main>
  `,
  styles: `
    @layer custom {
      .preview {
        aspect-ratio: 1.586 / 1;
        border-radius: calc(var(--radius) + 0.25rem);
        background: var(--foreground);
        color: var(--background);
        padding: 1.25rem 1.5rem;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        letter-spacing: 0.06em;
        font-variant-numeric: tabular-nums;
      }

      .preview h2,
      .preview p {
        color: inherit;
        margin: 0;
      }

      .number {
        font-size: 1.15rem;
        font-family: var(--font-mono, ui-monospace, monospace);
      }
    }
  `,
})
export class CardPage {
  protected readonly number = signal("");
  protected readonly name = signal("");
  protected readonly expiry = signal("");
  protected readonly cvc = signal("");

  protected readonly formatCard = formatCard;
  protected readonly formatExpiry = formatExpiry;
  protected readonly formatCvc = formatCvc;

  protected readonly displayNumber = computed(() => {
    const padded = (this.number().replace(/\s/g, "") + "••••••••••••••••").slice(0, 16);
    return padded.replace(/(.{4})/g, "$1 ").trim();
  });

  // Like React's controlled inputs, a field always shows the formatted value. When formatting drops
  // what was typed (a letter, a 17th digit), the signal doesn't change and Angular doesn't touch the
  // field, so the formatted value is written back to it.
  protected update(event: Event, target: WritableSignal<string>, format: (value: string) => string = (v) => v) {
    const el = event.target as HTMLInputElement;
    target.set(format(el.value));
    if (el.value !== target()) el.value = target();
  }
}
