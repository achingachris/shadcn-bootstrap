import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbCardImports } from "@/components/ui/card";
import { SbFieldImports } from "@/components/ui/field";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbInput } from "@/components/ui/input";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbCardImports, SbFieldImports, SbRow, SbCol, SbInput],
  host: { class: "d-contents" },
  template: `
    <section class="d-flex min-vh-100 align-items-center px-7 py-11">
      <div sbRow [gutter]="7" class="align-items-center w-100">
        <div sbCol [span]="12" [lg]="6">
          <div class="d-flex flex-column gap-4" style="max-width: 32rem">
            <h1 class="mb-0" style="font-size: clamp(2.25rem, 4vw, 3.5rem); letter-spacing: -0.035em; line-height: 1.08; font-weight: 600">
              A short letter, once a month
            </h1>
            <p class="fg-3 mb-0" style="font-size: 1.0625rem; line-height: 1.6">
              The form is the second column. Ask for one thing, and say what the person gets back.
            </p>
          </div>
        </div>
        <div sbCol [span]="12" [lg]="5">
          <sb-card>
            <sb-card-header>
              <sb-card-title>{{ sent() ? "You are on the list" : "Send me the letter" }}</sb-card-title>
              <sb-card-description>
                {{
                  sent()
                    ? "The first one arrives on the first Monday of the month."
                    : "One email a month. No product pitches, and you can leave any time."
                }}
              </sb-card-description>
            </sb-card-header>
            <sb-card-content>
              @if (sent()) {
                <button sbButton variant="outline" type="button" (click)="sent.set(false)">Use a different address</button>
              } @else {
                <form (submit)="onSubmit($event)">
                  <sb-field-group>
                    <sb-field>
                      <label sbFieldLabel for="letter-email">Email</label>
                      <input sbInput id="letter-email" type="email" placeholder="amina@acme.com" autocomplete="email" required />
                    </sb-field>
                    <sb-field>
                      <button sbButton type="submit">Send it to me</button>
                    </sb-field>
                  </sb-field-group>
                </form>
              }
            </sb-card-content>
          </sb-card>
        </div>
      </div>
    </section>
  `,
})
export class HomePage {
  protected readonly sent = signal(false);

  protected onSubmit(event: Event) {
    event.preventDefault();
    this.sent.set(true);
  }
}
