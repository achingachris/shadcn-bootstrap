import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideStar } from "@lucide/angular";

import { SbFieldImports } from "@/components/ui/field";

const labels: Record<number, string> = {
  0: "Not rated",
  0.5: "Poor",
  1: "Poor",
  1.5: "Fair",
  2: "Fair",
  2.5: "Good",
  3: "Good",
  3.5: "Very good",
  4: "Very good",
  4.5: "Excellent",
  5: "Excellent",
};

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-rating-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideStar, SbFieldImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 28rem">
      <header>
        <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Rate this release</h1>
        <p class="fg-3 mb-0">Half stars supported. Labels update with the value.</p>
      </header>

      <sb-field>
        <label sbFieldLabel id="rating-label">Your rating</label>
        <div
          class="stars"
          role="slider"
          aria-valuemin="0"
          aria-valuemax="5"
          [attr.aria-valuenow]="rating()"
          aria-labelledby="rating-label"
          tabindex="0"
          (keydown)="onKeydown($event)"
          (mouseleave)="hover.set(null)"
        >
          @for (star of stars; track star) {
            <span class="starButton" aria-hidden="true">
              <svg lucideStar></svg>
              <span class="fill" [style.width]="fill(star) * 100 + '%'">
                <svg lucideStar fill="currentColor"></svg>
              </span>
              <button
                type="button"
                class="halfHit"
                [attr.aria-label]="star - 0.5 + ' stars'"
                (mouseenter)="hover.set(star - 0.5)"
                (focus)="hover.set(star - 0.5)"
                (click)="rating.set(star - 0.5)"
              ></button>
              <button
                type="button"
                class="fullHit"
                [attr.aria-label]="star + ' stars'"
                (mouseenter)="hover.set(star)"
                (focus)="hover.set(star)"
                (click)="rating.set(star)"
              ></button>
            </span>
          }
        </div>
        <p class="mb-0 mt-2 fw-medium" aria-live="polite">{{ shown().toFixed(1) }} · {{ label() }}</p>
      </sb-field>
    </main>
  `,
  styles: `
    @layer custom {
      .stars {
        display: inline-flex;
        gap: 0.15rem;
      }

      .starButton {
        position: relative;
        width: 1.75rem;
        height: 1.75rem;
        padding: 0;
        border: 0;
        background: transparent;
        color: var(--border);
        cursor: pointer;
      }

      .starButton svg {
        width: 1.75rem;
        height: 1.75rem;
      }

      .fill {
        position: absolute;
        inset: 0;
        overflow: hidden;
        color: var(--foreground);
        pointer-events: none;
      }

      .halfHit,
      .fullHit {
        position: absolute;
        inset-block: 0;
        width: 50%;
        border: 0;
        padding: 0;
        background: transparent;
        cursor: pointer;
      }

      .halfHit {
        inset-inline-start: 0;
      }

      .fullHit {
        inset-inline-end: 0;
      }
    }
  `,
})
export class RatingPage {
  protected readonly stars = [1, 2, 3, 4, 5];
  protected readonly rating = signal(3.5);
  protected readonly hover = signal<number | null>(null);
  protected readonly shown = computed(() => this.hover() ?? this.rating());
  protected readonly label = computed(() => labels[this.shown()] ?? "Custom");

  protected fill(star: number) {
    return Math.max(0, Math.min(1, this.shown() - (star - 1)));
  }

  protected onKeydown(event: KeyboardEvent) {
    if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault();
      this.rating.update((value) => Math.min(5, value + 0.5));
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault();
      this.rating.update((value) => Math.max(0, value - 0.5));
    }
  }
}
