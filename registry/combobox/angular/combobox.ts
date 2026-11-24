import { Component, Directive, booleanAttribute, inject, input } from "@angular/core";
import {
  SbSelect,
  SbSelectGroup,
  SbSelectItem,
  SbSelectLabel,
  SbSelectSeparator,
  SbSelectValue,
} from "./select";

/**
 * shadcn's combobox pattern on Bootstrap's searchable combobox. `<sb-combobox>` is Select's root
 * (SbSelect matches both tags), so value, name and the options are Select's.
 *
 * <sb-combobox [(value)]="framework">
 *   <button sbComboboxTrigger style="width: 200px"><span sbSelectValue placeholder="Select framework..."></span></button>
 *   <div sbComboboxContent>
 *     <sb-combobox-input placeholder="Search framework..." />
 *     <div sbComboboxEmpty>No framework found.</div>
 *     <div sbComboboxList aria-label="Frameworks">
 *       <button sbSelectItem value="next.js">Next.js</button>
 *     </div>
 *   </div>
 * </sb-combobox>
 */
@Component({
  selector: "button[sbComboboxTrigger]",
  host: {
    type: "button",
    class: "btn btn-outline combobox-toggle combobox-trigger",
    "data-slot": "combobox-trigger",
    "data-bs-toggle": "combobox",
    role: "combobox",
    "aria-haspopup": "listbox",
    "aria-expanded": "false",
    "[attr.aria-controls]": "select?.contentId",
    "[class.btn-sm]": "size() === 'sm'",
    "[disabled]": "disabled() || !!select?.disabled()",
  },
  template: `<ng-content />
    <svg class="combobox-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 15 5 5 5-5" /><path d="m7 9 5-5 5 5" /></svg>`,
})
export class SbComboboxTrigger {
  readonly size = input<"sm" | "default">("default");
  readonly disabled = input(false, { transform: booleanAttribute });
  protected readonly select = inject(SbSelect, { optional: true });
}

@Directive({
  selector: "[sbComboboxContent]",
  host: { class: "menu select-content combobox-content", "data-slot": "combobox-content" },
})
export class SbComboboxContent {}

/** The search field: <sb-combobox-input placeholder="Search framework..." />. */
@Component({
  selector: "sb-combobox-input",
  host: { class: "combobox-search", "data-slot": "combobox-input-wrapper" },
  template: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
    <input
      type="text"
      autocomplete="off"
      data-slot="combobox-input"
      class="combobox-search-input"
      [attr.placeholder]="placeholder()"
      [attr.aria-label]="ariaLabel() ?? placeholder()"
    />`,
})
export class SbComboboxInput {
  readonly placeholder = input<string>();
  readonly ariaLabel = input<string>();
}

/** Shown by Bootstrap when the search matches nothing. */
@Directive({
  selector: "[sbComboboxEmpty]",
  host: { class: "combobox-no-results d-none", "data-slot": "combobox-empty" },
})
export class SbComboboxEmpty {}

@Directive({
  selector: "[sbComboboxList]",
  host: { class: "combobox-list", "data-slot": "combobox-list", role: "listbox", "[attr.id]": "select?.contentId" },
})
export class SbComboboxList {
  protected readonly select = inject(SbSelect, { optional: true });
}

export const SbComboboxImports = [
  SbSelect,
  SbComboboxTrigger,
  SbSelectValue,
  SbComboboxContent,
  SbComboboxInput,
  SbComboboxEmpty,
  SbComboboxList,
  SbSelectGroup,
  SbSelectLabel,
  SbSelectItem,
  SbSelectSeparator,
] as const;
