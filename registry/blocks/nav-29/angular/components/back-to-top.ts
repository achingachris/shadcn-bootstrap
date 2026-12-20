import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, inject, signal } from "@angular/core";
import { LucideArrowUp } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";

const sections = ["Start", "Middle", "Further down", "The end"];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-back-to-top",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, LucideArrowUp],
  host: { class: "d-contents" },
  template: `
    <div>
      @for (title of sections; track title) {
        <section class="d-flex flex-column gap-3 p-7" style="min-height: 70vh">
          <h1 class="h3 mb-0">{{ title }}</h1>
          <p class="fg-3 mb-0" style="max-width: 36rem">
            Scroll down. A button appears at the end of the screen and returns you to the top.
          </p>
          <div class="bg-1 rounded-7 flex-grow-1"></div>
        </section>
      }
      @if (visible()) {
        <button
          sbButton
          type="button"
          size="icon-lg"
          class="position-fixed end-0 bottom-0 m-4 z-3 rounded-circle shadow-sm"
          aria-label="Back to top"
          (click)="toTop()"
        >
          <svg lucideArrowUp></svg>
        </button>
      }
    </div>
  `,
})
export class BackToTop {
  protected readonly sections = sections;
  protected readonly visible = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);
    // Browser only: listen once rendered, stop when the component goes away.
    afterNextRender(() => {
      const onScroll = () => this.visible.set(window.scrollY > 240);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      destroyRef.onDestroy(() => window.removeEventListener("scroll", onScroll));
    });
  }

  protected toTop() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }
}
