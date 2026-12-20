import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideCheck, LucideMinus } from "@lucide/angular";

const plans = ["Starter", "Team", "Company"];
const rows: [string, ...Array<string | boolean>][] = [
  ["Projects", "1", "Unlimited", "Unlimited"],
  ["Guests", false, true, true],
  ["SSO", false, true, true],
  ["Region choice", false, false, true],
  ["A security review", false, false, true],
  ["Invoicing", false, false, true],
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheck, LucideMinus],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <h2 class="mb-4" style="letter-spacing: -0.03em">Where the plans differ</h2>
      <div class="table-responsive">
        <table class="table align-middle mb-0">
          <thead>
            <tr>
              <th scope="col">Feature</th>
              @for (plan of plans; track plan) {
                <th scope="col" [class.bg-1]="plan === 'Team'">{{ plan }}</th>
              }
            </tr>
          </thead>
          <tbody>
            @for (row of rows; track row.feature) {
              <tr>
                <th scope="row" class="fw-medium">{{ row.feature }}</th>
                @for (value of row.values; track plans[$index]) {
                  <td [class.bg-1]="plans[$index] === 'Team'">
                    <span [class.fw-semibold]="plans[$index] === 'Team'">
                      @if (value === true) {
                        <svg lucideCheck [size]="16" aria-label="Included"></svg>
                      } @else if (value === false) {
                        <svg lucideMinus [size]="16" class="fg-3" aria-label="Not included"></svg>
                      } @else {
                        {{ value }}
                      }
                    </span>
                  </td>
                }
              </tr>
            }
          </tbody>
        </table>
      </div>
    </section>
  `,
})
export class HomePage {
  protected readonly plans = plans;
  protected readonly rows = rows.map(([feature, ...values]) => ({ feature, values }));
}
