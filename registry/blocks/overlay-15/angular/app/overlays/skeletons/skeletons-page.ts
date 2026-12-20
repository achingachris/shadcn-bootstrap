import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbCardImports } from "@/components/ui/card";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbSkeleton } from "@/components/ui/skeleton";
import { SbTableImports } from "@/components/ui/table";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-skeletons-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbCardImports, SbRow, SbCol, SbSkeleton, SbTableImports],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-7 py-9">
      <div class="mx-auto" style="max-width: 56rem">
        <div class="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-6">
          <div>
            <p class="fg-3 small mb-2">Reports · Loading</p>
            <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Weekly snapshot</h1>
          </div>
          <button sbButton variant="outline" (click)="loading.set(!loading())">
            {{ loading() ? "Show content" : "Show skeletons" }}
          </button>
        </div>

        <div sbRow [gutter]="4" class="mb-5">
          <div sbCol [span]="12" [md]="4">
            <sb-card>
              <sb-card-header>
                @if (loading()) {
                  <sb-skeleton class="rounded-2" style="height: 1.25rem; width: 60%" />
                } @else {
                  <sb-card-title>Revenue</sb-card-title>
                }
              </sb-card-header>
              <sb-card-content>
                @if (loading()) {
                  <div class="d-flex flex-column gap-3">
                    <sb-skeleton class="rounded-2" style="height: 2rem; width: 40%" />
                    <sb-skeleton class="rounded-2" style="height: 0.75rem; width: 80%" />
                  </div>
                } @else {
                  <p class="h3 mb-1" style="letter-spacing: -0.03em">$48.2k</p>
                  <p class="fg-3 small mb-0">+12% vs last week</p>
                }
              </sb-card-content>
            </sb-card>
          </div>
          <div sbCol [span]="12" [md]="8">
            <div class="border rounded-3 p-4 h-100">
              <p class="small fw-medium mb-3">Mentions</p>
              <ul class="list-unstyled mb-0 d-flex flex-column gap-3">
                @for (item of mentions(); track item) {
                  <li class="d-flex align-items-center gap-3">
                    @if (loading()) {
                      <sb-skeleton class="rounded-circle flex-shrink-0" style="width: 2rem; height: 2rem" />
                      <sb-skeleton class="rounded-2 flex-grow-1" style="height: 0.85rem" />
                    } @else {
                      <p class="mb-0 small">{{ item }}</p>
                    }
                  </li>
                }
              </ul>
            </div>
          </div>
        </div>

        <sb-table>
          <thead sbTableHeader>
            <tr sbTableRow>
              <th sbTableHead>Customer</th>
              <th sbTableHead>Plan</th>
              <th sbTableHead class="text-end">MRR</th>
            </tr>
          </thead>
          <tbody sbTableBody>
            @for (row of rows(); track $index) {
              <tr sbTableRow>
                @for (cell of row; track $index) {
                  <td sbTableCell [class.text-end]="$index === 2">
                    @if (loading()) {
                      <sb-skeleton class="rounded-2 d-inline-block" style="height: 0.85rem; width: 70%" />
                    } @else {
                      {{ cell }}
                    }
                  </td>
                }
              </tr>
            }
          </tbody>
        </sb-table>
      </div>
    </main>
  `,
})
export class SkeletonsPage {
  protected readonly loading = signal(true);

  protected readonly mentions = computed<Array<number | string>>(() =>
    this.loading() ? [1, 2, 3] : ["Amina closed Acme", "Samir flagged timezone bug", "Leila shipped onboarding"],
  );

  protected readonly rows = computed(() =>
    this.loading()
      ? [
          ["s1", "s2", "s3"],
          ["s4", "s5", "s6"],
          ["s7", "s8", "s9"],
        ]
      : [
          ["Harbor", "Team", "$420"],
          ["Berg Studio", "Starter", "$49"],
          ["Northwind", "Team", "$420"],
        ],
  );
}
