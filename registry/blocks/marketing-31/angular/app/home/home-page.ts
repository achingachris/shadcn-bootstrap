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
    <section class="d-flex min-vh-100 flex-column justify-content-between px-7 py-11">
      <p class="mb-0 fw-medium">Acme</p>
      <div>
        <p class="fg-3 mb-2">Spring 2027</p>
        <h1 class="mb-4" style="font-size: clamp(3rem, 8vw, 6rem); letter-spacing: -0.06em; line-height: 0.9">
          Not open yet.
        </h1>
        @if (told()) {
          <div>
            <p class="mb-3">We will write when the door opens.</p>
            <button sbButton type="button" variant="outline" (click)="told.set(false)">Use a different address</button>
          </div>
        } @else {
          <form class="d-flex flex-column gap-3" style="max-width: 22rem" (submit)="$event.preventDefault(); told.set(true)">
            <sb-field>
              <label sbFieldLabel for="soon-email">Email</label>
              <input sbInput id="soon-email" type="email" required autocomplete="email" placeholder="amina@acme.com" />
            </sb-field>
            <button sbButton type="submit" class="align-self-start">Tell me</button>
          </form>
        }
      </div>
    </section>
  `,
})
export class HomePage {
  protected readonly told = signal(false);
}
