import { Component, Directive, ElementRef, booleanAttribute, computed, inject, input, output, signal } from "@angular/core";

const variants = {
  default: "",
  outline: "chip-outline",
} as const;

export type ChipVariant = keyof typeof variants;

export function chipVariants({ variant = "default" }: { variant?: ChipVariant } = {}) {
  return ["chip", variants[variant]].filter(Boolean).join(" ");
}

/**
 * <span sbChip>, <a sbChip href="…">, or a filter chip on a <button>, as in React:
 * - `[pressed]` is controlled: the chip shows what you bind and only emits (pressedChange) on a click,
 *   so `[pressed]="filter() === 'all'" (pressedChange)="filter.set('all')"` keeps a pressed filter pressed.
 *   `[(pressed)]="on"` binds both ways.
 * - `[defaultPressed]` is uncontrolled: the chip starts there and toggles itself.
 * Either one makes the button a toggle with aria-pressed.
 * Put a <button sbChipRemove> inside a static chip to make it removable.
 * `disabled`: a <button> chip gets the disabled attribute; any other gets aria-disabled="true".
 */
@Directive({
  selector: "span[sbChip], a[sbChip], button[sbChip]",
  host: {
    "data-slot": "chip",
    "[attr.type]": "isButton ? 'button' : null",
    "[attr.aria-pressed]": "on() ?? null",
    "[attr.disabled]": "isButton && disabled() ? '' : null",
    "[attr.aria-disabled]": "!isButton && disabled() ? 'true' : null",
    "[class]": "classes()",
    "(click)": "toggle()",
  },
})
export class SbChip {
  readonly variant = input<ChipVariant>("default");
  readonly disabled = input(false, { transform: booleanAttribute });
  /** Controlled pressed state: undefined for a plain chip. */
  readonly pressed = input<boolean | undefined>(undefined);
  /** Uncontrolled: the initial pressed state of a chip that toggles itself. */
  readonly defaultPressed = input<boolean | undefined>(undefined);
  readonly pressedChange = output<boolean>();
  private readonly inner = signal<boolean | undefined>(undefined);
  protected readonly on = computed(() => this.pressed() ?? this.inner() ?? this.defaultPressed());
  protected readonly isButton = inject(ElementRef<HTMLElement>).nativeElement.localName === "button";
  protected readonly classes = computed(() => chipVariants({ variant: this.variant() }));

  protected toggle() {
    const on = this.on();
    if (this.disabled() || on === undefined) return;
    if (this.pressed() === undefined) this.inner.set(!on);
    this.pressedChange.emit(!on);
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
