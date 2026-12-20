import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideArrowRight } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbImage } from "@/components/ui/image";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideArrowRight, SbButton, SbImage],
  host: { class: "d-contents" },
  template: `
    <section class="hero">
      <img sbImage fluid src="/placeholder.svg" alt="" />
      <div class="d-flex flex-column align-items-start gap-4 p-7" style="max-width: 40rem">
        <p class="mb-0 small" style="color: rgb(255 255 255 / 75%)">Field notes, issue 12</p>
        <h1
          class="mb-0"
          style="color: white; font-size: clamp(2.5rem, 6vw, 4.25rem); letter-spacing: -0.04em; line-height: 1.02; font-weight: 600"
        >
          A photograph, and the words on top of it
        </h1>
        <p class="mb-0" style="color: rgb(255 255 255 / 82%); max-width: 32rem; font-size: 1.0625rem; line-height: 1.6">
          Swap the image for your own. The type stays at the bottom, over a gradient, so it reads on a light or a dark picture.
        </p>
        <button sbButton size="lg" class="gap-2">
          Read the story
          <svg lucideArrowRight></svg>
        </button>
      </div>
    </section>
  `,
  styles: `
    @layer custom {
      .hero {
        position: relative;
        display: flex;
        align-items: flex-end;
        min-height: 100vh;
        overflow: hidden;
        isolation: isolate;
      }

      .hero img {
        position: absolute;
        inset: 0;
        z-index: -2;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .hero::after {
        position: absolute;
        inset: 0;
        z-index: -1;
        content: "";
        background: linear-gradient(to top, oklch(0.15 0.02 270 / 94%) 0%, oklch(0.15 0.02 270 / 78%) 42%, oklch(0.15 0.02 270 / 18%) 100%);
      }
    }
  `,
})
export class HomePage {}
