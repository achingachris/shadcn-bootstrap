"use client";

import * as React from "react";
import type { Carousel as BootstrapCarousel } from "bootstrap";
import { cn } from "@/lib/utils";
import { Button, type ButtonSize, type ButtonVariant } from "@/components/ui/button";

/** Bootstrap's Carousel instance: next(), prev(), to(index), pause(), cycle(); events slide.bs.carousel / slid.bs.carousel. */
type CarouselApi = BootstrapCarousel;

type CarouselOptions = {
  /** Wrap around seamlessly. Off by default: the buttons disable at each end, like shadcn. */
  loop?: boolean;
  /** "center" snaps the current slide to the middle (pair it with several slides per view). */
  align?: "start" | "center";
};

type CarouselContextValue = {
  id: string;
  loop: boolean;
  autoplay: boolean;
  playing: boolean;
  setPlaying: (playing: boolean) => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
};

const CarouselContext = React.createContext<CarouselContextValue | null>(null);

function useCarousel() {
  const ctx = React.useContext(CarouselContext);
  if (!ctx) throw new Error("useCarousel must be used within a <Carousel />");
  return ctx;
}

type CarouselProps = React.ComponentProps<"div"> & {
  opts?: CarouselOptions;
  /** Advance on a timer: true (every 5s) or the delay in ms. Pauses on hover. */
  autoplay?: boolean | number;
  setApi?: (api: CarouselApi) => void;
};

/**
 * Bootstrap's Carousel plugin. Slides per view: className="carousel-items-2 carousel-items-lg-3".
 * Gap between those slides: style={{ "--sb-carousel-gap": "0.25rem" }}.
 */
function Carousel({ className, id, opts, autoplay, setApi, ref, ...props }: CarouselProps) {
  // useId() can hold characters that are not valid in a selector (":r0:" in React 19.0), and the
  // id is used as one in data-bs-target, so keep only word characters.
  const autoId = React.useId().replace(/[^\w-]/g, "");
  const carouselId = id ?? `carousel-${autoId}`;
  const loop = opts?.loop ?? false;
  const center = opts?.align === "center";
  const root = React.useRef<HTMLDivElement>(null);
  const setApiRef = React.useRef(setApi);
  setApiRef.current = setApi;
  const [api, setApiState] = React.useState<CarouselApi>();
  const [playing, setPlaying] = React.useState(!!autoplay);
  const [ends, setEnds] = React.useState({ start: true, end: false });

  // Bootstrap's JS reads `document`, so it loads on the client, after mount.
  React.useEffect(() => {
    const el = root.current;
    if (!el) return;
    let instance: BootstrapCarousel | undefined;
    let canceled = false;
    const slides = () => [...el.querySelectorAll(".carousel-item")];
    // With several slides per view, the last position is the one that shows the last slide.
    const last = () => slides().length - (center ? 1 : Number(getComputedStyle(el).getPropertyValue("--sb-carousel-items")) || 1);
    const update = (index: number) => setEnds({ start: index <= 0, end: index >= last() });
    const onSlide = (event: Event) => {
      const { from, to } = event as unknown as BootstrapCarousel.Event;
      if (event.target !== el) return;
      if (to <= last()) return update(to);
      event.preventDefault();
      if (from < last()) instance?.to(last());
      else if (loop) instance?.to(0);
    };
    el.addEventListener("slide.bs.carousel", onSlide);
    import("bootstrap").then(({ Carousel }) => {
      if (canceled) return;
      // Bootstrap needs a current slide to start from.
      if (!el.querySelector(".carousel-item.active")) slides()[0]?.classList.add("active");
      update(slides().findIndex((slide) => slide.classList.contains("active")));
      // `pause` is off because the effect below stops and restarts the timer.
      instance = Carousel.getOrCreateInstance(el, { pause: false, wrap: loop });
      setApiState(instance);
      setApiRef.current?.(instance);
    });
    return () => {
      canceled = true;
      el.removeEventListener("slide.bs.carousel", onSlide);
      setApiState(undefined);
      if (!instance) return;
      instance.pause();
      // Bootstrap finishes a running slide after its transition and needs its instance for that, so end it now.
      el.querySelector(".active:is(.carousel-item-start, .carousel-item-end)")?.dispatchEvent(new Event("transitionend"));
      instance.dispose();
    };
  }, [loop, center]);

  // The button a keyboard user is on disables itself at the end, and focus with it: move it to the
  // other button, as Bootstrap 6's carousel does.
  React.useLayoutEffect(() => {
    const el = root.current;
    const focused = document.activeElement;
    if (!el?.contains(focused) || !focused?.matches("[data-bs-slide]:disabled")) return;
    el.querySelector<HTMLElement>("[data-bs-slide]:not(:disabled)")?.focus({ preventScroll: true });
  }, [ends]);

  React.useEffect(() => {
    const el = root.current;
    if (!el || !api || !playing) return;
    const pause = (event: PointerEvent) => event.pointerType === "mouse" && api.pause();
    const cycle = () => api.cycle();
    if (!el.matches(":hover")) cycle();
    el.addEventListener("pointerenter", pause);
    el.addEventListener("pointerleave", cycle);
    return () => {
      el.removeEventListener("pointerenter", pause);
      el.removeEventListener("pointerleave", cycle);
      api.pause();
    };
  }, [api, playing]);

  return (
    <CarouselContext
      value={{ id: carouselId, loop, autoplay: !!autoplay, playing, setPlaying, canScrollPrev: loop || !ends.start, canScrollNext: loop || !ends.end }}
    >
      <div
        ref={(node) => {
          root.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        id={carouselId}
        data-slot="carousel"
        data-bs-interval={typeof autoplay === "number" ? autoplay : undefined}
        role="region"
        aria-roledescription="carousel"
        aria-label="Carousel"
        className={cn("carousel slide", center && "carousel-center", className)}
        {...props}
      />
    </CarouselContext>
  );
}

function CarouselContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="carousel-content" className={cn("carousel-inner", className)} {...props} />;
}

function CarouselItem({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cn("carousel-item", className)}
      {...props}
    />
  );
}

