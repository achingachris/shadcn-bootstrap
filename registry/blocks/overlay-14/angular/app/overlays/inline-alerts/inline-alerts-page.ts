import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideCircleAlert, LucideInfo } from "@lucide/angular";
import { SbAlertImports } from "@/components/ui/alert";
import { SbButton } from "@/components/ui/button";
import { SbCardImports } from "@/components/ui/card";
import { SbFieldImports } from "@/components/ui/field";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbInput } from "@/components/ui/input";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-inline-alerts-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCircleAlert, LucideInfo, SbAlertImports, SbButton, SbCardImports, SbFieldImports, SbCol, SbRow, SbInput],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-7 py-9">
      <div class="mx-auto" style="max-width: 52rem">
        <p class="fg-3 small mb-2">Settings · Profile</p>
        <h1 class="h3 mb-6" style="letter-spacing: -0.03em">Account details</h1>

        <div sbRow [gutter]="5">
          <div sbCol [span]="12" [lg]="7">
            <form class="d-flex flex-column gap-4 border-top pt-4" (submit)="onSubmit($event)">
              @if (submitted()) {
                <sb-alert variant="destructive">
                  <svg lucideCircleAlert aria-hidden="true"></svg>
                  <sb-alert-title>Username is already taken</sb-alert-title>
                  <sb-alert-description>Try another handle. Display name can stay the same.</sb-alert-description>
                </sb-alert>
              }

              <sb-field-group>
                <sb-field>
                  <label sbFieldLabel for="display-name">Display name</label>
                  <input sbInput id="display-name" value="Amina Otieno" />
                </sb-field>
                <sb-field>
                  <label sbFieldLabel for="username">Username</label>
                  <input sbInput id="username" value="amina" [attr.aria-invalid]="submitted() || null" />
                </sb-field>
              </sb-field-group>
              <button sbButton type="submit" class="align-self-start">Save profile</button>
            </form>
          </div>
          <div sbCol [span]="12" [lg]="5">
            <sb-card>
              <sb-card-header>
                <sb-card-title>Billing contact</sb-card-title>
                <sb-card-description>Used on invoices and dunning email.</sb-card-description>
              </sb-card-header>
              <sb-card-content class="d-flex flex-column gap-3">
                <sb-alert>
                  <svg lucideInfo aria-hidden="true"></svg>
                  <sb-alert-title>Finance owns this address</sb-alert-title>
                  <sb-alert-description>
                    Changing it notifies finance&#64;northwind.co and updates the next invoice PDF.
                  </sb-alert-description>
                </sb-alert>
                <p class="small mb-0">
                  Current contact: <span class="fw-medium">finance&#64;northwind.co</span>
                </p>
              </sb-card-content>
            </sb-card>
          </div>
        </div>
      </div>
    </main>
  `,
})
export class InlineAlertsPage {
  protected readonly submitted = signal(false);

  protected onSubmit(event: Event) {
    event.preventDefault();
    this.submitted.set(true);
  }
}
