import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucidePencil } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbInput } from "@/components/ui/input";
import { SbSheetImports } from "@/components/ui/sheet";
import { SbTextarea } from "@/components/ui/textarea";

const customers = [
  ["Amina Otieno", "amina@northwind.co", "Team", "Active"],
  ["Samir Rahman", "samir@northwind.co", "Team", "Active"],
  ["Leila Kamau", "leila@harbor.io", "Starter", "Trial"],
  ["Jonas Berg", "jonas@berg.studio", "Team", "Paused"],
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-side-sheet-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucidePencil, SbButton, SbFieldImports, SbRow, SbCol, SbInput, SbSheetImports, SbTextarea],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-7 py-9">
      <div class="mx-auto" style="max-width: 56rem">
        <p class="fg-3 small mb-2">CRM · Customers</p>
        <h1 class="h3 mb-5" style="letter-spacing: -0.03em">Accounts</h1>

        <div class="border-top">
          @for (customer of customers; track customer[1]; let index = $index) {
            <div class="border-bottom py-4">
              <div sbRow class="align-items-center" [gutter]="3">
                <div sbCol [span]="12" [md]="4">
                  <p class="mb-0 fw-medium">{{ customer[0] }}</p>
                  <p class="fg-3 small mb-0">{{ customer[1] }}</p>
                </div>
                <div sbCol [span]="4" [md]="2">
                  <p class="small mb-0">{{ customer[2] }}</p>
                </div>
                <div sbCol [span]="4" [md]="2">
                  <p class="small mb-0">{{ customer[3] }}</p>
                </div>
                <div sbCol [span]="4" [md]="4" class="md:text-end">
                  @if (index === 0) {
                    <sb-sheet id="overlay-05-edit">
                      <button sbButton size="sm" variant="outline" sbSheetTrigger>
                        <svg lucidePencil [size]="14" aria-hidden="true"></svg>
                        Edit
                      </button>
                      <dialog sbSheetContent side="right" class="d-flex flex-column">
                        <sb-sheet-header>
                          <h2 sbSheetTitle>Edit customer</h2>
                          <p sbSheetDescription>Changes apply to invoices and member invites.</p>
                        </sb-sheet-header>
                        <form
                          class="d-flex flex-column flex-grow-1 gap-4 px-4 pb-2 overflow-y-auto"
                          (submit)="$event.preventDefault()"
                        >
                          <sb-field-group>
                            <sb-field>
                              <label sbFieldLabel for="cust-name">Name</label>
                              <input sbInput id="cust-name" [value]="customer[0]" />
                            </sb-field>
                            <sb-field>
                              <label sbFieldLabel for="cust-email">Email</label>
                              <input sbInput id="cust-email" type="email" [value]="customer[1]" />
                            </sb-field>
                            <sb-field>
                              <label sbFieldLabel for="cust-company">Company</label>
                              <input sbInput id="cust-company" value="Northwind" />
                            </sb-field>
                            <sb-field>
                              <label sbFieldLabel for="cust-notes">Internal notes</label>
                              <textarea sbTextarea id="cust-notes" rows="4">Primary billing contact for Team plan.</textarea>
                            </sb-field>
                          </sb-field-group>
                        </form>
                        <sb-sheet-footer>
                          <button sbButton sbSheetClose type="button" variant="outline">Cancel</button>
                          <button sbButton sbSheetClose type="button">Save changes</button>
                        </sb-sheet-footer>
                      </dialog>
                    </sb-sheet>
                  } @else {
                    <button sbButton size="sm" variant="ghost" disabled>Edit</button>
                  }
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </main>
  `,
})
export class SideSheetPage {
  protected readonly customers = customers;
}
