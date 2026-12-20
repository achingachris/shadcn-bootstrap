import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";

import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbImageImports } from "@/components/ui/image";

const categories = ["All", "Studio", "Field", "Archive"] as const;

const shots = [
  { id: "1", caption: "North window at noon", category: "Studio" },
  { id: "2", caption: "Tools on the bench", category: "Studio" },
  { id: "3", caption: "Coast path in fog", category: "Field" },
  { id: "4", caption: "Market crates before open", category: "Field" },
  { id: "5", caption: "Contact sheet, 1998", category: "Archive" },
  { id: "6", caption: "Letterpress proof", category: "Archive" },
  { id: "7", caption: "Shelf of sample books", category: "Studio" },
  { id: "8", caption: "Harbor wall at dusk", category: "Field" },
] as const;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-gallery-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbRow, SbCol, SbImageImports],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div class="mx-auto d-flex flex-column gap-5" style="max-width: 64rem">
        <header class="d-flex flex-column gap-3">
          <div>
            <h1 class="h2 mb-2" style="letter-spacing: -0.03em">Gallery</h1>
            <p class="fg-3 mb-0">A uniform grid with captions. Filter by category; this is not a masonry wall.</p>
          </div>
          <div class="d-flex flex-wrap gap-2" role="group" aria-label="Category filter">
            @for (item of categories; track item) {
              <button
                sbButton
                type="button"
                size="sm"
                [variant]="category() === item ? 'default' : 'outline'"
                [attr.aria-pressed]="category() === item"
                (click)="category.set(item)"
              >
                {{ item }}
              </button>
            }
          </div>
        </header>

        @if (visible().length === 0) {
          <p class="fg-3 mb-0" role="status">No images in this category.</p>
        } @else {
          <div sbRow [gutter]="4">
            @for (shot of visible(); track shot.id) {
              <div sbCol [span]="12" [sm]="6" [lg]="3">
                <figure sbFigure class="mb-0 w-100">
                  <img
                    sbImage
                    fluid
                    src="/placeholder.svg"
                    [alt]="shot.caption"
                    class="w-100 object-fit-cover border"
                    style="aspect-ratio: 4 / 3"
                  />
                  <figcaption sbFigureCaption class="mt-2 d-flex justify-content-between gap-2">
                    <span>{{ shot.caption }}</span>
                    <span class="fg-3">{{ shot.category }}</span>
                  </figcaption>
                </figure>
              </div>
            }
          </div>
        }
      </div>
    </section>
  `,
})
export class GalleryPage {
  protected readonly categories = categories;
  protected readonly category = signal<(typeof categories)[number]>("All");

  protected readonly visible = computed(() => {
    const category = this.category();
    return category === "All" ? shots : shots.filter((shot) => shot.category === category);
  });
}
