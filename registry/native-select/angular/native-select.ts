import { Directive, input } from "@angular/core";

/**
 * <select sbNativeSelect controlSize="sm">. Works with ngModel and reactive forms like any
 * native select. (`controlSize`, not `size`: `size` is the native list-box row count.)
 */
@Directive({
  selector: "select[sbNativeSelect]",
  host: {
    class: "form-control",
    "data-slot": "native-select",
    "[attr.data-size]": "controlSize()",
    "[class.form-control-sm]": "controlSize() === 'sm'",
  },
})
export class SbNativeSelect {
  readonly controlSize = input<"sm" | "default">("default");
}

/** <option sbNativeSelectOption value="…">: an option with its data-slot, as React's NativeSelectOption renders. */
@Directive({
  selector: "option[sbNativeSelectOption]",
  host: { "data-slot": "native-select-option" },
})
export class SbNativeSelectOption {}

/** <optgroup sbNativeSelectOptGroup label="…">: a group of options with its data-slot. */
@Directive({
  selector: "optgroup[sbNativeSelectOptGroup]",
  host: { "data-slot": "native-select-optgroup" },
})
export class SbNativeSelectOptGroup {}

export const SbNativeSelectImports = [SbNativeSelect, SbNativeSelectOption, SbNativeSelectOptGroup] as const;
