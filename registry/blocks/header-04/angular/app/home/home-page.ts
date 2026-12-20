import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucidePause, LucidePlay } from "@lucide/angular";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucidePause, LucidePlay],
  host: { class: "d-contents" },
  template: `
    <section class="stage" [attr.data-playing]="playing() || null">
      <div class="poster" aria-hidden="true"></div>
      <button
        type="button"
        class="play"
        [attr.aria-pressed]="playing()"
        [attr.aria-label]="playing() ? 'Pause the film' : 'Play the film'"
        (click)="playing.set(!playing())"
      >
        @if (playing()) {
          <svg lucidePause></svg>
        } @else {
          <svg lucidePlay></svg>
        }
      </button>
      <div class="d-flex flex-column gap-2 p-7" style="max-width: 36rem">
        <p class="mb-0 small" style="color: rgb(255 255 255 / 72%)">
          {{ playing() ? "Playing, 0:12" : "2 min 40 sec" }}
        </p>
        <h1
          class="mb-0"
          style="color: white; font-size: clamp(2.25rem, 5vw, 3.5rem); letter-spacing: -0.035em; line-height: 1.05; font-weight: 600"
        >
          A film behind the headline
        </h1>
        <p class="mb-0" style="color: rgb(255 255 255 / 82%)">
          The play control sits on the poster. Point the block at your own video when you have a file to show.
        </p>
      </div>
    </section>
  `,
  styles: `
    @layer custom {
      .stage {
        position: relative;
        display: flex;
        align-items: flex-end;
        min-height: 100vh;
        overflow: hidden;
        background: oklch(0.16 0.02 270);
      }

      .poster {
        position: absolute;
        inset: -10%;
        background:
          radial-gradient(circle at 28% 38%, oklch(0.58 0.14 250 / 90%), transparent 42%),
          radial-gradient(circle at 72% 62%, oklch(0.48 0.16 20 / 75%), transparent 40%),
          oklch(0.2 0.03 270);
        transition: transform 12s linear;
      }

      .stage[data-playing] .poster {
        transform: scale(1.12);
      }

      .play {
        position: absolute;
        top: 50%;
        left: 50%;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 4.5rem;
        height: 4.5rem;
        padding: 0;
        color: white;
        background: oklch(1 0 0 / 16%);
        border: 1px solid oklch(1 0 0 / 35%);
        border-radius: 999px;
        transform: translate(-50%, -50%);
        backdrop-filter: blur(8px);
      }

      .play:hover {
        background: oklch(1 0 0 / 24%);
      }

      .play:focus-visible {
        outline: 2px solid white;
        outline-offset: 3px;
      }

      @media (prefers-reduced-motion: reduce) {
        .poster {
          transition: none;
        }
      }
    }
  `,
})
export class HomePage {
  protected readonly playing = signal(false);
}
