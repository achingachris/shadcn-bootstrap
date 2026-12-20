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
      <p class="fg-3 small mb-2">June cohort</p>
      <h2 class="mb-3" style="font-size: clamp(2.5rem, 6vw, 4rem); letter-spacing: -0.05em; line-height: 0.95">
        {{ joined() ? "You are 1,284" : "1,283 people are ahead" }}
      </h2>
      <p class="mb-4" style="max-width: 28rem">
        {{
          joined()
            ? "We write once, when a seat is ready. That note is the only one from this list."
            : "Leave an address. The note says how to claim the seat, and nothing before it."
        }}
      </p>
      @if (joined()) {
        <button sbButton type="button" variant="outline" (click)="joined.set(false)">Use a different address</button>
      } @else {
        <form class="d-flex flex-column gap-3" style="max-width: 22rem" (submit)="onSubmit($event)">
          <sb-field>
            <label sbFieldLabel for="waitlist-email">Email</label>
            <input sbInput id="waitlist-email" type="email" required autocomplete="email" placeholder="amina@acme.com" />
          </sb-field>
          <button sbButton type="submit" class="align-self-start">Join the list</button>
        </form>
      }
    </section>
  `,
})
export class HomePage {
  protected readonly joined = signal(false);

  protected onSubmit(event: Event) {
    event.preventDefault();
    this.joined.set(true);
  }
}
