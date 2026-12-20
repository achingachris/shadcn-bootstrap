import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideBuilding2, LucideCreditCard, LucidePlus, LucideTrash2 } from "@lucide/angular";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbLabel } from "@/components/ui/label";
import { SbRadioGroupImports } from "@/components/ui/radio-group";
import { SbSeparator } from "@/components/ui/separator";

const methods = [
  {
    id: "bank",
    kind: "bank" as const,
    title: "Harbor Bank checking",
    detail: "ACH ···4412",
  },
  {
    id: "visa",
    kind: "card" as const,
    title: "Visa Business",
    detail: "Expires 08/28 ···9021",
  },
  {
    id: "amex",
    kind: "card" as const,
    title: "Amex Corporate",
    detail: "Expires 01/27 ···1005",
  },
];

// The radio group is native radios: they share a name and bind [checked] / (change) to defaultId.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-methods-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideBuilding2, LucideCreditCard, LucidePlus, LucideTrash2, SbBadge, SbButton, SbLabel, SbRadioGroupImports, SbSeparator],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 36rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">Billing</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Payment methods</h1>
        </div>
        <button sbButton type="button" size="sm">
          <svg lucidePlus [size]="14" aria-hidden="true"></svg>
          Add method
        </button>
      </header>

      <p class="fg-3 mb-0">Choose a default for payouts and subscription renewals.</p>

      @if (visible().length === 0) {
        <div class="border-top pt-5">
          <h2 class="h5 mb-2">No methods on file</h2>
          <p class="fg-3 mb-3">Add a bank account or card to continue.</p>
          <button sbButton type="button" (click)="removed.set([])">Restore demo methods</button>
        </div>
      } @else {
        <div sbRadioGroup aria-label="Default payment method">
          <ul class="list-unstyled mb-0 d-flex flex-column gap-3">
            @for (method of visible(); track method.id) {
              <li class="border rounded-3 p-3">
                <div class="d-flex align-items-start gap-3">
                  <div class="radio-group-item pt-1">
                    <input
                      type="radio"
                      sbRadioGroupItem
                      name="default-method"
                      [value]="method.id"
                      [id]="'method-' + method.id"
                      [checked]="defaultId() === method.id"
                      (change)="defaultId.set(method.id)"
                    />
                  </div>
                  <label sbLabel [attr.for]="'method-' + method.id" class="flex-grow-1 mb-0" style="cursor: pointer">
                    <span class="d-flex align-items-center gap-2 mb-1">
                      @if (method.kind === "bank") {
                        <svg lucideBuilding2 [size]="15" aria-hidden="true"></svg>
                      } @else {
                        <svg lucideCreditCard [size]="15" aria-hidden="true"></svg>
                      }
                      <span class="fw-medium">{{ method.title }}</span>
                      @if (defaultId() === method.id) {
                        <span sbBadge variant="secondary">Default</span>
                      }
                    </span>
                    <span class="fg-3 small d-block">{{ method.detail }}</span>
                  </label>
                  <button
                    sbButton
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    [attr.aria-label]="'Remove ' + method.title"
                    [disabled]="defaultId() === method.id"
                    (click)="remove(method.id)"
                  >
                    <svg lucideTrash2 [size]="14" aria-hidden="true"></svg>
                  </button>
                </div>
              </li>
            }
          </ul>
        </div>
      }

      <sb-separator />
      <p class="fg-3 small mb-0">The default method cannot be removed until another one is selected.</p>
    </main>
  `,
})
export class MethodsPage {
  protected readonly defaultId = signal("bank");
  protected readonly removed = signal<string[]>([]);
  protected readonly visible = computed(() => methods.filter((m) => !this.removed().includes(m.id)));

  protected remove(id: string) {
    this.removed.update((prev) => [...prev, id]);
  }
}
