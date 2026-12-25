import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { SbImage } from "@/components/ui/image";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-before-after-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbImage],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div class="mx-auto d-flex flex-column gap-4" style="max-width: 48rem">
        <header>
          <h1 class="h2 mb-2" style="letter-spacing: -0.03em">Before and after</h1>
          <p class="fg-3 mb-0">
            Drag the handle to compare the two frames. Labels stay fixed so the cut never hides which side is which.
          </p>
        </header>

        <div class="frame" [style.--reveal]="reveal() + '%'">
          <div class="layer" [attr.aria-hidden]="reveal() === 100">
            <img sbImage fluid src="/placeholder.svg" alt="Before: the storefront with the old signage" />
          </div>
          <div class="layer after" [attr.aria-hidden]="reveal() === 0">
            <img sbImage fluid src="/placeholder.svg" alt="After: the storefront with the new facade" />
          </div>
          <span class="label label-before">Before</span>
          <span class="label label-after">After</span>
          <div class="handle" aria-hidden="true"></div>
          <input
            class="range"
            type="range"
            min="0"
            max="100"
            [value]="reveal()"
            aria-label="Compare before and after"
            [attr.aria-valuetext]="reveal() + '% after revealed'"
            (input)="onInput($event)"
          />
        </div>
      </div>
    </section>
  `,
  styles: `
    @layer custom {
      .frame {
        position: relative;
        overflow: hidden;
        border: 1px solid var(--border);
        aspect-ratio: 16 / 10;
        background: var(--background);
        user-select: none;
      }

      .layer {
        position: absolute;
        inset: 0;
      }

      .layer img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .after {
        clip-path: inset(0 0 0 var(--reveal, 50%));
      }

      .handle {
        position: absolute;
        top: 0;
        bottom: 0;
        left: var(--reveal, 50%);
        width: 2px;
        background: var(--foreground);
        transform: translateX(-50%);
        pointer-events: none;
      }

      .handle::before {
        content: "";
        position: absolute;
        top: 50%;
        left: 50%;
        width: 2.5rem;
        height: 2.5rem;
        border: 2px solid var(--foreground);
        border-radius: 999px;
        background: var(--background);
        transform: translate(-50%, -50%);
      }

      .label {
        position: absolute;
        top: 0.75rem;
        z-index: 1;
        padding: 0.25rem 0.5rem;
        border: 1px solid var(--border);
        background: var(--background);
        font-size: 0.75rem;
        font-weight: 600;
        letter-spacing: 0.04em;
        text-transform: uppercase;
      }

      .label-before {
        left: 0.75rem;
      }

      .label-after {
        right: 0.75rem;
      }

      .range {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        margin: 0;
        opacity: 0;
        cursor: ew-resize;
      }
    }
  `,
})
export class BeforeAfterPage {
  protected readonly reveal = signal(50);

  protected onInput(event: Event) {
    this.reveal.set((event.target as HTMLInputElement).valueAsNumber);
  }
}
