import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideArrowRight } from "@lucide/angular";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideArrowRight, SbBadge, SbButton],
  host: { class: "d-contents" },
  template: `
    <div class="d-flex min-vh-100 flex-column">
      <header class="banner border-bottom">
        <div class="d-flex flex-column align-items-start gap-3 px-7 py-7" style="max-width: 44rem">
          <span sbBadge variant="outline">Spring release</span>
          <h1 class="h2 mb-0">The spring release is ready</h1>
          <p class="fg-3 mb-0">
            A banner is shorter than a hero. It announces the page, then gets out of the way so the catalog can start.
          </p>
          <div class="d-flex flex-wrap gap-2">
            <button sbButton class="gap-2">
              See what changed
              <svg lucideArrowRight></svg>
            </button>
            <button sbButton variant="outline">Remind me later</button>
          </div>
        </div>
      </header>
      <main class="d-flex flex-column gap-3 p-7">
        <h2 class="h4 mb-0">Catalog</h2>
        <p class="fg-3 mb-0" style="max-width: 36rem">
          The rest of the page is the thing the banner was introducing.
        </p>
        <div class="bg-1 rounded-7" style="min-height: 14rem"></div>
      </main>
    </div>
  `,
  styles: `
    @layer custom {
      .banner {
        background:
          radial-gradient(circle at 100% 0%, oklch(0.55 0.14 250 / 28%), transparent 42%),
          linear-gradient(180deg, var(--muted), transparent);
      }
    }
  `,
})
export class HomePage {}
