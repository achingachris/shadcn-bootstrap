import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";

const quotes = [
  ["We stopped keeping the plan in three tools. The review happens where the work is.", "Amina Okonkwo", "Northwind"],
  ["The weekly note replaced a meeting. My team got the hour back.", "Jordan Kim", "Lumen"],
  ["I can see what shipped without asking.", "Mei Lin", "Harbor"],
  ["Setup took an afternoon. The first project was the one we were already late on.", "Samir Rahman", "Parcel"],
] as const;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "d-contents" },
  template: `
    <section class="d-flex flex-column gap-5 px-7 py-11" style="max-width: 46rem">
      <blockquote
        class="mb-0"
        style="font-size: clamp(1.75rem, 4vw, 2.75rem); letter-spacing: -0.04em; line-height: 1.15; font-weight: 600"
      >
        {{ quote()[0] }}
      </blockquote>
      <div class="d-flex flex-wrap gap-2" role="tablist" aria-label="Customers">
        @for (item of quotes; track item[1]; let quoteIndex = $index) {
          <button
            type="button"
            role="tab"
            [attr.aria-selected]="quoteIndex === index()"
            class="btn btn-sm"
            style="cursor: pointer; border: 1px solid var(--border)"
            [style.background]="quoteIndex === index() ? 'var(--foreground)' : 'transparent'"
            [style.color]="quoteIndex === index() ? 'var(--background)' : 'var(--foreground)'"
            (click)="index.set(quoteIndex)"
          >
            {{ item[1] }}
          </button>
        }
      </div>
      <p class="fg-3 mb-0">{{ quote()[1] }}, {{ quote()[2] }}. {{ index() + 1 }} of {{ quotes.length }}</p>
    </section>
  `,
})
export class HomePage {
  protected readonly quotes = quotes;
  protected readonly index = signal(0);
  protected readonly quote = computed(() => quotes[this.index()]);
}
