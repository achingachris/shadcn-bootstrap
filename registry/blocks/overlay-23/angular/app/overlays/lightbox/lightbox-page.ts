import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideChevronLeft, LucideChevronRight } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbDialogImports } from "@/components/ui/dialog";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbImage } from "@/components/ui/image";

const images = [
  { src: "/placeholder.svg", alt: "Studio desk with morning light", caption: "Desk · morning" },
  { src: "/placeholder.svg", alt: "Shelf of sample packaging", caption: "Packaging wall" },
  { src: "/placeholder.svg", alt: "Team reviewing print proofs", caption: "Proof review" },
  { src: "/placeholder.svg", alt: "Storefront window display", caption: "Window display" },
];

function openLightbox() {
  const el = document.getElementById("overlay-23-lightbox");
  if (!el) return;
  import("bootstrap").then(({ Dialog: BsDialog }) => {
    BsDialog.getOrCreateInstance(el).show();
  });
}

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
// The window keydown listener moves between stills while the lightbox is open.
@Component({
  selector: "app-lightbox-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideChevronLeft, LucideChevronRight, SbButton, SbDialogImports, SbRow, SbCol, SbImage],
  host: { class: "d-contents", "(window:keydown)": "onKey($event)" },
  template: `
    <main class="min-vh-100 px-7 py-9">
      <div class="mx-auto" style="max-width: 52rem">
        <p class="fg-3 small mb-2">Gallery · Spring shoot</p>
        <h1 class="h3 mb-2" style="letter-spacing: -0.03em">Campaign stills</h1>
        <p class="fg-3 mb-5">Open any image. Use arrow keys inside the lightbox.</p>

        <div sbRow [gutter]="3">
          @for (image of images; track image.caption; let imageIndex = $index) {
            <div sbCol [span]="6" [md]="3">
              <button type="button" class="thumb" (click)="open(imageIndex)">
                <img sbImage fluid [src]="image.src" [alt]="image.alt" class="w-100 h-100" style="object-fit: cover" />
              </button>
              <p class="small fg-3 mt-2 mb-0">{{ image.caption }}</p>
            </div>
          }
        </div>

        <sb-dialog id="overlay-23-lightbox">
          <dialog sbDialogContent class="dialog-lg" style="width: min(100%, 40rem)">
            <sb-dialog-header>
              <h2 sbDialogTitle>{{ current().caption }}</h2>
              <p sbDialogDescription>Image {{ index() + 1 }} of {{ images.length }}. Arrow keys move between stills.</p>
            </sb-dialog-header>
            <div class="stage">
              <img sbImage fluid [src]="current().src" [alt]="current().alt" class="stage-img" />
            </div>
            <div class="d-flex align-items-center justify-content-between gap-2">
              <button sbButton type="button" size="sm" variant="outline" aria-label="Previous image" (click)="prev()">
                <svg lucideChevronLeft [size]="15" aria-hidden="true"></svg>
                Prev
              </button>
              <div class="thumbs" role="tablist" aria-label="Thumbnails">
                @for (image of images; track image.caption; let imageIndex = $index) {
                  <button
                    type="button"
                    class="thumb-mini"
                    [attr.aria-label]="image.caption"
                    [attr.aria-current]="imageIndex === index() ? true : null"
                    (click)="index.set(imageIndex)"
                  >
                    <img sbImage fluid [src]="image.src" alt="" class="w-100 h-100" style="object-fit: cover" />
                  </button>
                }
              </div>
              <button sbButton type="button" size="sm" variant="outline" aria-label="Next image" (click)="next()">
                Next
                <svg lucideChevronRight [size]="15" aria-hidden="true"></svg>
              </button>
            </div>
            <div class="d-flex justify-content-end">
              <button sbButton sbDialogClose type="button" variant="ghost" size="sm">Close</button>
            </div>
          </dialog>
        </sb-dialog>
      </div>
    </main>
  `,
  styles: `
    @layer custom {
      .thumb {
        display: block;
        width: 100%;
        aspect-ratio: 4 / 3;
        object-fit: cover;
        border: 1px solid var(--border);
        border-radius: calc(var(--radius) + 2px);
        background: color-mix(in oklch, var(--foreground) 6%, transparent);
        padding: 0;
        overflow: hidden;
      }

      .thumb:focus-visible {
        outline: 2px solid var(--foreground);
        outline-offset: 2px;
      }

      .stage {
        display: grid;
        place-items: center;
        min-height: 16rem;
        background: color-mix(in oklch, var(--foreground) 4%, transparent);
        border-radius: calc(var(--radius) + 2px);
      }

      .stage-img {
        max-width: 100%;
        max-height: min(50vh, 22rem);
        object-fit: contain;
      }

      .thumbs {
        display: flex;
        gap: 0.5rem;
        overflow-x: auto;
        padding-block: 0.25rem;
      }

      .thumb-mini {
        width: 3.5rem;
        height: 2.75rem;
        object-fit: cover;
        border: 1px solid var(--border);
        border-radius: var(--radius);
        padding: 0;
        opacity: 0.65;
        background: transparent;
      }

      .thumb-mini[aria-current="true"] {
        opacity: 1;
        outline: 2px solid var(--foreground);
        outline-offset: 1px;
      }
    }
  `,
})
export class LightboxPage {
  protected readonly images = images;
  protected readonly index = signal(0);
  protected readonly current = computed(() => images[this.index()]);

  protected prev() {
    this.index.update((value) => (value - 1 + images.length) % images.length);
  }

  protected next() {
    this.index.update((value) => (value + 1) % images.length);
  }

  protected open(imageIndex: number) {
    this.index.set(imageIndex);
    openLightbox();
  }

  protected onKey(event: KeyboardEvent) {
    const dialog = document.getElementById("overlay-23-lightbox");
    if (!dialog?.hasAttribute("open")) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      this.next();
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      this.prev();
    }
  }
}
