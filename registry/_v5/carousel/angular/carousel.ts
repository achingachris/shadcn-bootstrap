import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  linkedSignal,
  output,
  signal,
} from "@angular/core";
import type { Carousel as BootstrapCarousel } from "bootstrap";
import { buttonVariants, type ButtonSize, type ButtonVariant } from "./button";

/** Bootstrap's Carousel instance: next(), prev(), to(index), pause(), cycle(); events slide.bs.carousel / slid.bs.carousel. */
export type CarouselApi = BootstrapCarousel;

export type CarouselOptions = {
  /** Wrap around seamlessly. Off by default: the buttons disable at each end, like shadcn. */
  loop?: boolean;
  /** "center" snaps the current slide to the middle (pair it with several slides per view). */
  align?: "start" | "center";
};

let nextId = 0;

/**
 * <sb-carousel class="carousel-items-2 carousel-items-lg-3" (api)="api = $event">
 *   <sb-carousel-content>
 *     <sb-carousel-item>…</sb-carousel-item>
 *   </sb-carousel-content>
 *   <button sbCarouselPrevious></button>
 *   <button sbCarouselNext></button>
 *   <button sbCarouselPlayPause></button>
 * </sb-carousel>
 * Bootstrap's Carousel plugin (loaded client-side after render) drives the buttons, arrow keys and
 * autoplay. Gap between several slides per view: style="--sb-carousel-gap: 0.25rem".
 */
@Component({
  selector: "sb-carousel",
  host: {
    class: "carousel slide",
    "data-slot": "carousel",
    role: "region",
    "aria-roledescription": "carousel",
    "[id]": "id",
    "[attr.aria-label]": "ariaLabel()",
    "[attr.data-bs-interval]": "typeof autoplay() === 'number' ? autoplay() : null",
    "[class.carousel-center]": "opts()?.align === 'center'",
  },
  template: "<ng-content />",
})
export class SbCarousel {
  readonly opts = input<CarouselOptions>();
  /** true (every 5s) or the delay in ms. Pauses on hover. */
  readonly autoplay = input<boolean | number>(false);
  readonly api = output<CarouselApi>();
  readonly ariaLabel = input("Carousel", { alias: "aria-label" });
  readonly loop = computed(() => this.opts()?.loop ?? false);
  readonly id: string;

  /** Whether the slides advance on their own: starts as `autoplay`, and <button sbCarouselPlayPause> flips it. */
  readonly playing = linkedSignal(() => !!this.autoplay());
  readonly canScrollPrev = computed(() => this.loop() || !this.ends().start);
  readonly canScrollNext = computed(() => this.loop() || !this.ends().end);
  private readonly ends = signal({ start: true, end: false });
  private readonly instance = signal<BootstrapCarousel | undefined>(undefined);
  private readonly el: HTMLElement = inject(ElementRef).nativeElement;

  constructor() {
    const el = this.el;
    this.id = el.id || `sb-carousel-${nextId++}`;
    let destroyed = false;
    afterNextRender(async () => {
      el.addEventListener("slide.bs.carousel", (event) => this.onSlide(event));
      const { Carousel } = await import("bootstrap");
      if (destroyed) return;
      // Bootstrap needs a current slide to start from.
      if (!el.querySelector(".carousel-item.active")) this.slides()[0]?.classList.add("active");
      this.update(this.slides().findIndex((slide) => slide.classList.contains("active")));
      // `pause` is off because the effect below stops and restarts the timer.
      const instance = Carousel.getOrCreateInstance(el, { pause: false, wrap: this.loop() });
      this.instance.set(instance);
      this.api.emit(instance);
    });
    effect((onCleanup) => {
      const instance = this.instance();
      if (!instance || !this.playing()) return;
      const pause = (event: PointerEvent) => event.pointerType === "mouse" && instance.pause();
      const cycle = () => instance.cycle();
      if (!el.matches(":hover")) cycle();
      el.addEventListener("pointerenter", pause);
      el.addEventListener("pointerleave", cycle);
      onCleanup(() => {
        el.removeEventListener("pointerenter", pause);
        el.removeEventListener("pointerleave", cycle);
        instance.pause();
      });
    });
    inject(DestroyRef).onDestroy(() => {
      destroyed = true;
      const instance = this.instance();
      if (!instance) return;
      // Bootstrap still finishes a slide after the element is gone, and needs its instance for that.
      if (!el.querySelector(".carousel-item-start, .carousel-item-end")) instance.dispose();
      else el.addEventListener("slid.bs.carousel", () => instance.dispose(), { once: true });
    });
  }

