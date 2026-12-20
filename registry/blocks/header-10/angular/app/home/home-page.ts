import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  viewChild,
} from "@angular/core";
import { SbButton } from "@/components/ui/button";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton],
  host: { class: "d-contents" },
  template: `
    <div>
      <section class="hero">
        <div #backdrop class="backdrop" aria-hidden="true"></div>
        <div class="position-relative d-flex flex-column align-items-start gap-4 p-7" style="max-width: 40rem">
          <h1
            class="mb-0"
            style="color: white; font-size: clamp(2.5rem, 6vw, 4rem); letter-spacing: -0.04em; line-height: 1.05; font-weight: 600"
          >
            The picture stays as the page moves
          </h1>
          <p class="mb-0" style="color: rgb(255 255 255 / 84%); font-size: 1.0625rem">
            Scroll this preview. The background lags behind the words. Reduced motion keeps it fixed.
          </p>
          <button sbButton size="lg">Keep reading</button>
        </div>
      </section>
      <main class="d-flex flex-column gap-3 p-7" style="min-height: 90vh">
        <h2 class="h4 mb-0">Further down the page</h2>
        <p class="fg-3 mb-0" style="max-width: 36rem">
          The rest of the page is ordinary. The photograph only behaves differently while it is still in view.
        </p>
        <div class="bg-1 rounded-7 flex-grow-1"></div>
      </main>
    </div>
  `,
  styles: `
    @layer custom {
      .hero {
        position: relative;
        display: flex;
        align-items: flex-end;
        min-height: 100vh;
        overflow: hidden;
      }

      .backdrop {
        position: absolute;
        inset: -25% 0;
        background:
          linear-gradient(to top, oklch(0.14 0.02 270 / 78%), transparent 48%),
          radial-gradient(circle at 18% 30%, oklch(0.62 0.12 220), transparent 36%),
          radial-gradient(circle at 78% 70%, oklch(0.55 0.14 40), transparent 40%),
          oklch(0.26 0.04 255);
        will-change: transform;
      }
    }
  `,
})
export class HomePage {
  private readonly backdrop = viewChild.required<ElementRef<HTMLDivElement>>("backdrop");

  constructor() {
    let onScroll: (() => void) | undefined;
    // Browser only: the backdrop follows the scroll at a third of its speed, or holds still for reduced motion.
    afterNextRender(() => {
      const media = window.matchMedia("(prefers-reduced-motion: reduce)");
      onScroll = () => {
        const node: HTMLDivElement = this.backdrop().nativeElement;
        node.style.transform = media.matches ? "none" : `translate3d(0, ${window.scrollY * 0.35}px, 0)`;
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    });
    inject(DestroyRef).onDestroy(() => {
      if (onScroll) window.removeEventListener("scroll", onScroll);
    });
  }
}
