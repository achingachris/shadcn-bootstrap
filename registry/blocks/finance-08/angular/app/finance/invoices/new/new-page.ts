import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucidePlus, LucideTrash2 } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbInput } from "@/components/ui/input";
import { SbSeparator } from "@/components/ui/separator";

interface Line {
  id: string;
  description: string;
  qty: number;
  rate: number;
}

const seed: Line[] = [
  { id: "1", description: "Brand workshop (half day)", qty: 1, rate: 1200 },
  { id: "2", description: "UI kit deliverable", qty: 1, rate: 800 },
  { id: "3", description: "Rush revision hours", qty: 4, rate: 95 },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-new-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucidePlus, LucideTrash2, SbButton, SbFieldImports, SbRow, SbCol, SbInput, SbSeparator],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto" style="max-width: 64rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-5">
        <div>
          <p class="fg-3 small mb-1">Invoices</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">New invoice</h1>
        </div>
        <div class="d-flex flex-wrap gap-2">
          <button sbButton type="button" variant="outline">Save draft</button>
          <button sbButton type="button">Send invoice</button>
        </div>
      </header>

      <div sbRow [gutter]="5">
        <div sbCol [span]="12" [lg]="8">
          <sb-field class="mb-4">
            <label sbFieldLabel for="invoice-client">Bill to</label>
            <input #clientField sbInput id="invoice-client" [value]="client()" (input)="client.set(clientField.value)" />
          </sb-field>

          <div class="d-flex align-items-center justify-content-between gap-3 mb-3">
            <h2 class="h5 mb-0">Line items</h2>
            <button sbButton type="button" size="sm" variant="outline" (click)="addLine()">
              <svg lucidePlus [size]="14" aria-hidden="true"></svg>
              Add line
            </button>
          </div>

          <ul class="list-unstyled mb-0 d-flex flex-column gap-3">
            @for (line of lines(); track line.id) {
              <li class="border rounded-3 p-3">
                <div class="line-grid">
                  <sb-field class="mb-0">
                    <label sbFieldLabel [attr.for]="'desc-' + line.id">Description</label>
                    <input
                      #descriptionField
                      sbInput
                      [id]="'desc-' + line.id"
                      [value]="line.description"
                      (input)="updateLine(line.id, { description: descriptionField.value })"
                    />
                  </sb-field>
                  <sb-field class="mb-0">
                    <label sbFieldLabel [attr.for]="'qty-' + line.id">Qty</label>
                    <input
                      sbInput
                      [id]="'qty-' + line.id"
                      type="number"
                      min="0"
                      [value]="line.qty"
                      (input)="updateLine(line.id, { qty: toNumber($event) })"
                    />
                  </sb-field>
                  <sb-field class="mb-0">
                    <label sbFieldLabel [attr.for]="'rate-' + line.id">Rate</label>
                    <input
                      sbInput
                      [id]="'rate-' + line.id"
                      type="number"
                      min="0"
                      step="0.01"
                      [value]="line.rate"
                      (input)="updateLine(line.id, { rate: toNumber($event) })"
                    />
                  </sb-field>
                  <div class="d-flex flex-column align-items-end justify-content-end">
                    <span class="fg-3 small mb-1">Line</span>
                    <div class="d-flex align-items-center gap-2">
                      <span class="fw-medium" style="font-variant-numeric: tabular-nums">{{ currency(line.qty * line.rate) }}</span>
                      <button
                        sbButton
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label="Remove line"
                        [disabled]="lines().length === 1"
                        (click)="removeLine(line.id)"
                      >
                        <svg lucideTrash2 [size]="14" aria-hidden="true"></svg>
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            }
          </ul>
        </div>

        <div sbCol [span]="12" [lg]="4">
          <aside
            class="border rounded-3 p-4 d-flex flex-column gap-3 position-sticky"
            style="top: 1rem"
            aria-labelledby="invoice-totals"
          >
            <h2 id="invoice-totals" class="h5 mb-0">Totals</h2>
            <sb-field>
              <label sbFieldLabel for="tax-rate">Tax rate (%)</label>
              <input
                sbInput
                id="tax-rate"
                type="number"
                min="0"
                step="0.1"
                [value]="taxRate()"
                (input)="taxRate.set(toNumber($event))"
              />
            </sb-field>
            <sb-separator />
            <div class="d-flex justify-content-between gap-3">
              <span class="fg-3">Subtotal</span>
              <span style="font-variant-numeric: tabular-nums">{{ currency(subtotal()) }}</span>
            </div>
            <div class="d-flex justify-content-between gap-3">
              <span class="fg-3">Tax</span>
              <span style="font-variant-numeric: tabular-nums">{{ currency(tax()) }}</span>
            </div>
            <sb-separator />
            <div class="d-flex justify-content-between gap-3 align-items-baseline">
              <span class="fw-semibold">Due</span>
              <span class="fw-semibold" style="font-size: 1.5rem; letter-spacing: -0.03em; font-variant-numeric: tabular-nums">
                {{ currency(total()) }}
              </span>
            </div>
          </aside>
        </div>
      </div>
    </main>
  `,
  styles: `
    @layer custom {
      .line-grid {
        display: grid;
        gap: 0.75rem;
        grid-template-columns: 1fr;
      }

      @media (min-width: 768px) {
        .line-grid {
          grid-template-columns: minmax(0, 1fr) 5rem 7rem auto;
          align-items: end;
        }
      }
    }
  `,
})
export class NewPage {
  protected readonly client = signal("Northwind Health");
  protected readonly lines = signal<Line[]>(seed);
  protected readonly taxRate = signal(8);

  protected readonly subtotal = computed(() => this.lines().reduce((sum, line) => sum + line.qty * line.rate, 0));
  protected readonly tax = computed(() => this.subtotal() * (this.taxRate() / 100));
  protected readonly total = computed(() => this.subtotal() + this.tax());

  protected updateLine(id: string, patch: Partial<Line>) {
    this.lines.update((prev) => prev.map((line) => (line.id === id ? { ...line, ...patch } : line)));
  }

  protected addLine() {
    this.lines.update((prev) => [...prev, { id: String(Date.now()), description: "", qty: 1, rate: 0 }]);
  }

  protected removeLine(id: string) {
    this.lines.update((prev) => prev.filter((l) => l.id !== id));
  }

  protected toNumber(event: Event) {
    return Number((event.target as HTMLInputElement).value) || 0;
  }

  protected currency(value: number) {
    return value.toLocaleString("en-US", { style: "currency", currency: "USD" });
  }
}
