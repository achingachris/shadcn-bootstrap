import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideArrowRight } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideArrowRight, SbButton, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <section class="d-flex min-vh-100 align-items-center px-7 py-11">
      <div sbRow [gutter]="7" class="align-items-center w-100">
        <div sbCol [span]="12" [lg]="6">
          <div class="d-flex flex-column align-items-start gap-4">
            <h1 class="mb-0" style="font-size: clamp(2.25rem, 4vw, 3.5rem); letter-spacing: -0.035em; line-height: 1.08; font-weight: 600">
              The promise, then the code
            </h1>
            <p class="fg-3 mb-0" style="max-width: 32rem; font-size: 1.0625rem; line-height: 1.6">
              A short sample beside the headline. Useful when the reader came to see how little they have to write.
            </p>
            <button sbButton size="lg" class="gap-2">
              Copy the starter
              <svg lucideArrowRight></svg>
            </button>
          </div>
        </div>
        <div sbCol [span]="12" [lg]="6">
          <div class="window">
            <div class="bar">
              <span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>
              hero.tsx
            </div>
            <pre class="code"><code>{{ snippet }}</code></pre>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    @layer custom {
      .window {
        overflow: hidden;
        color: oklch(92% 0 0deg);
        background: oklch(0.18 0.01 270);
        border: 1px solid oklch(1 0 0 / 10%);
        border-radius: calc(var(--radius) + 6px);
        box-shadow: 0 24px 48px oklch(0 0 0 / 16%);
      }

      .bar {
        display: flex;
        gap: 0.75rem;
        align-items: center;
        height: 2.25rem;
        padding-inline: 0.875rem;
        font-family: var(--font-mono);
        font-size: 0.75rem;
        color: oklch(75% 0 0deg);
        border-bottom: 1px solid oklch(1 0 0 / 8%);
      }

      .dots {
        display: flex;
        gap: 0.35rem;
      }

      .dots i {
        width: 0.5rem;
        height: 0.5rem;
        background: oklch(1 0 0 / 22%);
        border-radius: 999px;
      }

      .code {
        padding: 1.25rem 1.5rem;
        margin: 0;
        overflow: auto;
        font-family: var(--font-mono);
        font-size: 0.8125rem;
        line-height: 1.7;
        color: oklch(92% 0 0deg);
      }
    }
  `,
})
export class HomePage {
  // Kept out of the template: Angular would read its braces and @ as template syntax.
  protected readonly snippet = `import { Button } from "@/components/ui/button"

export function Start() {
  return (
    <Button size="lg">
      Get started
    </Button>
  )
}`;
}