type CarouselButtonProps = Omit<React.ComponentProps<"button">, "children"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

const iconProps = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

function CarouselPrevious({ className, variant = "outline", size = "icon-sm", ...props }: CarouselButtonProps) {
  const { id, canScrollPrev } = useCarousel();
  return (
    <Button
      data-slot="carousel-previous"
      variant={variant}
      size={size}
      type="button"
      className={cn("carousel-previous", className)}
      data-bs-target={`#${id}`}
      data-bs-slide="prev"
      disabled={!canScrollPrev}
      {...props}
    >
      <svg {...iconProps}>
        <path d="m12 19-7-7 7-7" />
        <path d="M19 12H5" />
      </svg>
      <span className="visually-hidden">Previous slide</span>
    </Button>
  );
}

function CarouselNext({ className, variant = "outline", size = "icon-sm", ...props }: CarouselButtonProps) {
  const { id, canScrollNext } = useCarousel();
  return (
    <Button
      data-slot="carousel-next"
      variant={variant}
      size={size}
      type="button"
      className={cn("carousel-next", className)}
      data-bs-target={`#${id}`}
      data-bs-slide="next"
      disabled={!canScrollNext}
      {...props}
    >
      <svg {...iconProps}>
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </svg>
      <span className="visually-hidden">Next slide</span>
    </Button>
  );
}

/** Stops and restarts `autoplay` (WCAG 2.2.2). Place it inside <Carousel>. */
function CarouselPlayPause({ className, variant = "outline", size = "icon-sm", onClick, ...props }: CarouselButtonProps) {
  const { playing, setPlaying } = useCarousel();
  return (
    <Button
      data-slot="carousel-play-pause"
      variant={variant}
      size={size}
      type="button"
      className={cn("carousel-play-pause", !playing && "paused", className)}
      aria-label={playing ? "Pause slides" : "Play slides"}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) setPlaying(!playing);
      }}
      {...props}
    >
      <svg {...iconProps} className="carousel-pause-icon">
        <rect x="14" y="4" width="4" height="16" rx="1" />
        <rect x="6" y="4" width="4" height="16" rx="1" />
      </svg>
      <svg {...iconProps} className="carousel-play-icon">
        <polygon points="6 3 20 12 6 21 6 3" />
      </svg>
    </Button>
  );
}

export { type CarouselApi, Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, CarouselPlayPause, useCarousel };
