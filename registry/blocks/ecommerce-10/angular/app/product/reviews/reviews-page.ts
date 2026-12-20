import { NgTemplateOutlet } from "@angular/common";
import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideStar } from "@lucide/angular";
import { SbAvatarImports } from "@/components/ui/avatar";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbFieldImports } from "@/components/ui/field";
import { SbNativeSelectImports } from "@/components/ui/native-select";
import { SbProgress } from "@/components/ui/progress";
import { SbSeparator } from "@/components/ui/separator";

const breakdown = [
  { stars: 5, count: 86 },
  { stars: 4, count: 32 },
  { stars: 3, count: 9 },
  { stars: 2, count: 3 },
  { stars: 1, count: 2 },
];

const reviews = [
  {
    id: "r1",
    name: "Amina O.",
    rating: 5,
    date: "2026-02-12",
    title: "True to size",
    body: "Soft hand feel and a clean drape. Washed once with no shrinkage.",
  },
  {
    id: "r2",
    name: "Noah K.",
    rating: 4,
    date: "2026-01-28",
    title: "Great everyday shirt",
    body: "Slightly long in the sleeve for me, but the fabric is excellent.",
  },
  {
    id: "r3",
    name: "Priya N.",
    rating: 5,
    date: "2025-12-04",
    title: "Worth the price",
    body: "Looks tailored without feeling stiff. Wearing it to the office weekly.",
  },
  {
    id: "r4",
    name: "Claire D.",
    rating: 3,
    date: "2025-11-19",
    title: "Nice, runs large",
    body: "Quality is good. I would size down next time.",
  },
];

const total = breakdown.reduce((sum, row) => sum + row.count, 0);
const average = breakdown.reduce((sum, row) => sum + row.stars * row.count, 0) / total;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-reviews-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, LucideStar, SbAvatarImports, SbRow, SbCol, SbFieldImports, SbNativeSelectImports, SbProgress, SbSeparator],
  host: { class: "d-contents" },
  template: `
    <!-- Stars: one star per slot, filled up to the rating. -->
    <ng-template #stars let-value>
      <span class="d-inline-flex gap-1" [attr.aria-label]="value + ' out of 5 stars'">
        @for (n of starSlots; track n) {
          <svg lucideStar [size]="14" aria-hidden="true" [attr.fill]="n <= value ? 'currentColor' : 'none'" [strokeWidth]="1.5"></svg>
        }
      </span>
    </ng-template>

    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 56rem">
      <header class="border-bottom pb-4">
        <p class="fg-3 small mb-1">Boxy linen shirt</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Reviews</h1>
      </header>

      <div sbRow [gutter]="5" class="align-items-start">
        <div sbCol [span]="12" [md]="4">
          <div class="d-flex flex-column gap-3">
            <div>
              <p class="fs-3xl mb-1" style="letter-spacing: -0.04em; font-variant-numeric: tabular-nums">
                {{ average.toFixed(1) }}
              </p>
              <ng-container *ngTemplateOutlet="stars; context: { $implicit: averageStars }" />
              <p class="fg-3 small mb-0 mt-1" style="font-variant-numeric: tabular-nums">{{ total }} reviews</p>
            </div>
            <div class="d-flex flex-column gap-2">
              @for (row of breakdown; track row.stars) {
                <div class="d-flex align-items-center gap-2">
                  <span class="small" style="inline-size: 3rem; font-variant-numeric: tabular-nums">{{ row.stars }} star</span>
                  <sb-progress
                    [value]="(row.count / total) * 100"
                    class="flex-grow-1"
                    [attr.aria-label]="row.stars + ' star share'"
                  />
                  <span class="fg-3 small" style="inline-size: 2rem; text-align: end; font-variant-numeric: tabular-nums">
                    {{ row.count }}
                  </span>
                </div>
              }
            </div>
          </div>
        </div>
        <div sbCol [span]="12" [md]="8">
          <div class="d-flex justify-content-end mb-3">
            <sb-field class="mb-0" style="min-width: 11rem">
              <label sbFieldLabel for="review-sort">Sort reviews</label>
              <select sbNativeSelect id="review-sort" #sortSelect [value]="sort()" (change)="sort.set(sortSelect.value)">
                <option sbNativeSelectOption value="newest">Newest</option>
                <option sbNativeSelectOption value="highest">Highest rating</option>
                <option sbNativeSelectOption value="lowest">Lowest rating</option>
              </select>
            </sb-field>
          </div>
          <div class="d-flex flex-column gap-4">
            @for (review of sorted(); track review.id; let index = $index) {
              <div>
                @if (index > 0) {
                  <sb-separator class="mb-4" />
                }
                <article class="d-flex flex-column gap-2">
                  <div class="d-flex align-items-center gap-2">
                    <sb-avatar size="sm">
                      <sb-avatar-fallback>{{ review.name.slice(0, 1) }}</sb-avatar-fallback>
                    </sb-avatar>
                    <div class="min-w-0">
                      <p class="mb-0 fw-medium">{{ review.name }}</p>
                      <p class="fg-3 small mb-0">{{ review.date }}</p>
                    </div>
                  </div>
                  <ng-container *ngTemplateOutlet="stars; context: { $implicit: review.rating }" />
                  <h2 class="h6 mb-0">{{ review.title }}</h2>
                  <p class="mb-0">{{ review.body }}</p>
                </article>
              </div>
            }
          </div>
        </div>
      </div>
    </main>
  `,
})
export class ReviewsPage {
  protected readonly breakdown = breakdown;
  protected readonly total = total;
  protected readonly average = average;
  protected readonly averageStars = Math.round(average);
  protected readonly starSlots = [1, 2, 3, 4, 5];

  protected readonly sort = signal("newest");

  protected readonly sorted = computed(() => {
    const list = [...reviews];
    const sort = this.sort();
    if (sort === "highest") list.sort((a, b) => b.rating - a.rating);
    else if (sort === "lowest") list.sort((a, b) => a.rating - b.rating);
    else list.sort((a, b) => b.date.localeCompare(a.date));
    return list;
  });
}
