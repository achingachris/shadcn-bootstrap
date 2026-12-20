import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbFieldImports, SbInput],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div class="d-flex flex-column lg:flex-row align-items-start justify-content-between gap-4 border-top pt-4">
        <div style="max-width: 22rem">
          <h2 class="h3 mb-2">A letter on the first Monday</h2>
          <p class="mb-0">One email a month. No product pitches. Leave any time from the letter itself.</p>
        </div>
        @if (sent()) {
          <div>
            <p class="fw-medium mb-2">You are on the list.</p>
            <button sbButton type="button" variant="outline" (click)="sent.set(false)">Use a different address</button>
          </div>
        } @else {
          <form class="d-flex flex-column gap-3" style="min-width: min(100%, 22rem)" (submit)="onSubmit($event)">
            <sb-field>
              <label sbFieldLabel for="letter">Email</label>
              <input sbInput id="letter" type="email" required autocomplete="email" placeholder="amina@acme.com" />
            </sb-field>
            <button sbButton type="submit" class="align-self-start">Subscribe</button>
          </form>
        }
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