  private slides() {
    return [...this.el.querySelectorAll(".carousel-item")];
  }

  /** With several slides per view, the last position is the one that shows the last slide. */
  private last() {
    const perView = Number(getComputedStyle(this.el).getPropertyValue("--sb-carousel-items")) || 1;
    return this.slides().length - (this.opts()?.align === "center" ? 1 : perView);
  }

  private update(index: number) {
    this.ends.set({ start: index <= 0, end: index >= this.last() });
  }

  private onSlide(event: Event) {
    if (event.target !== this.el) return;
    const { from, to } = event as unknown as BootstrapCarousel.Event;
    const last = this.last();
    if (to <= last) return this.update(to);
    event.preventDefault();
    if (from < last) this.instance()?.to(last);
    else if (this.loop()) this.instance()?.to(0);
  }
}

@Component({ selector: "sb-carousel-content", host: { class: "carousel-inner", "data-slot": "carousel-content" }, template: "<ng-content />" })
export class SbCarouselContent {}

@Component({
  selector: "sb-carousel-item",
  host: { class: "carousel-item", "data-slot": "carousel-item", role: "group", "aria-roledescription": "slide" },
  template: "<ng-content />",
})
export class SbCarouselItem {}

@Component({
  selector: "button[sbCarouselPrevious]",
  host: {
    type: "button",
    "data-slot": "carousel-previous",
    "data-bs-slide": "prev",
    "[class]": "classes()",
    "[attr.data-bs-target]": "'#' + carousel.id",
    "[disabled]": "!carousel.canScrollPrev()",
  },
  template: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></svg><span class="visually-hidden">Previous slide</span>`,
})
export class SbCarouselPrevious {
  readonly variant = input<ButtonVariant>("outline");
  readonly size = input<ButtonSize>("icon-sm");
  protected readonly carousel = inject(SbCarousel);
  protected readonly classes = computed(() => `${buttonVariants({ variant: this.variant(), size: this.size() })} carousel-previous`);
}

@Component({
  selector: "button[sbCarouselNext]",
  host: {
    type: "button",
    "data-slot": "carousel-next",
    "data-bs-slide": "next",
    "[class]": "classes()",
    "[attr.data-bs-target]": "'#' + carousel.id",
    "[disabled]": "!carousel.canScrollNext()",
  },
  template: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg><span class="visually-hidden">Next slide</span>`,
})
export class SbCarouselNext {
  readonly variant = input<ButtonVariant>("outline");
  readonly size = input<ButtonSize>("icon-sm");
  protected readonly carousel = inject(SbCarousel);
  protected readonly classes = computed(() => `${buttonVariants({ variant: this.variant(), size: this.size() })} carousel-next`);
}

/** Stops and restarts `autoplay` (WCAG 2.2.2). Place it inside <sb-carousel>. */
@Component({
  selector: "button[sbCarouselPlayPause]",
  host: {
    type: "button",
    "data-slot": "carousel-play-pause",
    "[class]": "classes()",
    "[attr.aria-label]": "carousel.playing() ? 'Pause slides' : 'Play slides'",
    "(click)": "carousel.playing.set(!carousel.playing())",
  },
  template: `<svg class="carousel-pause-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="14" y="4" width="4" height="16" rx="1" /><rect x="6" y="4" width="4" height="16" rx="1" /></svg><svg class="carousel-play-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3" /></svg>`,
})
export class SbCarouselPlayPause {
  readonly variant = input<ButtonVariant>("outline");
  readonly size = input<ButtonSize>("icon-sm");
  protected readonly carousel = inject(SbCarousel);
  protected readonly classes = computed(
    () =>
      `${buttonVariants({ variant: this.variant(), size: this.size() })} carousel-play-pause${this.carousel.playing() ? "" : " paused"}`,
  );
}

export const SbCarouselImports = [SbCarousel, SbCarouselContent, SbCarouselItem, SbCarouselPrevious, SbCarouselNext, SbCarouselPlayPause] as const;
