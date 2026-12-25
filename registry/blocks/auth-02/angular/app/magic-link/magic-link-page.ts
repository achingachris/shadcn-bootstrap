import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, inject, signal } from "@angular/core";
import { LucideArrowLeft, LucideMail, LucideRefreshCw } from "@lucide/angular";

import { SbButton } from "@/components/ui/button";

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-magic-link-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideArrowLeft, LucideMail, LucideRefreshCw, SbButton],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
      <section class="w-100 d-flex flex-column gap-4" style="max-width: 34rem">
        <div class="d-flex align-items-center justify-content-between border-bottom pb-3">
          <span class="fw-semibold">Acme</span>
          <span class="fg-3 small" style="font-variant-numeric: tabular-nums">Expires in 15 min</span>
        </div>

        <div class="d-flex flex-column gap-3 pt-2">
          <svg lucideMail [size]="24" aria-hidden="true"></svg>
          <h1 class="mb-0" style="font-size: clamp(2.25rem, 5vw, 3.5rem); letter-spacing: -0.045em; line-height: 0.98">
            Check your mail.
          </h1>
          <p class="mb-0" style="font-size: 1.0625rem; line-height: 1.55">
            We sent a single-use sign-in link to
            <strong class="font-monospace fw-semibold">amina&#64;northwind.com</strong>. Open it on this device to
            continue straight to your workspace.
          </p>
        </div>

        <div class="d-flex flex-wrap align-items-center gap-3 pt-2">
          <a sbButton href="mailto:">Open mail app</a>
          <button sbButton type="button" variant="outline" [disabled]="seconds() > 0" (click)="resend()">
            <svg lucideRefreshCw [size]="15" aria-hidden="true"></svg>
            @if (seconds() > 0) {
              <span style="font-variant-numeric: tabular-nums">Resend in {{ seconds() }}s</span>
            } @else {
              Send a new link
            }
          </button>
        </div>

        @if (resentCount() > 0) {
          <p role="status" class="fg-3 small mb-0">
            Fresh link sent ({{ resentCount() }}). Older links are no longer valid.
          </p>
        }

        <dl class="d-flex flex-column gap-2 border-top pt-4 mb-0 small">
          <div class="d-flex flex-wrap justify-content-between gap-2">
            <dt class="fg-3 fw-normal">Not in your inbox?</dt>
            <dd class="mb-0">Check spam or search for “Acme sign-in”.</dd>
          </div>
          <div class="d-flex flex-wrap justify-content-between gap-2">
            <dt class="fg-3 fw-normal">Prefer another method?</dt>
            <dd class="mb-0">
              <a href="#">Sign in with a password or passkey</a>
            </dd>
          </div>
        </dl>

        <p class="mb-0 small">
          <a href="#" class="d-inline-flex align-items-center gap-1 fg-3 text-decoration-none">
            <svg lucideArrowLeft [size]="14" aria-hidden="true"></svg>
            Back to sign in
          </a>
        </p>
      </section>
    </main>
  `,
})
export class MagicLinkPage {
  protected readonly seconds = signal(30);
  protected readonly resentCount = signal(0);
  private timer: number | undefined;

  constructor() {
    // Browser only: window is not there during server rendering, so the countdown starts after the first render.
    afterNextRender(() => this.countDown());
    inject(DestroyRef).onDestroy(() => {
      if (this.timer !== undefined) window.clearInterval(this.timer);
    });
  }

  protected resend() {
    this.resentCount.update((count) => count + 1);
    this.seconds.set(30);
    this.countDown();
  }

  // Counts down to 0, one second at a time; with reduced motion it skips straight to 0.
  private countDown() {
    window.clearInterval(this.timer);
    if (this.seconds() <= 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      this.seconds.set(0);
      return;
    }
    this.timer = window.setInterval(() => {
      this.seconds.update((value) => (value > 0 ? value - 1 : 0));
      if (this.seconds() === 0) window.clearInterval(this.timer);
    }, 1000);
  }
}
