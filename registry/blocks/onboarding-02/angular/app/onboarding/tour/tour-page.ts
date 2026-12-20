import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import {
  LucideArrowLeft,
  LucideArrowRight,
  LucideCheck,
  LucideDynamicIcon,
  LucideMail,
  LucideShieldCheck,
  LucideSparkles,
  LucideUsers,
} from "@lucide/angular";

import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbProgress } from "@/components/ui/progress";

const slides = [
  {
    icon: LucideSparkles,
    eyebrow: "Drafts",
    title: "Start with a plain note, not a ticket maze.",
    body: "Every project begins as one shared brief. Anyone on the team can read the context without hunting through chat.",
    metric: "1 brief per project",
    note: "No required fields to open a draft.",
  },
  {
    icon: LucideShieldCheck,
    eyebrow: "Reviews",
    title: "Keep comments next to the line they change.",
    body: "Reviewers approve in one click, and the decision stays pinned to the version that shipped.",
    metric: "Inline sign-off",
    note: "Every approval records who and when.",
  },
  {
    icon: LucideMail,
    eyebrow: "Friday note",
    title: "Close the week without building a slide deck.",
    body: "Acme gathers what shipped and what is blocked into one calm weekly letter you can edit before sending.",
    metric: "Sent Fridays at 16:00",
    note: "Skip or reschedule any week.",
  },
  {
    icon: LucideUsers,
    eyebrow: "Guests",
    title: "Invite clients to one project, nothing else.",
    body: "External reviewers see only the brief you share. Internal notes and other workspaces stay private.",
    metric: "Scoped access",
    note: "Revoke a guest link in one click.",
  },
];

// Each slide's icon comes from its data, so it renders through Lucide's dynamic icon (svg[lucideIcon]).
// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-tour-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideArrowLeft, LucideArrowRight, LucideCheck, LucideDynamicIcon, SbButton, SbRow, SbCol, SbProgress],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 d-flex flex-column justify-content-between p-7 md:p-11">
      <header class="d-flex flex-column gap-3 mx-auto w-100" style="max-width: 56rem">
        <div class="d-flex align-items-center justify-content-between gap-3">
          <span class="fw-semibold">Acme</span>
          <div class="d-flex align-items-center gap-3">
            <span class="fg-3 small" style="font-variant-numeric: tabular-nums">0{{ index() + 1 }} / 0{{ slides.length }}</span>
            <button sbButton type="button" variant="ghost" size="sm" (click)="finished.set(true)">Skip tour</button>
          </div>
        </div>
        <sb-progress [value]="progress()" aria-label="Onboarding tour progress" />
      </header>

      <section class="mx-auto w-100 my-5" style="max-width: 56rem">
        @if (finished()) {
          <div role="status" class="border-top border-bottom py-7 d-flex flex-column align-items-start gap-3">
            <svg lucideCheck [size]="24" aria-hidden="true"></svg>
            <h1 class="h2 mb-0" style="letter-spacing: -0.04em">You are ready to jump in.</h1>
            <p class="fg-3 mb-0" style="max-width: 30rem">
              You can reopen this walkthrough anytime from the help menu.
            </p>
            <div class="d-flex gap-2 pt-2">
              <a sbButton href="#">Open workspace</a>
              <button sbButton type="button" variant="outline" (click)="replay()">Replay tour</button>
            </div>
          </div>
        } @else {
          <div sbRow [gutter]="6" class="align-items-center">
            <div sbCol [span]="12" [lg]="6">
              <div
                class="bg-1 border p-6 md:p-7 d-flex flex-column justify-content-between"
                style="min-height: 19rem; border-radius: calc(var(--radius) + 6px)"
              >
                <div class="d-flex align-items-center justify-content-between">
                  <span
                    class="d-inline-flex align-items-center justify-content-center border bg-body"
                    style="width: 2.75rem; height: 2.75rem; border-radius: var(--radius)"
                  >
                    <svg [lucideIcon]="slide().icon" [size]="20" aria-hidden="true"></svg>
                  </span>
                  <span class="fg-3 small font-monospace">0{{ index() + 1 }}</span>
                </div>
                <div class="border-top pt-4">
                  <p class="fw-semibold mb-1" style="font-size: 1.5rem; letter-spacing: -0.03em">{{ slide().metric }}</p>
                  <p class="fg-3 small mb-0">{{ slide().note }}</p>
                </div>
              </div>
            </div>

            <div sbCol [span]="12" [lg]="6">
              <div class="d-flex flex-column gap-3">
                <p class="fg-3 small mb-0">{{ slide().eyebrow }}</p>
                <h1 class="mb-0" style="font-size: clamp(1.85rem, 3.5vw, 2.75rem); letter-spacing: -0.04em; line-height: 1.04">
                  {{ slide().title }}
                </h1>
                <p class="fg-3 mb-0" style="font-size: 1.0625rem; line-height: 1.55">{{ slide().body }}</p>
              </div>
            </div>
          </div>
        }
      </section>

      <footer
        class="mx-auto w-100 border-top pt-4 d-flex flex-wrap align-items-center justify-content-between gap-3"
        style="max-width: 56rem"
      >
        <button sbButton type="button" variant="outline" [disabled]="finished() || index() === 0" (click)="back()">
          <svg lucideArrowLeft [size]="15" aria-hidden="true"></svg>
          Back
        </button>

        <div class="d-flex align-items-center gap-2" role="group" aria-label="Tour slides">
          @for (item of slides; track item.eyebrow; let i = $index) {
            <button
              type="button"
              [attr.aria-label]="'Slide ' + (i + 1) + ': ' + item.eyebrow"
              [attr.aria-current]="isCurrent(i) ? 'step' : null"
              style="height: 0.5rem; padding: 0; border: 0; border-radius: 999px; cursor: pointer"
              [style.width]="isCurrent(i) ? '1.75rem' : '0.5rem'"
              [style.background]="isCurrent(i) ? 'var(--foreground)' : 'var(--border)'"
              (click)="goTo(i)"
            ></button>
          }
        </div>

        <button sbButton type="button" [disabled]="finished()" (click)="next()">
          {{ isLast() ? "Finish" : "Next" }}
          <svg lucideArrowRight [size]="15" aria-hidden="true"></svg>
        </button>
      </footer>
    </main>
  `,
})
export class TourPage {
  protected readonly slides = slides;
  protected readonly index = signal(0);
  protected readonly finished = signal(false);

  protected readonly slide = computed(() => slides[this.index()]!);
  protected readonly isLast = computed(() => this.index() === slides.length - 1);
  protected readonly progress = computed(() => ((this.index() + 1) / slides.length) * 100);

  protected isCurrent(i: number) {
    return !this.finished() && i === this.index();
  }

  protected back() {
    this.index.update((value) => Math.max(0, value - 1));
  }

  protected next() {
    if (this.isLast()) this.finished.set(true);
    else this.index.update((value) => value + 1);
  }

  protected goTo(i: number) {
    this.finished.set(false);
    this.index.set(i);
  }

  protected replay() {
    this.finished.set(false);
    this.index.set(0);
  }
}
