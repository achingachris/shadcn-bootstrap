import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  computed,
  inject,
  signal,
} from "@angular/core";
import { LucideCheck, LucideCopy } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";

const CODE = "SPRING20";
const END_AT = Date.now() + 1000 * 60 * 60 * 18 + 1000 * 60 * 42;

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function remaining(endAt: number) {
  const ms = Math.max(0, endAt - Date.now());
  const total = Math.floor(ms / 1000);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return { hours, minutes, seconds, done: ms === 0 };
}

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-promo-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheck, LucideCopy, SbButton],
  host: { class: "d-contents" },
  template: `
    <section
      class="px-4 py-5 md:px-7 d-flex flex-wrap align-items-center justify-content-between gap-4 border-bottom"
      style="background: var(--foreground); color: var(--background)"
      aria-live="polite"
    >
      <div class="d-flex flex-column gap-1">
        <p class="small mb-0 text-uppercase" style="letter-spacing: 0.08em; color: inherit; opacity: 0.7">Limited offer</p>
        <h1 class="h4 mb-0" style="letter-spacing: -0.03em; color: inherit">20% off with code {{ code }}</h1>
        <p class="mb-0 small" style="color: inherit; opacity: 0.8">
          {{ time().done ? "This offer has ended." : "Applies to full-price styles until the timer ends." }}
        </p>
      </div>

      <div class="d-flex flex-wrap align-items-center gap-3">
        <div
          class="d-flex gap-2"
          style="font-variant-numeric: tabular-nums; letter-spacing: -0.02em"
          [attr.aria-label]="time().hours + ' hours, ' + time().minutes + ' minutes, ' + time().seconds + ' seconds remaining'"
        >
          @for (part of parts(); track part.label) {
            <div class="text-center" style="min-width: 3rem">
              <div class="fs-xl fw-semibold" style="color: inherit">{{ pad(part.value) }}</div>
              <div class="small text-uppercase" style="color: inherit; opacity: 0.65">{{ part.label }}</div>
            </div>
          }
        </div>
        <button
          sbButton
          type="button"
          size="sm"
          [disabled]="time().done"
          style="--bs-btn-color: var(--foreground); --bs-btn-bg: var(--background); --bs-btn-border-color: var(--background); --bs-btn-hover-color: var(--background); --bs-btn-hover-bg: transparent; --bs-btn-hover-border-color: var(--background); --bs-btn-disabled-color: var(--foreground); --bs-btn-disabled-bg: var(--background); --bs-btn-disabled-border-color: var(--background)"
          [style.opacity]="time().done ? 0.5 : 1"
          (click)="copyCode()"
        >
          @if (copied()) {
            <svg lucideCheck [size]="14" aria-hidden="true"></svg>
          } @else {
            <svg lucideCopy [size]="14" aria-hidden="true"></svg>
          }
          {{ copied() ? "Copied" : "Copy code" }}
        </button>
      </div>
    </section>
  `,
})
export class PromoPage {
  protected readonly code = CODE;
  protected readonly pad = pad;
  protected readonly time = signal(remaining(END_AT));
  protected readonly copied = signal(false);

  protected readonly parts = computed(() => {
    const time = this.time();
    return [
      { label: "hrs", value: time.hours },
      { label: "min", value: time.minutes },
      { label: "sec", value: time.seconds },
    ];
  });

  constructor() {
    let interval: number | undefined;
    // Browser only, like React's useEffect: no timer during server rendering.
    afterNextRender(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;
      interval = window.setInterval(() => this.time.set(remaining(END_AT)), 1000);
    });
    inject(DestroyRef).onDestroy(() => {
      if (interval !== undefined) window.clearInterval(interval);
    });
  }

  protected async copyCode() {
    try {
      await navigator.clipboard.writeText(CODE);
      this.copied.set(true);
      window.setTimeout(() => this.copied.set(false), 1500);
    } catch {
      this.copied.set(false);
    }
  }
}
