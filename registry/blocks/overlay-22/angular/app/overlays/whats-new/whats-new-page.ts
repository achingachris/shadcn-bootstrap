import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, inject, signal } from "@angular/core";
import { LucideSparkles } from "@lucide/angular";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbDialogImports } from "@/components/ui/dialog";

const highlights = [
  ["Faster CSV exports", "Billing exports finish in under a minute for Team plans."],
  ["Quieter notifications", "Digest mode batches non-urgent alerts into one morning email."],
  ["Audit trail filters", "Filter by actor, resource, and date without leaving the log."],
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-whats-new-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideSparkles, SbBadge, SbButton, SbDialogImports],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-7 py-9">
      <div class="mx-auto" style="max-width: 44rem">
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-5">
          <div>
            <p class="fg-3 small mb-2">Home</p>
            <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Welcome back</h1>
          </div>
          <sb-dialog id="overlay-22-whats-new">
            <button sbButton sbDialogTrigger variant="outline">
              <svg lucideSparkles [size]="15" aria-hidden="true"></svg>
              What's new
            </button>
            <dialog sbDialogContent style="width: min(100%, 28rem)">
              <sb-dialog-header>
                <div class="d-flex align-items-center gap-2 mb-1">
                  <h2 sbDialogTitle class="mb-0">What's new in 0.0.6</h2>
                  <span sbBadge variant="secondary">Mar 2026</span>
                </div>
                <p sbDialogDescription>Three highlights from this release. Skim now or reopen anytime.</p>
              </sb-dialog-header>
              <ol class="list-unstyled d-flex flex-column gap-3 mb-0">
                @for (highlight of highlights; track highlight[0]; let index = $index) {
                  <li class="d-flex gap-3 border-top pt-3">
                    <span class="fg-3 small" style="width: 1.5rem; font-variant-numeric: tabular-nums">{{ pad(index + 1) }}</span>
                    <div>
                      <p class="mb-1 fw-medium">{{ highlight[0] }}</p>
                      <p class="fg-3 small mb-0">{{ highlight[1] }}</p>
                    </div>
                  </li>
                }
              </ol>
              <sb-dialog-footer>
                <button sbButton sbDialogClose type="button">Got it</button>
              </sb-dialog-footer>
            </dialog>
          </sb-dialog>
        </div>

        <p class="fg-3 small mb-0">
          {{
            autoOpen()
              ? "The popup opened once on load so you can see the pattern; use the button to reopen it."
              : "Opening release notes…"
          }}
        </p>
      </div>
    </main>
  `,
})
export class WhatsNewPage {
  protected readonly highlights = highlights;
  protected readonly autoOpen = signal(false);

  constructor() {
    let timer: number | undefined;
    inject(DestroyRef).onDestroy(() => window.clearTimeout(timer));

    // Open the popup once shortly after load, so the pattern shows; the button reopens it.
    afterNextRender(() => {
      timer = window.setTimeout(() => {
        const el = document.getElementById("overlay-22-whats-new");
        if (!el) return;
        import("bootstrap").then(({ Dialog: BsDialog }) => {
          BsDialog.getOrCreateInstance(el).show();
          this.autoOpen.set(true);
        });
      }, 400);
    });
  }

  protected pad(value: number) {
    return String(value).padStart(2, "0");
  }
}
