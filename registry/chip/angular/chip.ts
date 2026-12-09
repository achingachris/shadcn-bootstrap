import { Component, Directive, ElementRef, booleanAttribute, computed, inject, input, model } from "@angular/core";

const variants = {
  default: "",
  outline: "chip-outline",
} as const;

export type ChipVariant = keyof typeof variants;

export function chipVariants({ variant = "default" }: { variant?: ChipVariant } = {}) {
  return ["chip", variants[variant]].filter(Boolean).join(" ");
}

/**
 * <span sbChip>, <a sbChip href="…">, or a filter chip: <button sbChip [(pressed)]="on">.
 * On a <button>, binding `pressed` makes it a toggle with aria-pressed.
 * Put a <button sbChipRemove> inside a static chip to make it removable.
 * `disabled`: a <button> chip gets the disabled attribute; any other gets aria-disabled="true".
 */
@Directive({
  selector: "span[sbChip], a[sbChip], button[sbChip]",
  host: {
    "data-slot": "chip",
    "[attr.type]": "isButton ? 'button' : null",
    "[attr.aria-pressed]": "pressed() ?? null",
    "[attr.disabled]": "isButton && disabled() ? '' : null",
    "[attr.aria-disabled]": "!isButton && disabled() ? 'true' : null",
    "[class]": "classes()",
    "(click)": "toggle()",
  },
})
export class SbChip {
  readonly variant = input<ChipVariant>("default");
  readonly disabled = input(false, { transform: booleanAttribute });
  /** Selectable chip: undefined for a plain chip, true or false for a toggle. */
  readonly pressed = model<boolean | undefined>(undefined);
  protected readonly isButton = inject(ElementRef<HTMLElement>).nativeElement.localName === "button";
  protected readonly classes = computed(() => chipVariants({ variant: this.variant() }));

  protected toggle() {
    const on = this.pressed();
    if (this.disabled()) return;
    if (on !== undefined) this.pressed.set(!on);
  }
}

/** <button sbChipRemove (click)="remove(tag)"></button>: the remove button of a chip, with an X. */
@Component({
  selector: "button[sbChipRemove]",
  host: { type: "button", "data-slot": "chip-remove", "[attr.aria-label]": "ariaLabel()", class: "chip-dismiss" },
  template: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>`,
})
export class SbChipRemove {
  readonly ariaLabel = input("Remove", { alias: "aria-label" });
}

export const SbChipImports = [SbChip, SbChipRemove] as const;
