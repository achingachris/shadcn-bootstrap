import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideArrowRight } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideArrowRight, SbButton],
  host: { class: "d-contents" },
  template: `
    <section class="hero">
      <div class="d-flex flex-column align-items-center gap-4" style="max-width: 40rem">
        <h1
          class="mb-0"
          style="color: white; font-size: clamp(2.5rem, 6vw, 4.25rem); letter-spacing: -0.04em; line-height: 1.02; font-weight: 600"
        >
          A background that moves, slowly
        </h1>
        <p class="mb-0" style="color: rgb(255 255 255 / 84%); font-size: 1.0625rem; line-height: 1.6">
          The gradient drifts behind the type. When the reader prefers less motion, it holds still.
        </p>
        <div class="d-flex flex-wrap justify-content-center gap-2">
          <button sbButton size="lg" class="gap-2">
            Get started
            <svg lucideArrowRight></svg>
          </button>
          <button
            sbButton
            size="lg"
            variant="outline"
            style="--bs-btn-color: white; --bs-btn-bg: transparent; --bs-btn-border-color: rgb(255 255 255 / 45%); --bs-btn-hover-color: white; --bs-btn-hover-bg: rgb(255 255 255 / 14%); --bs-btn-hover-border-color: white; --bs-btn-active-color: white; --bs-btn-active-bg: rgb(255 255 255 / 20%); --bs-btn-active-border-color: white"
          >
            See the still version
          </button>
        </div>
      </div>
    </section>
  `,
  styles: `
    @layer custom {
      .hero {
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 100vh;
        padding: 4rem 1.5rem;
        text-align: center;
        background: linear-gradient(120deg, oklch(0.32 0.12 280), oklch(0.42 0.14 230), oklch(0.38 0.16 330), oklch(0.3 0.1 250));
        background-size: 240% 240%;
        animation: header-drift 16s ease-in-out infinite;
      }

      @keyframes header-drift {
        0%,
        100% {
          background-position: 0% 40%;
        }

        50% {
          background-position: 100% 60%;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .hero {
          animation: none;
        }
      }
    }
  `,
})
export class HomePage {}
