import { Component, Directive, ElementRef, computed, inject, input, signal } from "@angular/core";

/**
 * <sb-hover-card [openDelay]="200">
 *   <a sbButton variant="link" sbHoverCardTrigger href="…">@nextjs</a>
 *   <sb-hover-card-content side="top">…</sb-hover-card-content>
 * </sb-hover-card>
 * The content shows while the pointer is over the card or focus is inside it (CSS). Escape hides
 * it (data-dismissed) until the pointer comes back or focus moves in from outside. The key is heard
 * on the document: a card opened by hover has no focus inside it to receive the event.
 */
@Component({
  selector: "sb-hover-card",
  host: {
    class: "hover-card",
    "data-slot": "hover-card",
    "[style.--sb-hover-card-open-delay]": "openDelay() === undefined ? null : openDelay() + 'ms'",
    "[style.--sb-hover-card-close-delay]": "closeDelay() === undefined ? null : closeDelay() + 'ms'",
    "[attr.data-dismissed]": "dismissed() ? '' : null",
    "(document:keydown.escape)": "onEscape()",
    "(pointerenter)": "dismissed.set(false)",
    "(focusin)": "onFocusIn($event)",
  },
  template: "<ng-content />",
})
export class SbHoverCard {
  /** ms before the card opens (default 700). */
  readonly openDelay = input<number>();
  /** ms before the card closes (default 300). */
  readonly closeDelay = input<number>();
  protected readonly dismissed = signal(false);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected onEscape(): void {
    if (this.host.matches(":hover, :focus-within")) this.dismissed.set(true);
  }

  protected onFocusIn(event: FocusEvent): void {
    if (!this.host.contains(event.relatedTarget as Node | null)) this.dismissed.set(false);
  }
}

@Directive({ selector: "[sbHoverCardTrigger]", host: { class: "hover-card-trigger", "data-slot": "hover-card-trigger" } })
export class SbHoverCardTrigger {}

@Component({
  selector: "sb-hover-card-content",
  host: {
    class: "popover hover-card-content",
    "data-slot": "hover-card-content",
    "[attr.data-side]": "side() === 'bottom' ? null : side()",
    "[attr.data-align]": "align() === 'center' ? null : align()",
    // A static align="…" would stay on the host as HTML's legacy align attribute (Blink and WebKit turn it into text-align).
    "[attr.align]": "null",
    "[style.--sb-hover-card-offset]": "offset()",
  },
  template: "<ng-content />",
})
export class SbHoverCardContent {
  readonly side = input<"top" | "right" | "bottom" | "left">("bottom");
  readonly align = input<"start" | "center" | "end">("center");
  /** Gap to the trigger in px (default 4). */
  readonly sideOffset = input<number>();
  protected readonly offset = computed(() => {
    const value = this.sideOffset();
    return value === undefined ? null : `${value}px`;
  });
}

export const SbHoverCardImports = [SbHoverCard, SbHoverCardTrigger, SbHoverCardContent] as const;
