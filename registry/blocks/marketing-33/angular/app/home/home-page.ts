import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  computed,
  inject,
  signal,
} from "@angular/core";

const start = 12 * 86400 + 4 * 3600 + 18 * 60;

function parts(total: number) {
  return [
    Math.floor(total / 86400),
    Math.floor((total % 86400) / 3600),
    Math.floor((total % 3600) / 60),
    total % 60,
  ];
}

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <p class="fg-3 mb-2">Spring release</p>
      <p
        class="mb-2 fw-semibold"
        role="timer"
        [attr.aria-label]="label()"
        style="font-size: clamp(3rem, 10vw, 6rem); letter-spacing: -0.06em; line-height: 0.9; font-variant-numeric: tabular-nums"
      >
        {{ clock() }}
      </p>
      <p class="mb-0">Days, hours, minutes, seconds.</p>
    </section>
  `,
})
export class HomePage {
  private readonly left = signal(start);

  protected readonly label = computed(() => {
    const [days, hours, minutes, seconds] = parts(this.left());
    return `${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`;
  });

  protected readonly clock = computed(() =>
    parts(this.left())
      .map((value) => String(value).padStart(2, "0"))
      .join(":"),
  );

  constructor() {
    const destroyRef = inject(DestroyRef);
    // In the browser only, like React's useEffect.
    afterNextRender(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const id = window.setInterval(() => this.left.update((value) => Math.max(0, value - 1)), 1000);
      destroyRef.onDestroy(() => window.clearInterval(id));
    });
  }
}
