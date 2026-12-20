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
              Draw the idea before the interface
            </h1>
            <p class="fg-3 mb-0" style="max-width: 32rem; font-size: 1.0625rem; line-height: 1.6">
              An illustration carries the right side. It is drawn in the page, so it stays sharp and follows the theme.
            </p>
            <button sbButton size="lg" class="gap-2">
              Start sketching
              <svg lucideArrowRight></svg>
            </button>
          </div>
        </div>
        <div sbCol [span]="12" [lg]="6">
          <svg viewBox="0 0 480 360" role="img" aria-label="Abstract shapes suggesting a page layout" class="w-100" style="max-width: 32rem">
            <rect width="480" height="360" rx="28" fill="var(--muted)" />
            <rect x="36" y="36" width="190" height="128" rx="18" fill="var(--background)" stroke="var(--border)" />
            <rect x="56" y="58" width="86" height="10" rx="5" fill="var(--foreground)" opacity="0.85" />
            <rect x="56" y="80" width="140" height="8" rx="4" fill="var(--muted-foreground)" opacity="0.55" />
            <rect x="56" y="98" width="110" height="8" rx="4" fill="var(--muted-foreground)" opacity="0.35" />
            <rect x="56" y="124" width="72" height="22" rx="11" fill="var(--foreground)" />
            <circle cx="340" cy="132" r="78" fill="var(--background)" stroke="var(--border)" />
            <circle cx="340" cy="132" r="42" fill="none" stroke="var(--foreground)" stroke-width="10" />
            <rect x="36" y="186" width="408" height="138" rx="18" fill="var(--background)" stroke="var(--border)" />
            <rect x="58" y="210" width="120" height="86" rx="12" fill="var(--muted)" />
            <rect x="196" y="210" width="220" height="12" rx="6" fill="var(--foreground)" opacity="0.8" />
            <rect x="196" y="234" width="180" height="8" rx="4" fill="var(--muted-foreground)" opacity="0.45" />
            <rect x="196" y="252" width="150" height="8" rx="4" fill="var(--muted-foreground)" opacity="0.3" />
            <rect x="196" y="274" width="64" height="8" rx="4" fill="var(--foreground)" opacity="0.55" />
          </svg>
        </div>
      </div>
    </section>
  `,
})
export class HomePage {}
