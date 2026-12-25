import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideCheck, LucideMinus } from "@lucide/angular";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheck, LucideMinus],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <h2 class="mb-4" style="letter-spacing: -0.03em">Acme, beside the usual suite</h2>
      <div class="table-responsive">
        <table class="table align-middle mb-0">
          <thead>
            <tr>
              <th scope="col">{{ " " }}</th>
              <th scope="col">Acme</th>
              <th scope="col">The usual suite</th>
            </tr>
          </thead>
          <tbody>
            @for (row of rows; track row[0]) {
              <tr>
                <th scope="row" class="fw-medium">{{ row[0] }}</th>
                @for (on of [row[1], row[2]]; track $index) {
                  <td>
                    @if (on) {
                      <svg lucideCheck [size]="16" aria-label="Yes"></svg>
                    } @else {
                      <svg lucideMinus [size]="16" class="fg-3" aria-label="No"></svg>
                    }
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
  protected readonly rows: [string, boolean, boolean][] = [
    ["The plan lives on the work", true, false],
    ["A review that closes", true, false],
    ["A guest on one project", true, false],
    ["A weekly note, already written", true, false],
    ["Another inbox", false, true],
    ["A Friday slide", false, true],
  ];
}
