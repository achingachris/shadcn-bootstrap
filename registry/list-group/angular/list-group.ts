import { Directive, ElementRef, HostAttributeToken, booleanAttribute, computed, inject, input } from "@angular/core";

const variants = {
  default: "",
  flush: "list-group-flush",
} as const;

const orientations = {
  vertical: "",
  horizontal: "list-group-horizontal",
} as const;

export type ListGroupVariant = keyof typeof variants;
export type ListGroupOrientation = keyof typeof orientations;

export function listGroupVariants({
  variant = "default",
  orientation = "vertical",
  numbered = false,
}: { variant?: ListGroupVariant; orientation?: ListGroupOrientation; numbered?: boolean } = {}) {
  return ["list-group", variants[variant], orientations[orientation], numbered ? "list-group-numbered" : ""].filter(Boolean).join(" ");
}

/**
 * <ul sbListGroup> of <li sbListGroupItem>, <ol sbListGroup numbered>, or
 * <div sbListGroup> (or <nav>) of <a sbListGroupItem> / <button sbListGroupItem>.
 */
@Directive({
  selector: "ul[sbListGroup], ol[sbListGroup], div[sbListGroup], nav[sbListGroup]",
  host: { "data-slot": "list-group", "[class]": "classes()" },
})
export class SbListGroup {
  readonly variant = input<ListGroupVariant>("default");
  readonly orientation = input<ListGroupOrientation>("vertical");
  readonly numbered = input(false, { transform: booleanAttribute });
  protected readonly classes = computed(() =>
    listGroupVariants({ variant: this.variant(), orientation: this.orientation(), numbered: this.numbered() }),
  );
}

/** <li sbListGroupItem active>; on <a>, <button> or <label> it is an action (full width, hover and focus states). */
@Directive({
  selector: "li[sbListGroupItem], div[sbListGroupItem], a[sbListGroupItem], button[sbListGroupItem], label[sbListGroupItem]",
  host: {
    "data-slot": "list-group-item",
    "[attr.aria-current]": "active() ? (current ?? 'true') : current",
    "[attr.aria-disabled]": "disabled() && !isButton ? 'true' : null",
    "[attr.disabled]": "disabled() && isButton ? '' : null",
    "[class]": "classes()",
  },
})
export class SbListGroupItem {
  readonly active = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  /** An aria-current written on the element (e.g. "page") wins over the "true" that `active` sets. */
  protected readonly current = inject(new HostAttributeToken("aria-current"), { optional: true });
  private readonly tag = inject(ElementRef<HTMLElement>).nativeElement.localName;
  protected readonly isButton = this.tag === "button";
  private readonly action = this.tag !== "li" && this.tag !== "div";
  protected readonly classes = computed(() =>
    ["list-group-item", this.action ? "list-group-item-action" : "", this.active() ? "active" : "", this.disabled() ? "disabled" : ""]
      .filter(Boolean)
      .join(" "),
  );
}

export const SbListGroupImports = [SbListGroup, SbListGroupItem] as const;
