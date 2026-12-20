import {
  Component,
  Directive,
  ElementRef,
  afterEveryRender,
  afterNextRender,
  booleanAttribute,
  inject,
  input,
  model,
  signal,
} from "@angular/core";

let nextId = 0;

/**
 * <sb-select [(value)]="fruit" name="fruit">
 *   <button sbSelectTrigger style="width: 180px"><span sbSelectValue placeholder="Select a fruit"></span></button>
 *   <div sbSelectContent>
 *     <div sbSelectGroup>
 *       <div sbSelectLabel>Fruits</div>
 *       <button sbSelectItem value="apple">Apple</button>
 *     </div>
 *   </div>
 * </sb-select>
 * Built on Bootstrap's single-select combobox: Bootstrap opens the list, handles the keyboard
 * and fires `change.bs.combobox`; `value` follows it. `<sb-combobox>` is the same root.
 */
@Component({
  selector: "sb-select, sb-combobox",
  host: { class: "select", "data-slot": "select", "(change.bs.combobox)": "onChange($event)" },
  template: `@if (name()) {
      <input type="hidden" [attr.name]="name()" [value]="value() ?? ''" [disabled]="disabled()" />
    }
    <ng-content />`,
})
export class SbSelect {
  readonly value = model<string | undefined>(undefined);
  /** Submits the value with forms through a hidden input. */
  readonly name = input<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly contentId = `sb-select-${nextId++}`;
  // Signals, so the trigger's label follows items and their text with OnPush or zoneless
  // change detection, including a value set before the items are projected.
  private readonly items = signal<readonly SbSelectItem[]>([]);

  register(item: SbSelectItem) {
    this.items.update((items) => [...items, item]);
  }

  unregister(item: SbSelectItem) {
    this.items.update((items) => items.filter((i) => i !== item));
  }

  /** The selected option's text, shown in the trigger. */
  label(): string | undefined {
    const value = this.value();
    return this.items().find((item) => item.value() === value)?.text() || undefined;
  }

  protected onChange(event: Event) {
    const next = (event as Event & { value?: unknown }).value;
    if (typeof next === "string") this.value.set(next);
  }
}

@Component({
  selector: "button[sbSelectTrigger]",
  host: {
    type: "button",
    class: "form-control combobox-toggle select-trigger",
    "data-slot": "select-trigger",
    role: "combobox",
    "aria-haspopup": "listbox",
    "aria-expanded": "false",
    "[attr.aria-controls]": "select?.contentId",
    "[attr.data-size]": "size()",
    "[class.form-control-sm]": "size() === 'sm'",
    "[disabled]": "disabled() || !!select?.disabled()",
  },
  template: `<ng-content />
    <svg class="combobox-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>`,
})
export class SbSelectTrigger {
  readonly size = input<"sm" | "default">("default");
  readonly disabled = input(false, { transform: booleanAttribute });
  protected readonly select = inject(SbSelect, { optional: true });

  constructor() {
    // data-bs-toggle="combobox" is set once rendered in the browser, not in the host bindings: in
    // server-rendered markup Bootstrap's auto-init would write the selected option into the trigger
    // before hydration. Bootstrap still creates the combobox on the first click.
    const el: HTMLElement = inject(ElementRef).nativeElement;
    afterNextRender(() => el.setAttribute("data-bs-toggle", "combobox"));
  }
}

// Bootstrap reads data-bs-* values through decodeURIComponent and JSON.parse, so "10" would arrive
// as a number (which it rejects as a placeholder). An encoded JSON string always reads back as text.
const asBootstrapString = (text: string) => JSON.stringify(encodeURIComponent(text));

/** Bootstrap rewrites this element's text on selection, so it is bound as textContent. */
@Directive({
  selector: "span[sbSelectValue]",
  host: {
    class: "combobox-value",
    "data-slot": "select-value",
    "[class.combobox-placeholder]": "!select?.label()",
    "[textContent]": "select?.label() ?? placeholder() ?? ''",
  },
})
export class SbSelectValue {
  readonly placeholder = input<string>();
  protected readonly select = inject(SbSelect, { optional: true });

  constructor() {
    // With no option selected, Bootstrap writes its own placeholder option into this element: give
    // it this one, or it empties the trigger.
    const el: HTMLElement = inject(ElementRef).nativeElement;
    afterNextRender(() => {
      const placeholder = this.placeholder();
      if (placeholder) el.closest("[data-slot=select-trigger]")?.setAttribute("data-bs-placeholder", asBootstrapString(placeholder));
    });
  }
}

@Directive({
  selector: "[sbSelectContent]",
  host: { class: "menu select-content", "data-slot": "select-content", role: "listbox", "[attr.id]": "select?.contentId" },
})
export class SbSelectContent {
  protected readonly select = inject(SbSelect, { optional: true });
}

@Directive({
  selector: "[sbSelectGroup]",
  host: { class: "select-group", "data-slot": "select-group", role: "group", "[attr.aria-labelledby]": "labelId" },
})
export class SbSelectGroup {
  readonly labelId = `sb-select-group-${nextId++}`;
}

@Directive({
  selector: "[sbSelectLabel]",
  host: { class: "menu-header", "data-slot": "select-label", "[attr.id]": "group?.labelId" },
})
export class SbSelectLabel {
  protected readonly group = inject(SbSelectGroup, { optional: true });
}

@Component({
  selector: "button[sbSelectItem]",
  host: {
    type: "button",
    class: "menu-item",
    "data-slot": "select-item",
    role: "option",
    "[attr.data-bs-value]": "value()",
    "[class.selected]": "selected()",
    "[attr.aria-selected]": "selected()",
    "[disabled]": "disabled()",
  },
  template: `<ng-content />
    <svg class="menu-item-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>`,
})
export class SbSelectItem {
  readonly value = input.required<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly select = inject(SbSelect, { optional: true });

  /** The item's text, read after each render: textContent isn't a signal. */
  readonly text = signal<string | undefined>(undefined);

  constructor() {
    this.select?.register(this);
    afterEveryRender({ read: () => this.text.set(this.el.nativeElement.textContent?.trim()) });
  }

  ngOnDestroy() {
    this.select?.unregister(this);
  }

  selected() {
    return this.select?.value() === this.value();
  }
}

@Directive({ selector: "hr[sbSelectSeparator]", host: { class: "menu-divider", "data-slot": "select-separator" } })
export class SbSelectSeparator {}

export const SbSelectImports = [
  SbSelect,
  SbSelectTrigger,
  SbSelectValue,
  SbSelectContent,
  SbSelectGroup,
  SbSelectLabel,
  SbSelectItem,
  SbSelectSeparator,
] as const;
