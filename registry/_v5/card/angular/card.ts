import { Component, Directive, computed, input } from "@angular/core";

/**
 * Bootstrap's card: parts stack with a rule between them, and the card has no padding of its own.
 * A header that holds a title or a description is shadcn/ui's header, with no fill and no rule.
 * Colors are Bootstrap classes: `<sb-card class="text-bg-primary">`, `<sb-card class="border-success">`.
 */
@Component({
  selector: "sb-card",
  host: { "[class]": "classes()", "data-slot": "card", "[attr.data-size]": "size()" },
  template: "<ng-content />",
})
export class SbCard {
  /** `sm` tightens every inset. */
  readonly size = input<"default" | "sm">("default");
  /** `subtle` tints the caps to match the card's border class (`border-success-subtle`); `translucent` lets what is behind the card show through. */
  readonly variant = input<"default" | "subtle" | "translucent">("default");
  /** `horizontal` lays the parts out in a row, for an image beside the content. */
  readonly orientation = input<"vertical" | "horizontal">("vertical");

  protected readonly classes = computed(() =>
    [
      "card",
      this.size() === "sm" && "card-sm",
      this.variant() === "subtle" && "card-subtle",
      this.variant() === "translucent" && "card-translucent",
      this.orientation() === "horizontal" && "card-row",
    ]
      .filter(Boolean)
      .join(" "),
  );
}

@Component({ selector: "sb-card-header", host: { class: "card-header", "data-slot": "card-header" }, template: "<ng-content />" })
export class SbCardHeader {}

@Component({ selector: "sb-card-title", host: { class: "card-title", "data-slot": "card-title" }, template: "<ng-content />" })
export class SbCardTitle {}

/** Muted text under the title in an `sb-card-header`. */
@Component({ selector: "sb-card-description", host: { class: "card-description", "data-slot": "card-description" }, template: "<ng-content />" })
export class SbCardDescription {}

/** Muted text under the title in an `sb-card-content` (Bootstrap's .card-subtitle). */
@Component({ selector: "sb-card-subtitle", host: { class: "card-subtitle", "data-slot": "card-subtitle" }, template: "<ng-content />" })
export class SbCardSubtitle {}

@Component({ selector: "sb-card-action", host: { class: "card-action", "data-slot": "card-action" }, template: "<ng-content />" })
export class SbCardAction {}

/** The padded part of the card (Bootstrap's .card-body). A card can have several. */
@Component({ selector: "sb-card-content", host: { class: "card-body", "data-slot": "card-content" }, template: "<ng-content />" })
export class SbCardContent {}

@Directive({ selector: "p[sbCardText]", host: { class: "card-text", "data-slot": "card-text" } })
export class SbCardText {}

@Component({ selector: "sb-card-footer", host: { class: "card-footer", "data-slot": "card-footer" }, template: "<ng-content />" })
export class SbCardFooter {}

/**
 * `<img sbCardImage position="top">`: flush with the card's edge (`top`, `bottom`, or `start` and `end`
 * in a horizontal card). With no position, an image inside `sb-card-content` or under an overlay.
 */
@Directive({ selector: "img[sbCardImage]", host: { "[class]": "cls()", "data-slot": "card-image" } })
export class SbCardImage {
  readonly position = input<"top" | "bottom" | "start" | "end">();
  protected readonly cls = computed(() => (this.position() ? `card-img-${this.position()}` : "card-img"));
}

/** Content laid over an `<img sbCardImage>` that is a direct child of the card. */
@Component({ selector: "sb-card-image-overlay", host: { class: "card-img-overlay", "data-slot": "card-image-overlay" }, template: "<ng-content />" })
export class SbCardImageOverlay {}

/** Cards joined in a row, with equal heights, from the `sm` breakpoint up. */
@Component({ selector: "sb-card-group", host: { class: "card-group", "data-slot": "card-group" }, template: "<ng-content />" })
export class SbCardGroup {}

export const SbCardImports = [
  SbCard,
  SbCardHeader,
  SbCardTitle,
  SbCardDescription,
  SbCardSubtitle,
  SbCardAction,
  SbCardContent,
  SbCardText,
  SbCardFooter,
  SbCardImage,
  SbCardImageOverlay,
  SbCardGroup,
] as const;
