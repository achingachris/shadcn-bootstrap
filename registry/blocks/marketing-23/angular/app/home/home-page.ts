import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbFieldImports],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div class="d-flex flex-column gap-4" style="max-width: 28rem">
        <h2 class="mb-0" style="letter-spacing: -0.03em">Price it by the seat</h2>
        <p
          class="mb-0 fw-semibold"
          style="font-size: clamp(3rem, 8vw, 4.5rem); letter-spacing: -0.06em; line-height: 0.9; font-variant-numeric: tabular-nums"
        >\${{ seats() * rate }}<span class="fg-3" style="font-size: 1rem; letter-spacing: 0; font-weight: 500"> / month</span></p>
        <sb-field>
          <label sbFieldLabel for="seats">Seats, {{ seats() }}</label>
          <div class="form-range">
            <input
              #seatsField
              id="seats"
              class="form-range-input"
              type="range"
              min="1"
              max="80"
              [value]="seats()"
              (input)="seats.set(+seatsField.value)"
            />
          </div>
          <p class="fg-3 small mb-0">{{ seats() }} × \${{ rate }}</p>
        </sb-field>
        <button sbButton class="align-self-start">Start with {{ seats() }} seats</button>
      </div>
    </section>
  `,
})
export class HomePage {
  protected readonly rate = 8;
  protected readonly seats = signal(12);
}
