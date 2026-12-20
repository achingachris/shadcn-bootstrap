import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideSearch } from "@lucide/angular";

import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";
import { SbSeparator } from "@/components/ui/separator";

const terms = [
  { term: "Accent", definition: "A single color used for emphasis. Prefer one accent per surface." },
  { term: "Bridge", definition: "The map from shadcn tokens onto Bootstrap's --bs-* variables." },
  { term: "Cascade layer", definition: "Bootstrap 6's layer order. Custom styles sit in @layer custom." },
  { term: "Figure", definition: "An image with a caption that can stand in a table of figures." },
  { term: "Glyph", definition: "A single character shape in a font; not the same as a code point." },
  { term: "Hairline", definition: "A 1px rule used to divide sections without a filled card." },
  { term: "Measure", definition: "The line length of a reading column, usually 60 to 75 characters." },
  { term: "Prose", definition: "Bootstrap's .prose class for long-form HTML without per-tag classes." },
  { term: "Radius", definition: "Corner rounding from the theme. Keep it consistent across controls." },
  { term: "Token", definition: "A named design value (color, radius, font) rather than a raw hex or rem." },
];

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-glossary-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideSearch, SbButton, SbFieldImports, SbInput, SbSeparator],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div class="mx-auto d-flex flex-column gap-5" style="max-width: 44rem">
        <header>
          <h1 class="h2 mb-2" style="letter-spacing: -0.03em">Glossary</h1>
          <p class="fg-3 mb-0">Search the list, or jump by letter. Empty letters stay disabled.</p>
        </header>

        <sb-field>
          <label sbFieldLabel for="glossary-search">Search terms</label>
          <div class="position-relative">
            <svg lucideSearch [size]="16" class="position-absolute top-50 translate-middle-y ms-3 fg-3" aria-hidden="true"></svg>
            <input
              sbInput
              id="glossary-search"
              [value]="query()"
              (input)="query.set(valueOf($event))"
              placeholder="Accent, measure, token…"
              class="ps-9"
              style="padding-inline-start: 2.5rem"
            />
          </div>
        </sb-field>

        <nav aria-label="A to Z index">
          <ul class="list-unstyled d-flex flex-wrap gap-1 mb-0">
            @for (char of alphabet; track char) {
              <li>
                <button
                  sbButton
                  type="button"
                  size="sm"
                  [variant]="letter() === char ? 'default' : 'outline'"
                  [disabled]="!present.has(char)"
                  [attr.aria-pressed]="letter() === char"
                  (click)="toggleLetter(char)"
                >
                  {{ char }}
                </button>
              </li>
            }
          </ul>
        </nav>

        <sb-separator />

        @if (filtered().length === 0) {
          <p class="fg-3 mb-0" role="status">No terms match that search.</p>
        } @else {
          <dl class="d-flex flex-column gap-4 mb-0">
            @for (entry of filtered(); track entry.term) {
              <div class="border-bottom pb-4">
                <dt class="fw-semibold mb-1">{{ entry.term }}</dt>
                <dd class="mb-0 fg-3">{{ entry.definition }}</dd>
              </div>
            }
          </dl>
        }
      </div>
    </section>
  `,
})
export class GlossaryPage {
  protected readonly alphabet = alphabet;
  protected readonly query = signal("");
  protected readonly letter = signal<string | null>(null);

  protected readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    const letter = this.letter();
    return terms.filter((entry) => {
      const matchesQuery =
        !q || entry.term.toLowerCase().includes(q) || entry.definition.toLowerCase().includes(q);
      const matchesLetter = !letter || entry.term[0]?.toUpperCase() === letter;
      return matchesQuery && matchesLetter;
    });
  });

  protected readonly present = new Set(terms.map((entry) => entry.term[0]?.toUpperCase()));

  protected toggleLetter(char: string) {
    this.letter.update((current) => (current === char ? null : char));
  }

  protected valueOf(event: Event) {
    return (event.target as HTMLInputElement).value;
  }
}
