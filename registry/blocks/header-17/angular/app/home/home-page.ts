import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbImage } from "@/components/ui/image";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbImage],
  host: { class: "d-contents" },
  template: `
    <div>
      <div class="backdrop" aria-hidden="true">
        <img sbImage fluid src="/placeholder.svg" alt="" />
        <div class="color"></div>
      </div>
      <section class="hero">
        <div class="d-flex flex-column align-items-start gap-4 p-7" style="max-width: 40rem">
          <h1
            class="mb-0"
            style="color: white; font-size: clamp(2.5rem, 6vw, 4rem); letter-spacing: -0.04em; line-height: 1.05; font-weight: 600"
          >
            The picture stays. The page comes up.
          </h1>
          <p class="mb-0" style="color: rgb(255 255 255 / 88%); font-size: 1.0625rem; line-height: 1.6">
            The photograph and the color are fixed. Scroll, and the next section moves up over them.
          </p>
          <a sbButton size="lg" href="#next">Scroll</a>
        </div>
      </section>
      <main id="next" class="sheet d-flex flex-column gap-3 p-7">
        <h2 class="h4 mb-0">Over the picture</h2>
        <p class="fg-3 mb-0" style="max-width: 36rem">
          This block is a solid color. It covers the photograph as it scrolls up, and the photograph does not move with it.
        </p>
        <div class="bg-1 rounded-7 flex-grow-1"></div>
      </main>
    </div>
  `,
  styles: `
    /* The photograph and the color are fixed to the viewport. The page scrolls up over them. */
    @layer custom {
      .backdrop {
        position: fixed;
        inset: 0;
        z-index: 0;
        pointer-events: none;
      }

      .backdrop img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .color {
        position: absolute;
        inset: 0;
        background: linear-gradient(
          to top,
          oklch(0.24 0.08 255 / 92%) 0%,
          oklch(0.3 0.09 255 / 62%) 38%,
          oklch(0.42 0.1 255 / 28%) 100%
        );
      }

      .hero,
      .sheet {
        position: relative;
        z-index: 1;
      }

      .hero {
        display: flex;
        align-items: flex-end;
        min-height: 100vh;
      }

      .sheet {
        min-height: 100vh;
        background: var(--background);
      }
    }
  `,
})
export class HomePage {}
